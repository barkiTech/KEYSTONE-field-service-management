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
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";

import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

import api, { unwrapList } from "../../services/api";

interface Customer {
  id: number;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}

interface CustomerForm {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}

const initialForm: CustomerForm = {
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  address: "",
};

function Customers() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [editingCustomer, setEditingCustomer] =
    useState<Customer | null>(null);

  const [form, setForm] = useState<CustomerForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] =
    useState<Customer | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handle = window.setTimeout(() => setDebouncedSearch(search), 300);
    return () => window.clearTimeout(handle);
  }, [search]);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/customers", {
        params: {
          size: 200,
          search: debouncedSearch || undefined,
        },
      });

      setCustomers(unwrapList(response.data));
    } catch (error: any) {
      console.error("Failed to fetch customers:", error);

      if (error.response) {
        setError(
          `Failed to load customers. Server returned ${error.response.status}.`
        );
      } else {
        setError("Could not connect to the backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [debouncedSearch]);

  const handleOpenAddDialog = () => {
    setEditingCustomer(null);
    setForm(initialForm);
    setFormError("");
    setOpenDialog(true);
  };

  const handleOpenEditDialog = (customer: Customer) => {
    setEditingCustomer(customer);

    setForm({
      companyName: customer.companyName,
      contactPerson: customer.contactPerson,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
    });

    setFormError("");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    if (saving) {
      return;
    }

    setOpenDialog(false);
    setEditingCustomer(null);
    setForm(initialForm);
    setFormError("");
  };

  const handleFormChange = (
    field: keyof CustomerForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSaveCustomer = async () => {
    if (
      !form.companyName.trim() ||
      !form.contactPerson.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.address.trim()
    ) {
      setFormError("Please fill in all fields.");
      return;
    }

    setSaving(true);
    setFormError("");

    try {
      const customerData = {
        companyName: form.companyName.trim(),
        contactPerson: form.contactPerson.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      };

      if (editingCustomer) {
        await api.put(
          `/customers/${editingCustomer.id}`,
          customerData
        );
      } else {
        await api.post("/customers", customerData);
      }

      setOpenDialog(false);
      setEditingCustomer(null);
      setForm(initialForm);

      await fetchCustomers();
    } catch (error: any) {
      console.error("Failed to save customer:", error);

      if (error.response?.data?.message) {
        setFormError(error.response.data.message);
      } else {
        setFormError(
          editingCustomer
            ? "Failed to update customer."
            : "Failed to create customer."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleOpenDeleteDialog = (customer: Customer) => {
    setCustomerToDelete(customer);
    setDeleteDialogOpen(true);
  };

  const handleCancelDelete = () => {
    if (deleting) {
      return;
    }

    setDeleteDialogOpen(false);
    setCustomerToDelete(null);
  };

  const handleDeleteCustomer = async () => {
    if (!customerToDelete) {
      return;
    }

    setDeleting(true);

    try {
      await api.delete(
        `/customers/${customerToDelete.id}`
      );

      setDeleteDialogOpen(false);
      setCustomerToDelete(null);

      await fetchCustomers();
    } catch (error: any) {
      console.error("Failed to delete customer:", error);

      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Failed to delete customer.");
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
            params.row.companyName?.charAt(0)?.toUpperCase() || "C";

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
        field: "companyName",
        headerName: "Company",
        flex: 1.4,
        minWidth: 140,
        renderCell: (params) => (
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
        ),
      },
      {
        field: "contactPerson",
        headerName: "Contact Person",
        flex: 1.2,
        minWidth: 130,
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
        field: "address",
        headerName: "Address",
        flex: 1.5,
        minWidth: 140,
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
            <Tooltip title="Edit customer">
              <IconButton
                size="small"
                color="primary"
                aria-label="Edit customer"
                onClick={() =>
                  handleOpenEditDialog(params.row as Customer)
                }
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete customer">
              <IconButton
                size="small"
                color="error"
                aria-label="Delete customer"
                onClick={() =>
                  handleOpenDeleteDialog(params.row as Customer)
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

  return (
    <Layout>
      <PageHeader
        title="Customers"
        subtitle="Manage customer accounts and service relationships"
        actions={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAddDialog}
          >
            Add Customer
          </Button>
        }
      />

      <FilterToolbar>
        <TextField
          size="small"
          placeholder="Search customers..."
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
          message="Loading customers..."
          minHeight={400}
        />
      ) : customers.length === 0 ? (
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
            title="No customers yet"
            description="Add your first customer to start managing service relationships."
            icon={<BusinessOutlinedIcon sx={{ fontSize: 40 }} />}
            action={
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleOpenAddDialog}
              >
                Add Customer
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
            rows={customers}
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
              noRowsLabel: "No customers match your search",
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
        aria-labelledby="customer-dialog-title"
      >
        <DialogTitle id="customer-dialog-title" sx={{ pb: 1 }}>
          <Typography variant="h6" component="span" sx={{ display: "block" }}>
            {editingCustomer ? "Edit Customer" : "Add Customer"}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {editingCustomer
              ? "Update customer account details"
              : "Create a new customer account"}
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
                label="Company Name"
                value={form.companyName}
                onChange={(event) =>
                  handleFormChange("companyName", event.target.value)
                }
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                label="Contact Person"
                value={form.contactPerson}
                onChange={(event) =>
                  handleFormChange("contactPerson", event.target.value)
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
                  handleFormChange("email", event.target.value)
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
                  handleFormChange("phone", event.target.value)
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
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Box sx={{ flexGrow: 1 }} />

          <Button onClick={handleCloseDialog} disabled={saving}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSaveCustomer}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editingCustomer
                ? "Update"
                : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Customer"
        message={`Are you sure you want to delete "${customerToDelete?.companyName ?? "this customer"}"? This action cannot be undone.`}
        onCancel={handleCancelDelete}
        onConfirm={handleDeleteCustomer}
      />
    </Layout>
  );
}

export default Customers;
