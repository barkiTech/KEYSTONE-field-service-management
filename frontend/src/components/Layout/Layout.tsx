import type { ReactNode } from "react";
import { Outlet, useOutletContext } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";

import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import { SidebarProvider } from "../../context/SidebarContext";

interface LayoutProps {
  children: ReactNode;
}

interface AppShellContext {
  inAppShell?: boolean;
}

function AppShellFrame({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          bgcolor: "background.default",
          overflow: "hidden",
        }}
      >
        <Sidebar />

        <Box
          sx={{
            flexGrow: 1,
            minWidth: 0,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            width: "100%",
            overflow: "hidden",
          }}
        >
          <Navbar />

          <Box
            component="main"
            sx={{
              flex: 1,
              width: "100%",
              minWidth: 0,
              minHeight: 0,
              px: { xs: 2, sm: 3 },
              py: { xs: 2, sm: 3 },
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </SidebarProvider>
  );
}

export function AppShell() {
  return (
    <AppShellFrame>
      <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }} />
      <Outlet context={{ inAppShell: true } satisfies AppShellContext} />
    </AppShellFrame>
  );
}

function Layout({ children }: LayoutProps) {
  const { inAppShell } =
    useOutletContext<AppShellContext>() ?? {};

  if (inAppShell) {
    return <>{children}</>;
  }

  return (
    <AppShellFrame>
      <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }} />
      {children}
    </AppShellFrame>
  );
}

export default Layout;
