import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useMediaQuery, useTheme } from "@mui/material";

export const DRAWER_WIDTH_EXPANDED = 256;
export const DRAWER_WIDTH_COLLAPSED = 72;

const SIDEBAR_COLLAPSED_KEY = "keystone-sidebar-collapsed";

interface SidebarContextType {
  collapsed: boolean;
  toggleCollapsed: () => void;
  mobileOpen: boolean;
  openMobile: () => void;
  closeMobile: () => void;
  isMobile: boolean;
  drawerWidth: number;
}

const SidebarContext = createContext<SidebarContextType | undefined>(
  undefined
);

function readStoredCollapsed() {
  if (typeof window === "undefined") {
    return null;
  }

  const stored = localStorage.getItem(SIDEBAR_COLLAPSED_KEY);

  if (stored === "true") {
    return true;
  }

  if (stored === "false") {
    return false;
  }

  return null;
}

export function SidebarProvider({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isLargeDesktop = useMediaQuery(theme.breakpoints.up("lg"));

  const [collapsed, setCollapsed] = useState(() => {
    const stored = readStoredCollapsed();

    if (stored !== null) {
      return stored;
    }

    return false;
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (isMobile) {
      setMobileOpen(false);
      return;
    }

    const stored = readStoredCollapsed();

    if (stored !== null) {
      setCollapsed(stored);
      return;
    }

    setCollapsed(!isLargeDesktop);
  }, [isMobile, isLargeDesktop]);

  useEffect(() => {
    if (!isMobile) {
      localStorage.setItem(
        SIDEBAR_COLLAPSED_KEY,
        collapsed ? "true" : "false"
      );
    }
  }, [collapsed, isMobile]);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => !prev);
  }, []);

  const openMobile = useCallback(() => {
    setMobileOpen(true);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const drawerWidth = isMobile
    ? 0
    : collapsed
      ? DRAWER_WIDTH_COLLAPSED
      : DRAWER_WIDTH_EXPANDED;

  const value = useMemo(
    () => ({
      collapsed: isMobile ? false : collapsed,
      toggleCollapsed,
      mobileOpen,
      openMobile,
      closeMobile,
      isMobile,
      drawerWidth,
    }),
    [
      collapsed,
      closeMobile,
      drawerWidth,
      isMobile,
      mobileOpen,
      openMobile,
      toggleCollapsed,
    ]
  );

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);

  if (!context) {
    throw new Error("useSidebar must be used inside SidebarProvider");
  }

  return context;
}