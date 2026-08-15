import { useEffect, useMemo, useState } from "react";
import Layout from "../../components/Layout/Layout";
import ConfirmDialog from "../../components/Common/ConfirmDialog";
import {
  EmptyState,
  ErrorState,
  FilterToolbar,
  LoadingState,
  PageHeader,
  dataGridSx,
} from "../../components/Common";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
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
import EngineeringOutlinedIcon from "@mui/icons-material/EngineeringOutlined";

import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

import api, { unwrapList } from "../../services/api";

interface Engineer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
}

interface EngineerForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
}

const initialForm: EngineerForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  specialization: "",
};

function Engineers() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [engineers, setEngineers] = useState<Engineer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [editingEngineer, setEditingEngineer] =
    useState<Engineer | null>(null);

  const [form, setForm] =
    useState<EngineerForm>(initialForm);

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [deleteDialogOpen, setDeleteDialogOpen] =
    useState(false);

  const [engineerToDelete, setEngineerToDelete] =
    useState<Engineer | null>(null);

  const [deleting, setDeleting] = useState(false);

  const [search, setSearch] = useState("");

  const fetchEngineers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/engineers");

      setEngineers(unwrapList(response.data));
    } catch (error: any) {
      console.error(
        "Failed to fetch engineers:",
        error
      );

      if (error.response) {
        setError(
          `Failed to load engineers. Server returned ${error.response.status}.`
        );
      } else {
        setError("Could not connect to the backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEngineers();
  }, []);

  const filteredRows = engineers.filter((row) => {
    const query = search.toLowerCase();

    return (
      row.firstName.toLowerCase().includes(query) ||
      row.lastName.toLowerCase().includes(query) ||
      row.email.toLowerCase().includes(query) ||
      row.phone.toLowerCase().includes(query) ||
      row.specialization.toLowerCase().includes(query)
    );
  });

  const handleOpenAddDialog = () => {
    setEditingEngineer(null);
    setForm(initialForm);
    setFormError("");
    setOpenDialog(true);
  };

  const handleOpenEditDialog = (
    engineer: Engineer
  ) => {
    setEditingEngineer(engineer);

    setForm({
      firstName: engineer.firstName,
      lastName: engineer.lastName,
      email: engineer.email,
      phone: engineer.phone,
      specialization: engineer.specialization,
    });

    setFormError("");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    if (saving) {
      return;
    }

    setOpenDialog(false);
    setEditingEngineer(null);
    setForm(initialForm);
    setFormError("");
  };

  const handleFormChange = (
    field: keyof EngineerForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSaveEngineer = async () => {
    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.specialization.trim()
    ) {
      setFormError("Please fill in all fields.");
      return;
    }

    setSaving(true);
    setFormError("");

    try {
      const engineerData = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        specialization:
          form.specialization.trim(),
      };

      if (editingEngineer) {
        await api.put(
          `/engineers/${editingEngineer.id}`,
          engineerData
        );
      } else {
        await api.post(
          "/engineers",
          engineerData
        );
      }

      setOpenDialog(false);
      setEditingEngineer(null);
      setForm(initialForm);

      await fetchEngineers();
    } catch (error: any) {
      console.error(
        "Failed to save engineer:",
        error
      );

      if (error.response?.data?.message) {
        setFormError(
          error.response.data.message
        );
      } else {
        setFormError(
          editingEngineer
            ? "Failed to update engineer."
            : "Failed to create engineer."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleOpenDeleteDialog = (
    engineer: Engineer
  ) => {
    setEngineerToDelete(engineer);
    setDeleteDialogOpen(true);
  };

  const handleCancelDelete = () => {
    if (deleting) {
      return;
    }

    setDeleteDialogOpen(false);
    setEngineerToDelete(null);
  };

  const handleDeleteEngineer = async () => {
    if (!engineerToDelete) {
      return;
    }

    setDeleting(true);

    try {
      await api.delete(
        `/engineers/${engineerToDelete.id}`
      );

      setDeleteDialogOpen(false);
      setEngineerToDelete(null);

      await fetchEngineers();
    } catch (error: any) {
      console.error(
        "Failed to delete engineer:",
        error
      );

      if (error.response?.data?.message) {
        setError(
          error.response.data.message
        );
      } else {
        setError("Failed to delete engineer.");
      }
    } finally {
      setDeleting(false);
    }
  };

  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: "avatar",
        headerName: "",
        width: 56,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => {
          const initial =
            params.row.firstName?.charAt(0)?.toUpperCase() || "E";

          return (
            <Avatar
              sx={{
                width: 32,
                height: 32,
                fontSize: 14,
                fontWeight: 500,
                bgcolor: "action.selected",
                color: "text.secondary",
              }}
            >
              {initial}
            </Avatar>
          );
        },
      },
      {
        field: "firstName",
        headerName: "First Name",
        flex: 1,
        minWidth: 120,
        renderCell: (params) => (
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
        ),
      },
      {
        field: "lastName",
        headerName: "Last Name",
        flex: 1,
        minWidth: 120,
      },
      {
        field: "email",
        headerName: "Email",
        flex: 1.5,
        minWidth: 160,
      },
      {
        field: "phone",
        headerName: "Phone",
        flex: 1,
        minWidth: 120,
      },
      {
        field: "specialization",
        headerName: "Specialization",
        flex: 1.3,
        minWidth: 130,
      },
      {
        field: "actions",
        headerName: "Actions",
        width: 110,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        renderCell: (params) => (
          <Box sx={{ display: "flex", gap: 0.5 }}>
            <Tooltip title="Edit engineer">
              <IconButton
                size="small"
                color="primary"
                aria-label="Edit engineer"
                onClick={() =>
                  handleOpenEditDialog(params.row as Engineer)
                }
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete engineer">
              <IconButton
                size="small"
                color="error"
                aria-label="Delete engineer"
                onClick={() =>
                  handleOpenDeleteDialog(params.row as Engineer)
                }
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        ),
      },
    ],
    []
  );

  const engineerDisplayName = engineerToDelete
    ? `${engineerToDelete.firstName} ${engineerToDelete.lastName}`
    : "this engineer";

  return (
    <Layout>
      <PageHeader
        title="Engineers"
        subtitle="Manage field service engineers and workforce records"
        actions={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAddDialog}
          >
            Add Engineer
          </Button>
        }
      />

      <FilterToolbar>
        <TextField
          size="small"
          placeholder="Search engineers..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          sx={{
            flex: 1,
            minWidth: { xs: "100%", sm: 220 },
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
        <LoadingState
          message="Loading engineers..."
          minHeight={400}
        />
      ) : engineers.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            border: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <EmptyState
            title="No engineers yet"
            description="Add your first engineer to start building your field service workforce."
            icon={<EngineeringOutlinedIcon sx={{ fontSize: 40 }} />}
            action={
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleOpenAddDialog}
              >
                Add Engineer
              </Button>
            }
            minHeight={400}
          />
        </Paper>
      ) : (
        <Paper
          elevation={0}
          sx={{
            height: 550,
            borderRadius: 3,
            border: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            overflowX: "auto",
            minWidth: 0,
          }}
        >
          <DataGrid
            rows={filteredRows}
            columns={columns}
            pageSizeOptions={[5, 10]}
            initialState={{
              pagination: {
                paginationModel: {
                  page: 0,
                  pageSize: 5,
                },
              },
            }}
            disableRowSelectionOnClick
            disableColumnMenu
            sx={dataGridSx}
            localeText={{
              noRowsLabel: "No engineers match your search",
            }}
          />
        </Paper>
      )}

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
        fullScreen={isMobile}
        aria-labelledby="engineer-dialog-title"
      >
        <DialogTitle id="engineer-dialog-title" sx={{ pb: 1 }}>
          <Typography variant="h6" component="span" sx={{ display: "block" }}>
            {editingEngineer ? "Edit Engineer" : "Add Engineer"}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {editingEngineer
              ? "Update engineer profile details"
              : "Create a new field service engineer record"}
          </Typography>
        </DialogTitle>

        <DialogContent dividers>
          {formError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {formError}
            </Alert>
          )}

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                label="First Name"
                value={form.firstName}
                onChange={(event) =>
                  handleFormChange(
                    "firstName",
                    event.target.value
                  )
                }
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                label="Last Name"
                value={form.lastName}
                onChange={(event) =>
                  handleFormChange(
                    "lastName",
                    event.target.value
                  )
                }
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                type="email"
                label="Email"
                value={form.email}
                onChange={(event) =>
                  handleFormChange(
                    "email",
                    event.target.value
                  )
                }
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                required
                label="Phone"
                value={form.phone}
                onChange={(event) =>
                  handleFormChange(
                    "phone",
                    event.target.value
                  )
                }
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                label="Specialization"
                value={form.specialization}
                onChange={(event) =>
                  handleFormChange(
                    "specialization",
                    event.target.value
                  )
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
            onClick={handleSaveEngineer}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editingEngineer
                ? "Update"
                : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Engineer"
        message={`Are you sure you want to delete "${engineerDisplayName}"? This action cannot be undone.`}
        onCancel={handleCancelDelete}
        onConfirm={handleDeleteEngineer}
      />
    </Layout>
  );
}

export default Engineers;
