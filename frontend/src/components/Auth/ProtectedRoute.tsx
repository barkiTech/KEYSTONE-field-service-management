import { Navigate, Outlet, useLocation, useOutletContext } from "react-router-dom";
import { Box, CircularProgress, Typography } from "@mui/material";
import { useAuth } from "../../context/AuthContext";

interface ProtectedRouteProps {
  roles?: string[];
}

export function ProtectedRoute({ roles }: ProtectedRouteProps) {
  const { isAuthenticated, loading, role } = useAuth();
  const location = useLocation();
  const parentOutletContext = useOutletContext() as
    | Record<string, unknown>
    | undefined;

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && roles.length > 0 && role && !roles.includes(role)) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Access denied
        </Typography>
        <Typography color="text.secondary">
          Your role ({role}) cannot access this page.
        </Typography>
      </Box>
    );
  }

  // Forward any parent outlet context (e.g. Layout's inAppShell flag).
  return <Outlet context={parentOutletContext} />;
}

export default ProtectedRoute;
