import { useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import { PageHeader, SectionCard } from "../../components/Common";
import { useThemeContext } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

import {
  Typography,
  Grid,
  TextField,
  Switch,
  FormControlLabel,
} from "@mui/material";

function Settings() {
  const { darkMode, toggleTheme } = useThemeContext();
  const {
    email,
    firstName,
    lastName,
    role,
    refreshMe,
    isAuthenticated,
  } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      void refreshMe();
    }
  }, [isAuthenticated, refreshMe]);

  const displayName =
    [firstName, lastName].filter(Boolean).join(" ").trim() || "—";

  return (
    <Layout>
      <PageHeader
        title="Settings"
        subtitle="Account identity and application preferences"
      />

      <SectionCard title="Account">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Full Name"
              value={displayName === "—" ? "" : displayName}
              placeholder="Not available"
              slotProps={{ input: { readOnly: true } }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Email"
              value={email || ""}
              placeholder="Not available"
              slotProps={{ input: { readOnly: true } }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Role"
              value={role || ""}
              slotProps={{ input: { readOnly: true } }}
            />
          </Grid>
        </Grid>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 2 }}
        >
          Identity is loaded from GET /api/auth/me. Account changes are managed
          by an administrator.
        </Typography>
      </SectionCard>

      <SectionCard title="Preferences" sx={{ mt: 3 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Switch checked={darkMode} onChange={toggleTheme} />
              }
              label="Dark Mode"
            />
          </Grid>
        </Grid>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 1 }}
        >
          Theme preference is stored locally in this browser only.
        </Typography>
      </SectionCard>
    </Layout>
  );
}

export default Settings;
