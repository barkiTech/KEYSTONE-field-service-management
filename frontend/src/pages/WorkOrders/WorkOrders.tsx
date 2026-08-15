import { useEffect, useMemo, useState } from "react";
import Layout from "../../components/Layout/Layout";
import WorkOrderDialog, {
  type ServiceRequestForm,
} from "../../components/WorkOrders/WorkOrderDialog";
import ConfirmDialog from "../../components/Common/ConfirmDialog";
import {
  EmptyState,
  ErrorState,
  FilterToolbar,
  LoadingState,
  PageHeader,
  PriorityChip,
  StatusChip,
  dataGridSx,
} from "../../components/Common";

import {
  Box,
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import type { SelectChangeEvent } from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";

import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

import api, { unwrapList } from "../../services/api";

interface ServiceRequest {
  id: number;
  code?: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  customerId: number;
  customerName: string;
  siteId: number;
  siteName: string;
  engineerId?: number;
  engineerName?: string;
  slaDueAt?: string | null;
  slaBreached?: boolean;
  slaAtRisk?: boolean;
  overdue?: boolean;
  totalPartsCost?: number;
  totalLabourMinutes?: number;
}

interface CustomerOption {
  id: number;
  companyName: string;
}

interface SiteOption {
  id: number;
  customerId: number;
  siteName: string;
}

interface EngineerOption {
  id: number;
  firstName: string;
  lastName: string;
}

function WorkOrders() {
  const [rows, setRows] = useState<ServiceRequest[]>([]);
  const [customers, setCustomers] = useState<CustomerOption[]>([]);
  const [sites, setSites] = useState<SiteOption[]>([]);
  const [engineers, setEngineers] = useState<EngineerOption[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [open, setOpen] = useState(false);
  const [selectedWorkOrder, setSelectedWorkOrder] =
    useState<ServiceRequest | null>(null);

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handle = window.setTimeout(() => setDebouncedSearch(search), 300);
    return () => window.clearTimeout(handle);
  }, [search]);

  const fetchServiceRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/work-orders", {
        params: {
          size: 200,
          search: debouncedSearch || undefined,
          status: statusFilter !== "All" ? statusFilter : undefined,
          priority: priorityFilter !== "All" ? priorityFilter : undefined,
        },
      });

      setRows(unwrapList(response.data));
    } catch (error: any) {
      console.error("Failed to fetch service requests:", error);

      if (error.response) {
        setError(
          `Failed to load work orders. Server returned ${error.response.status}.`
        );
      } else {
        setError("Could not connect to the backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchLookupData = async () => {
    try {
      const [customersResponse, sitesResponse, engineersResponse] =
        await Promise.all([
          api.get("/customers", { params: { size: 200 } }),
          api.get("/sites", { params: { size: 200 } }),
          api.get("/engineers", { params: { size: 200 } }),
        ]);

      setCustomers(unwrapList(customersResponse.data));
      setSites(unwrapList(sitesResponse.data));
      setEngineers(unwrapList(engineersResponse.data));
    } catch (error: any) {
      console.error("Failed to fetch lookup data:", error);
    }
  };

  useEffect(() => {
    fetchLookupData();
  }, []);

  useEffect(() => {
    fetchServiceRequests();
  }, [debouncedSearch, statusFilter, priorityFilter]);

  const buildPayload = (form: ServiceRequestForm) => ({
    title: form.title.trim(),
    description: form.description.trim(),
    priority: form.priority,
    status: form.status,
    customerId: form.customerId,
    siteId: form.siteId,
    engineerId:
      form.engineerId === "" ? null : form.engineerId,
  });

  const validateForm = (form: ServiceRequestForm) => {
    if (
      !form.title.trim() ||
      form.customerId === "" ||
      form.siteId === "" ||
      !form.priority ||
      !form.status
    ) {
      setFormError("Please fill in all required fields.");
      return false;
    }

    return true;
  };

  const handleOpenCreate = () => {
    setSelectedWorkOrder(null);
    setFormError("");
    setOpen(true);
  };

  const handleSave = async (form: ServiceRequestForm) => {
    if (!validateForm(form)) {
      return;
    }

    setSaving(true);
    setFormError("");

    try {
      const payload = buildPayload(form);

      if (selectedWorkOrder) {
        await api.put(
          `/work-orders/${selectedWorkOrder.id}`,
          payload
        );
      } else {
        await api.post("/work-orders", payload);
      }

      setOpen(false);
      setSelectedWorkOrder(null);

      await fetchServiceRequests();
    } catch (error: any) {
      console.error("Failed to save service request:", error);

      if (error.response?.data?.message) {
        setFormError(error.response.data.message);
      } else if (typeof error.response?.data === "string") {
        setFormError(error.response.data);
      } else {
        setFormError(
          selectedWorkOrder
            ? "Failed to update work order."
            : "Failed to create work order."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (deleteId === null) {
      return;
    }

    setDeleting(true);

    try {
      await api.delete(`/work-orders/${deleteId}`);

      setDeleteOpen(false);
      setDeleteId(null);

      await fetchServiceRequests();
    } catch (error: any) {
      console.error("Failed to delete service request:", error);

      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Failed to delete work order.");
      }
    } finally {
      setDeleting(false);
    }
  };

  const workOrderToDelete = rows.find((row) => row.id === deleteId);

  const columns: GridColDef[] = useMemo(
    () => [
      {
        field: "title",
        headerName: "Title",
        flex: 1.2,
        minWidth: 160,
        renderCell: (params) => (
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
        ),
      },
      {
        field: "customerName",
        headerName: "Customer",
        flex: 1,
        minWidth: 140,
      },
      {
        field: "siteName",
        headerName: "Site",
        flex: 1,
        minWidth: 120,
      },
      {
        field: "engineerName",
        headerName: "Engineer",
        flex: 1,
        minWidth: 130,
        renderCell: (params) => {
          const name = params.row.engineerName;

          if (!name) {
            return (
              <Typography variant="body2" color="text.secondary">
                Unassigned
              </Typography>
            );
          }

          return (
            <Typography variant="body2">{name}</Typography>
          );
        },
      },
      {
        field: "priority",
        headerName: "Priority",
        flex: 0.8,
        minWidth: 110,
        renderCell: (params) => (
          <PriorityChip priority={params.value as string} />
        ),
      },
      {
        field: "status",
        headerName: "Status",
        flex: 0.9,
        minWidth: 120,
        renderCell: (params) => (
          <StatusChip status={params.value as string} />
        ),
      },
      {
        field: "totalPartsCost",
        headerName: "Parts $",
        width: 100,
        valueFormatter: (value) =>
          value == null ? "0.00" : Number(value).toFixed(2),
      },
      {
        field: "totalLabourMinutes",
        headerName: "Labour min",
        width: 110,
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
            <Tooltip title="Edit work order">
              <IconButton
                size="small"
                color="primary"
                aria-label="Edit work order"
                onClick={() => {
                  setSelectedWorkOrder(params.row);
                  setFormError("");
                  setOpen(true);
                }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete work order">
              <IconButton
                size="small"
                color="error"
                aria-label="Delete work order"
                onClick={() => {
                  setDeleteId(params.row.id);
                  setDeleteOpen(true);
                }}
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
        title="Work Orders"
        subtitle="Manage and track field service requests"
        actions={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenCreate}
          >
            Add Work Order
          </Button>
        }
      />

      <FilterToolbar>
        <TextField
          size="small"
          placeholder="Search work orders..."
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

        <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 160 } }}>
          <InputLabel>Status</InputLabel>

          <Select
            value={statusFilter}
            label="Status"
            onChange={(event: SelectChangeEvent) =>
              setStatusFilter(event.target.value)
            }
          >
            <MenuItem value="All">All Status</MenuItem>
            <MenuItem value="NEW">NEW</MenuItem>
            <MenuItem value="ASSIGNED">ASSIGNED</MenuItem>
            <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
            <MenuItem value="ON_HOLD">ON_HOLD</MenuItem>
            <MenuItem value="COMPLETED">COMPLETED</MenuItem>
            <MenuItem value="CLOSED">CLOSED</MenuItem>
            <MenuItem value="CANCELLED">CANCELLED</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 160 } }}>
          <InputLabel>Priority</InputLabel>

          <Select
            value={priorityFilter}
            label="Priority"
            onChange={(event: SelectChangeEvent) =>
              setPriorityFilter(event.target.value)
            }
          >
            <MenuItem value="All">All Priority</MenuItem>
            <MenuItem value="HIGH">HIGH</MenuItem>
            <MenuItem value="MEDIUM">MEDIUM</MenuItem>
            <MenuItem value="LOW">LOW</MenuItem>
          </Select>
        </FormControl>
      </FilterToolbar>

      {error && <ErrorState message={error} />}

      {loading ? (
        <LoadingState
          message="Loading work orders..."
          minHeight={400}
        />
      ) : rows.length === 0 ? (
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
            title="No work orders yet"
            description="Create your first work order to start tracking field service requests."
            icon={<AssignmentOutlinedIcon sx={{ fontSize: 40 }} />}
            action={
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleOpenCreate}
              >
                Add Work Order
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
            rows={rows}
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
              noRowsLabel: "No work orders match your filters",
            }}
          />
        </Paper>
      )}

      <WorkOrderDialog
        open={open}
        onClose={() => {
          if (saving) {
            return;
          }

          setOpen(false);
          setSelectedWorkOrder(null);
          setFormError("");
        }}
        onSave={handleSave}
        initialData={
          selectedWorkOrder
            ? {
                title: selectedWorkOrder.title,
                description:
                  selectedWorkOrder.description || "",
                customerId: selectedWorkOrder.customerId,
                siteId: selectedWorkOrder.siteId,
                engineerId:
                  selectedWorkOrder.engineerId ?? "",
                priority: selectedWorkOrder.priority,
                status: selectedWorkOrder.status,
              }
            : undefined
        }
        customers={customers}
        sites={sites}
        engineers={engineers}
        saving={saving}
        formError={formError}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete Work Order"
        message={`Are you sure you want to delete "${workOrderToDelete?.title ?? "this work order"}"? This action cannot be undone.`}
        onCancel={() => {
          if (deleting) {
            return;
          }

          setDeleteOpen(false);
          setDeleteId(null);
        }}
        onConfirm={confirmDelete}
      />
    </Layout>
  );
}

export default WorkOrders;
