import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
});

api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

let onUnauthorized: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401 && onUnauthorized) {
      onUnauthorized();
    }
    return Promise.reject(error);
  }
);

/** Spring Page or legacy array. */
export function unwrapList<T>(data: unknown): T[] {
  if (Array.isArray(data)) {
    return data as T[];
  }
  if (data && typeof data === "object" && "content" in data) {
    const content = (data as { content: unknown }).content;
    return Array.isArray(content) ? (content as T[]) : [];
  }
  return [];
}

export function apiErrorMessage(error: unknown, fallback = "Request failed"): string {
  const err = error as {
    response?: { status?: number; data?: { message?: string } };
  };
  if (err?.response?.status === 403) {
    return err.response.data?.message || "Access denied";
  }
  if (err?.response?.status === 409) {
    return err.response.data?.message || "Conflict — illegal state transition";
  }
  return err?.response?.data?.message || fallback;
}

export default api;
