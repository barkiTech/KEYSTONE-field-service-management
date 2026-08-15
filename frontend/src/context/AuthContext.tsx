import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import api, { setUnauthorizedHandler } from "../services/api";

export type UserRole =
  | "ADMIN"
  | "MANAGER"
  | "DISPATCHER"
  | "TECHNICIAN"
  | "CUSTOMER"
  | string;

export interface AuthState {
  token: string | null;
  role: UserRole | null;
  userId: number | null;
  customerId: number | null;
  engineerId: number | null;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
}

interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;
  loading: boolean;
  login: (payload: {
    token: string;
    role: string;
    userId: number;
    customerId?: number | null;
    engineerId?: number | null;
    rememberMe?: boolean;
  }) => Promise<void>;
  logout: () => void;
  defaultRouteForRole: (role: string | null | undefined) => string;
  refreshMe: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const AUTH_KEYS = [
  "token",
  "role",
  "userId",
  "customerId",
  "engineerId",
] as const;

function readStored(): AuthState {
  const storage =
    localStorage.getItem("token") != null ? localStorage : sessionStorage;
  const token = storage.getItem("token");
  return {
    token,
    role: storage.getItem("role"),
    userId: storage.getItem("userId")
      ? Number(storage.getItem("userId"))
      : null,
    customerId: storage.getItem("customerId")
      ? Number(storage.getItem("customerId"))
      : null,
    engineerId: storage.getItem("engineerId")
      ? Number(storage.getItem("engineerId"))
      : null,
  };
}

function persist(
  state: AuthState,
  rememberMe: boolean
) {
  const storage = rememberMe ? localStorage : sessionStorage;
  const other = rememberMe ? sessionStorage : localStorage;
  AUTH_KEYS.forEach((key) => other.removeItem(key));

  if (state.token) storage.setItem("token", state.token);
  if (state.role) storage.setItem("role", state.role);
  if (state.userId != null) storage.setItem("userId", String(state.userId));
  if (state.customerId != null) {
    storage.setItem("customerId", String(state.customerId));
  } else {
    storage.removeItem("customerId");
  }
  if (state.engineerId != null) {
    storage.setItem("engineerId", String(state.engineerId));
  } else {
    storage.removeItem("engineerId");
  }
}

function clearStorage() {
  AUTH_KEYS.forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
}

export function defaultRouteForRole(role: string | null | undefined): string {
  switch (role) {
    case "DISPATCHER":
      return "/dispatcher-dashboard";
    case "TECHNICIAN":
      return "/technician-dashboard";
    case "CUSTOMER":
      return "/customer-self-service-portal";
    case "MANAGER":
    case "ADMIN":
    default:
      return "/dashboard";
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [state, setState] = useState<AuthState>(() => readStored());
  const [loading, setLoading] = useState(Boolean(readStored().token));

  const logout = useCallback(() => {
    clearStorage();
    setState({
      token: null,
      role: null,
      userId: null,
      customerId: null,
      engineerId: null,
    });
    navigate("/login", { replace: true });
  }, [navigate]);

  const refreshMe = useCallback(async () => {
    if (!state.token && !localStorage.getItem("token") && !sessionStorage.getItem("token")) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get("/auth/me");
      setState((prev) => {
        const next = {
          ...prev,
          token: prev.token || localStorage.getItem("token") || sessionStorage.getItem("token"),
          role: data.role,
          userId: data.userId,
          customerId: data.customerId ?? null,
          engineerId: data.engineerId ?? null,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
        };
        const rememberMe = localStorage.getItem("token") != null;
        persist(next, rememberMe);
        return next;
      });
    } catch {
      clearStorage();
      setState({
        token: null,
        role: null,
        userId: null,
        customerId: null,
        engineerId: null,
      });
    } finally {
      setLoading(false);
    }
  }, [state.token]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearStorage();
      setState({
        token: null,
        role: null,
        userId: null,
        customerId: null,
        engineerId: null,
      });
      navigate("/login", { replace: true });
    });
    return () => setUnauthorizedHandler(null);
  }, [navigate]);

  useEffect(() => {
    if (state.token) {
      void refreshMe();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(
    async (payload: {
      token: string;
      role: string;
      userId: number;
      customerId?: number | null;
      engineerId?: number | null;
      rememberMe?: boolean;
    }) => {
      const next: AuthState = {
        token: payload.token,
        role: payload.role,
        userId: payload.userId,
        customerId: payload.customerId ?? null,
        engineerId: payload.engineerId ?? null,
      };
      persist(next, Boolean(payload.rememberMe));
      setState(next);

      try {
        const { data } = await api.get("/auth/me");
        const enriched: AuthState = {
          ...next,
          role: data.role ?? next.role,
          userId: data.userId ?? next.userId,
          customerId: data.customerId ?? null,
          engineerId: data.engineerId ?? null,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
        };
        persist(enriched, Boolean(payload.rememberMe));
        setState(enriched);
        navigate(defaultRouteForRole(enriched.role), { replace: true });
      } catch {
        navigate(defaultRouteForRole(payload.role), { replace: true });
      }
    },
    [navigate]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      isAuthenticated: Boolean(state.token),
      loading,
      login,
      logout,
      defaultRouteForRole,
      refreshMe,
    }),
    [state, loading, login, logout, refreshMe]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
