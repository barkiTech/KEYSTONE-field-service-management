import { useEffect } from "react";

import Layout from "../../components/Layout/Layout";
import {
  ErrorState,
  LoadingState,
  PageHeader,
  SectionCard,
} from "../../components/Common";
import { useAuth } from "../../context/AuthContext";

import {
  Box,
  Typography,
  Avatar,
  TextField,
  Grid,
} from "@mui/material";

function Profile() {
  const {
    loading,
    email,
    firstName,
    lastName,
    role,
    userId,
    customerId,
    engineerId,
    refreshMe,
    isAuthenticated,
  } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      void refreshMe();
    }
  }, [isAuthenticated, refreshMe]);

  const displayName =
    [firstName, lastName].filter(Boolean).join(" ").trim() ||
    email ||
    "—";

  const initials =
    (firstName?.[0] || email?.[0] || "?").toUpperCase() +
    (lastName?.[0] || "").toUpperCase();

  if (loading) {
    return (
      <Layout>
        <PageHeader title="My Profile" subtitle="Your account identity" />
        <LoadingState message="Loading profile..." />
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <PageHeader title="My Profile" subtitle="Your account identity" />
        <ErrorState message="You must be signed in to view your profile." />
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHeader
        title="My Profile"
        subtitle="Identity from the authenticated session (GET /api/auth/me)"
      />

      <SectionCard>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Avatar
            sx={{
              width: 120,
              height: 120,
              fontSize: 40,
              bgcolor: "primary.main",
            }}
          >
            {initials}
          </Avatar>

          <Typography
            variant="h5"
            sx={{
              mt: 2,
              fontWeight: 700,
            }}
          >
            {displayName}
          </Typography>

          <Typography color="text.secondary">{role || "—"}</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Full Name"
              value={displayName === "—" ? "" : displayName}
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

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="User ID"
              value={userId != null ? String(userId) : ""}
              slotProps={{ input: { readOnly: true } }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Linked Customer ID"
              value={customerId != null ? String(customerId) : ""}
              placeholder="Not linked"
              slotProps={{ input: { readOnly: true } }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Linked Engineer ID"
              value={engineerId != null ? String(engineerId) : ""}
              placeholder="Not linked"
              slotProps={{ input: { readOnly: true } }}
            />
          </Grid>
        </Grid>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 3 }}
        >
          Profile fields are read-only from the backend identity. Contact an
          administrator to change account details.
        </Typography>
      </SectionCard>
    </Layout>
  );
}

export default Profile;
