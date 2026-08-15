import { useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import ConfirmDialog from "../../components/Common/ConfirmDialog";
import {
  EmptyState,
  ErrorState,
  FilterToolbar,
  LoadingState,
  PageHeader,
} from "../../components/Common";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

import api, { unwrapList } from "../../services/api";

interface Site {
  id: number;
  customerId: number;
  customerName: string;
  siteName: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface SiteForm {
  customerId: number | "";
  siteName: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface CustomerOption {
  id: number;
  companyName: string;
}

const initialForm: SiteForm = {
  customerId: "",
  siteName: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

function Sites() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [sites, setSites] = useState<Site[]>([]);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [editingSite, setEditingSite] = useState<Site | null>(null);
  const [form, setForm] = useState<SiteForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [siteToDelete, setSiteToDelete] = useState<Site | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const handle = window.setTimeout(() => setDebouncedSearch(search), 300);
    return () => window.clearTimeout(handle);
  }, [search]);

  const fetchSites = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/sites", {
        params: {
          size: 200,
          search: debouncedSearch || undefined,
        },
      });

      setSites(unwrapList(response.data));
    } catch (error: any) {
      console.error("Failed to fetch sites:", error);

      if (error.response) {
        setError(
          `Failed to load sites. Server returned ${error.response.status}.`
        );
      } else {
        setError("Could not connect to the backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await api.get("/customers", { params: { size: 200 } });

      setCustomers(unwrapList(response.data));
    } catch (error: any) {
      console.error("Failed to fetch customers:", error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  useEffect(() => {
    fetchSites();
  }, [debouncedSearch]);

  const handleOpenAddDialog = () => {
    setEditingSite(null);
    setForm(initialForm);
    setFormError("");
    setOpenDialog(true);
  };

  const handleOpenEditDialog = (site: Site) => {
    setEditingSite(site);

    setForm({
      customerId: site.customerId,
      siteName: site.siteName,
      address: site.address,
      city: site.city,
      state: site.state,
      pincode: site.pincode,
    });

    setFormError("");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    if (saving) {
      return;
    }

    setOpenDialog(false);
    setEditingSite(null);
    setForm(initialForm);
    setFormError("");
  };

  const handleFormChange = (
    field: keyof SiteForm,
    value: string | number
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSaveSite = async () => {
    if (
      form.customerId === "" ||
      !form.siteName.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.pincode.trim()
    ) {
      setFormError("Please fill in all fields.");
      return;
    }

    setSaving(true);
    setFormError("");

    try {
      const siteData = {
        customerId: form.customerId,
        siteName: form.siteName.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim(),
      };

      if (editingSite) {
        await api.put(`/sites/${editingSite.id}`, siteData);
      } else {
        await api.post("/sites", siteData);
      }

      setOpenDialog(false);
      setEditingSite(null);
      setForm(initialForm);

      await fetchSites();
    } catch (error: any) {
      console.error("Failed to save site:", error);

      if (error.response?.data?.message) {
        setFormError(error.response.data.message);
      } else {
        setFormError(
          editingSite
            ? "Failed to update site."
            : "Failed to create site."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleOpenDeleteDialog = (site: Site) => {
    setSiteToDelete(site);
    setDeleteDialogOpen(true);
  };

  const handleCancelDelete = () => {
    if (deleting) {
      return;
    }

    setDeleteDialogOpen(false);
    setSiteToDelete(null);
  };

  const handleDeleteSite = async () => {
    if (!siteToDelete) {
      return;
    }

    setDeleting(true);

    try {
      await api.delete(`/sites/${siteToDelete.id}`);

      setDeleteDialogOpen(false);
      setSiteToDelete(null);

      await fetchSites();
    } catch (error: any) {
      console.error("Failed to delete site:", error);

      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Failed to delete site.");
      }
    } finally {
      setDeleting(false);
    }
  };

  const renderSiteCard = (site: Site) => (
    <Grid key={site.id} size={{ xs: 12, sm: 6, lg: 4 }}>
      <Card
        elevation={0}
        sx={{
          height: "100%",
          borderRadius: 3,
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          transition: "border-color 0.2s ease",
          "&:hover": {
            borderColor: "primary.main",
          },
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Typography
              variant="subtitle1"
              component="h2"
              sx={{ fontWeight: 600 }}
            >
              {site.siteName}
            </Typography>

            <Box sx={{ display: "flex", gap: 0.5, flexShrink: 0 }}>
              <Tooltip title="Edit site">
                <IconButton
                  size="small"
                  color="primary"
                  aria-label={`Edit ${site.siteName}`}
                  onClick={() => handleOpenEditDialog(site)}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Delete site">
                <IconButton
                  size="small"
                  color="error"
                  aria-label={`Delete ${site.siteName}`}
                  onClick={() => handleOpenDeleteDialog(site)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mt: 2,
            }}
          >
            <LocationOnOutlinedIcon
              fontSize="small"
              sx={{ color: "primary.main" }}
            />
            <Typography variant="body2" color="text.secondary">
              {site.city}, {site.state}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mt: 1,
            }}
          >
            <BusinessOutlinedIcon
              fontSize="small"
              sx={{ color: "text.secondary" }}
            />
            <Typography variant="body2">{site.customerName}</Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1,
              mt: 1,
            }}
          >
            <HomeOutlinedIcon
              fontSize="small"
              sx={{ color: "text.secondary", mt: 0.25 }}
            />
            <Typography variant="body2" color="text.secondary">
              {site.address}
            </Typography>
          </Box>

          <Chip
            size="small"
            label={site.pincode}
            sx={{
              mt: 2,
              bgcolor: "action.hover",
              color: "text.secondary",
              fontWeight: 500,
            }}
          />
        </CardContent>
      </Card>
    </Grid>
  );

  return (
    <Layout>
      <PageHeader
        title="Sites"
        subtitle="Manage customer service locations"
        actions={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAddDialog}
          >
            Add Site
          </Button>
        }
      />

      <FilterToolbar>
        <TextField
          size="small"
          placeholder="Search by site, customer, or city..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{
            flex: 1,
            minWidth: { xs: "100%", sm: 280 },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
      </FilterToolbar>

      {error && <ErrorState message={error} />}

      {loading ? (
        <LoadingState message="Loading sites..." minHeight={400} />
      ) : sites.length === 0 ? (
        <EmptyState
          title="No sites yet"
          description="Add your first service location to start assigning work orders."
          icon={<LocationOnOutlinedIcon sx={{ fontSize: 40 }} />}
          action={
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenAddDialog}
            >
              Add Site
            </Button>
          }
          minHeight={400}
        />
      ) : sites.length === 0 ? (
        <EmptyState
          title="No matching sites"
          description="Try adjusting your search terms."
          icon={<SearchIcon sx={{ fontSize: 40 }} />}
          minHeight={300}
        />
      ) : (
        <Grid container spacing={2.5}>
          {sites.map(renderSiteCard)}
        </Grid>
      )}

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
        fullScreen={isMobile}
        aria-labelledby="site-dialog-title"
      >
        <DialogTitle id="site-dialog-title" sx={{ pb: 1 }}>
          <Typography variant="h6" component="span" sx={{ display: "block" }}>
            {editingSite ? "Edit Site" : "Add Site"}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {editingSite
              ? "Update service location details"
              : "Register a new customer service location"}
          </Typography>
        </DialogTitle>

        <DialogContent dividers>
          {formError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {formError}
            </Alert>
          )}

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                select
                label="Customer"
                value={form.customerId}
                helperText="Select the customer this site belongs to"
                onChange={(event) =>
                  handleFormChange(
                    "customerId",
                    Number(event.target.value)
                  )
                }
              >
                {customers.map((customer) => (
                  <MenuItem key={customer.id} value={customer.id}>
                    {customer.companyName}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                label="Site Name"
                value={form.siteName}
                onChange={(event) =>
                  handleFormChange("siteName", event.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                multiline
                minRows={2}
                label="Address"
                value={form.address}
                onChange={(event) =>
                  handleFormChange("address", event.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                required
                label="City"
                value={form.city}
                onChange={(event) =>
                  handleFormChange("city", event.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                required
                label="State"
                value={form.state}
                onChange={(event) =>
                  handleFormChange("state", event.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                label="Pincode"
                value={form.pincode}
                onChange={(event) =>
                  handleFormChange("pincode", event.target.value)
                }
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Box sx={{ flexGrow: 1 }} />

          <Button onClick={handleCloseDialog} disabled={saving}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSaveSite}
            disabled={saving}
          >
            {saving ? "Saving..." : editingSite ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Site"
        message={
          siteToDelete
            ? `Are you sure you want to delete "${siteToDelete.siteName}"? This action cannot be undone.`
            : "Are you sure you want to delete this site?"
        }
        onCancel={handleCancelDelete}
        onConfirm={handleDeleteSite}
      />
    </Layout>
  );
}

export default Sites;
