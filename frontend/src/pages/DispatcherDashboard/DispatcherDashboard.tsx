import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import type { SelectChangeEvent } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AddIcon from "@mui/icons-material/Add";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EngineeringIcon from "@mui/icons-material/Engineering";

import Layout from "../../components/Layout/Layout";
import {
  ErrorState,
  FilterToolbar,
  KpiCard,
  LoadingState,
  PageHeader,
  PriorityChip,
  SectionCard,
  StatusChip,
} from "../../components/Common";
import api, { unwrapList } from "../../services/api";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

interface ServiceRequest {
  id: number;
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
}

interface Engineer {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
}

interface Customer {
  id: number;
  companyName: string;
}

interface TechnicianRow {
  id: number;
  name: string;
  status: string;
  location: string;
}

function DispatcherDashboard() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [serviceRequests, setServiceRequests] =
    useState<ServiceRequest[]>([]);
  const [engineers, setEngineers] = useState<Engineer[]>([]);
  const [, setCustomers] = useState<Customer[]>([]);
  const [slaKpis, setSlaKpis] = useState({
    overdueCount: 0,
    slaBreachCount: 0,
    slaAtRiskCount: 0,
    openRequests: 0,
    closedRequests: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [assignDialogOpen, setAssignDialogOpen] =
    useState(false);
  const [selectedServiceRequestId, setSelectedServiceRequestId] =
    useState<number | "">("");
  const [selectedEngineerId, setSelectedEngineerId] =
    useState<number | "">("");
  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState("");

  const fetchDashboardData = async (showLoading = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError("");

      const [
        serviceRequestsResponse,
        engineersResponse,
        customersResponse,
        dashboardResponse,
      ] = await Promise.all([
        api.get("/work-orders", { params: { size: 200 } }),
        api.get("/engineers", { params: { size: 200 } }),
        api.get("/customers", { params: { size: 200 } }),
        api.get("/dashboard"),
      ]);

      setServiceRequests(unwrapList(serviceRequestsResponse.data));
      setEngineers(unwrapList(engineersResponse.data));
      setCustomers(unwrapList(customersResponse.data));

      const dash = dashboardResponse.data;
      setSlaKpis({
        overdueCount: dash.overdueCount ?? 0,
        slaBreachCount: dash.slaBreachCount ?? 0,
        slaAtRiskCount: dash.slaAtRiskCount ?? 0,
        openRequests: dash.openRequests ?? 0,
        closedRequests: dash.closedRequests ?? 0,
      });
    } catch (fetchError: any) {
      console.error(
        "Failed to fetch dispatcher dashboard data:",
        fetchError
      );

      if (fetchError.response) {
        setError(
          `Failed to load dashboard data. Server returned ${fetchError.response.status}.`
        );
      } else {
        setError("Could not connect to the backend.");
      }
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stats = useMemo(() => {
    const pendingCount = serviceRequests.filter(
      (item) => item.status === "NEW"
    ).length;
    const inProgressCount = serviceRequests.filter(
      (item) => item.status === "IN_PROGRESS"
    ).length;
    const completedCount = serviceRequests.filter(
      (item) => item.status === "COMPLETED"
    ).length;

    return [
      {
        title: "Total Work Orders",
        value: serviceRequests.length,
        color: theme.palette.primary.main,
        icon: <AssignmentIcon fontSize="medium" />,
      },
      {
        title: "NEW",
        value: pendingCount,
        color: theme.palette.info.main,
        icon: <PendingActionsIcon fontSize="medium" />,
      },
      {
        title: "IN_PROGRESS",
        value: inProgressCount,
        color: theme.palette.warning.main,
        icon: <AutorenewIcon fontSize="medium" />,
      },
      {
        title: "COMPLETED",
        value: completedCount,
        color: theme.palette.success.main,
        icon: <CheckCircleIcon fontSize="medium" />,
      },
    ];
  }, [serviceRequests, theme.palette]);

  const chartData = useMemo(() => {
    const statuses = [
      "NEW",
      "ASSIGNED",
      "IN_PROGRESS",
      "ON_HOLD",
      "COMPLETED",
      "CLOSED",
      "CANCELLED",
    ];
    return statuses
      .map((status) => ({
        status,
        count: serviceRequests.filter((item) => item.status === status)
          .length,
      }))
      .filter((row) => row.count > 0);
  }, [serviceRequests]);

  const technicians = useMemo<TechnicianRow[]>(() => {
    return engineers.map((engineer) => {
      const activeJob = serviceRequests.find(
        (item) =>
          item.engineerId === engineer.id &&
          item.status === "IN_PROGRESS"
      );

      return {
        id: engineer.id,
        name: `${engineer.firstName} ${engineer.lastName}`,
        status: activeJob ? "On Job" : "Available",
        location: activeJob?.siteName || "—",
      };
    });
  }, [engineers, serviceRequests]);

  const technicianChartData = useMemo(() => {
    const onJobCount = technicians.filter(
      (tech) => tech.status === "On Job"
    ).length;
    const availableCount = technicians.filter(
      (tech) => tech.status === "Available"
    ).length;

    return [
      { name: "Available", value: availableCount },
      { name: "On Job", value: onJobCount },
    ];
  }, [technicians]);

  const filteredWorkOrders = useMemo(() => {
    return serviceRequests.filter((item) => {
      const matchesSearch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.customerName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (item.engineerName || "Unassigned")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        String(item.id).includes(search);

      const matchesPriority =
        priorityFilter === "All" ||
        item.priority === priorityFilter;

      return matchesSearch && matchesPriority;
    });
  }, [serviceRequests, search, priorityFilter]);

  const highPriorityOrders = useMemo(() => {
    return serviceRequests.filter(
      (item) => item.priority === "High"
    );
  }, [serviceRequests]);

  const upcomingJobs = useMemo(() => {
    return serviceRequests.filter(
      (item) =>
        item.engineerId &&
        (item.status === "NEW" ||
          item.status === "IN_PROGRESS")
    );
  }, [serviceRequests]);

  const handleOpenAssignDialog = () => {
    setSelectedServiceRequestId("");
    setSelectedEngineerId("");
    setAssignError("");
    setAssignDialogOpen(true);
  };

  const handleCloseAssignDialog = () => {
    if (assigning) {
      return;
    }

    setAssignDialogOpen(false);
    setSelectedServiceRequestId("");
    setSelectedEngineerId("");
    setAssignError("");
  };

  const handleAssignTechnician = async () => {
    if (
      selectedServiceRequestId === "" ||
      selectedEngineerId === ""
    ) {
      setAssignError(
        "Please select both a work order and a technician."
      );
      return;
    }

    setAssigning(true);
    setAssignError("");

    try {
      await api.put(
        `/work-orders/${selectedServiceRequestId}/assign-engineer`,
        {
          engineerId: selectedEngineerId,
        }
      );

      setAssignDialogOpen(false);
      setSelectedServiceRequestId("");
      setSelectedEngineerId("");
      setSuccessMessage(
        "Technician assigned successfully."
      );

      await fetchDashboardData(false);
    } catch (assignFailure: any) {
      console.error(
        "Failed to assign technician:",
        assignFailure
      );

      if (assignFailure.response?.data?.message) {
        setAssignError(assignFailure.response.data.message);
      } else {
        setAssignError("Failed to assign technician.");
      }
    } finally {
      setAssigning(false);
    }
  };

  const pieColors = [
    theme.palette.success.main,
    theme.palette.warning.main,
  ];

  return (
    <Layout>
      <PageHeader
        title="Dispatcher Dashboard"
        subtitle="Coordinate work orders, technicians, and field operations"
      />

      {error && <ErrorState message={error} />}

      {successMessage && (
        <Alert
          severity="success"
          sx={{ mb: 2 }}
          onClose={() => setSuccessMessage("")}
        >
          {successMessage}
        </Alert>
      )}

      <FilterToolbar
        actions={
          <>
            <Button
              variant="contained"
              startIcon={<PersonAddIcon />}
              onClick={handleOpenAssignDialog}
            >
              Assign Technician
            </Button>
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={() => navigate("/workorders")}
            >
              Create Work Order
            </Button>
          </>
        }
      >
        <TextField
          size="small"
          placeholder="Search work orders..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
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

        <FormControl
          size="small"
          sx={{ minWidth: { xs: "100%", sm: 150 } }}
        >
          <InputLabel>Priority</InputLabel>
          <Select
            value={priorityFilter}
            label="Priority"
            onChange={(event: SelectChangeEvent) =>
              setPriorityFilter(event.target.value)
            }
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="High">High</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="Low">Low</MenuItem>
          </Select>
        </FormControl>
      </FilterToolbar>

      {loading ? (
        <LoadingState
          message="Loading dispatcher dashboard..."
          minHeight={400}
        />
      ) : (
        <>
          <Grid container spacing={3} sx={{ mb: 3 }}>
            {stats.map((item) => (
              <Grid
                key={item.title}
                size={{ xs: 12, sm: 6, lg: 3 }}
              >
                <KpiCard
                  title={item.title}
                  value={item.value}
                  color={item.color}
                  icon={item.icon}
                  variant="compact"
                />
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <SectionCard title="Technician Availability">
                <TableContainer sx={{ overflowX: "auto" }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Location</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {technicians.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} align="center">
                            No technicians found.
                          </TableCell>
                        </TableRow>
                      ) : (
                        technicians.map((tech) => (
                          <TableRow key={tech.id} hover>
                            <TableCell>{tech.name}</TableCell>
                            <TableCell>
                              <Chip
                                label={tech.status}
                                size="small"
                                color={
                                  tech.status === "Available"
                                    ? "success"
                                    : "warning"
                                }
                              />
                            </TableCell>
                            <TableCell>{tech.location}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>
            </Grid>

            <Grid size={{ xs: 12, lg: 6 }}>
              <SectionCard title="Work Orders">
                <TableContainer sx={{ overflowX: "auto" }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell>Customer</TableCell>
                        <TableCell>Priority</TableCell>
                        <TableCell>Technician</TableCell>
                        <TableCell>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredWorkOrders.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} align="center">
                            No work orders found.
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredWorkOrders.map((order) => (
                          <TableRow key={order.id} hover>
                            <TableCell>{order.id}</TableCell>
                            <TableCell>
                              {order.customerName}
                            </TableCell>
                            <TableCell>
                              <PriorityChip
                                priority={order.priority}
                              />
                            </TableCell>
                            <TableCell>
                              {order.engineerName ||
                                "Unassigned"}
                            </TableCell>
                            <TableCell>
                              <StatusChip status={order.status} />
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </SectionCard>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <SectionCard title="Work Order Status">
                <Box sx={{ width: "100%", height: 320 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={theme.palette.divider}
                      />
                      <XAxis
                        dataKey="status"
                        tick={{ fill: theme.palette.text.secondary }}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{ fill: theme.palette.text.secondary }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor:
                            theme.palette.background.paper,
                          border: `1px solid ${theme.palette.divider}`,
                        }}
                      />
                      <Bar
                        dataKey="count"
                        fill={theme.palette.primary.main}
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </SectionCard>
            </Grid>

            <Grid size={{ xs: 12, lg: 4 }}>
              <SectionCard title="Technician Availability Chart">
                <Box sx={{ width: "100%", height: 320 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={technicianChartData}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={90}
                        label
                      >
                        {technicianChartData.map(
                          (_entry, index) => (
                            <Cell
                              key={index}
                              fill={
                                pieColors[
                                  index % pieColors.length
                                ]
                              }
                            />
                          )
                        )}
                      </Pie>
                      <Legend />
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </SectionCard>
            </Grid>
          </Grid>

            <SectionCard title="Assigned Open Work Orders">
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mb: 2 }}
              >
                Open work orders with an assigned technician. Scheduled
                appointment times are not provided by the backend API.
              </Typography>
              <TableContainer sx={{ overflowX: "auto" }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Job ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Technician</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {upcomingJobs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          No assigned open work orders found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      upcomingJobs.map((job) => (
                        <TableRow hover key={job.id}>
                          <TableCell>{job.id}</TableCell>
                          <TableCell>
                            {job.customerName}
                          </TableCell>
                          <TableCell>
                            {job.engineerName}
                          </TableCell>
                          <TableCell>
                            <StatusChip status={job.status} />
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </SectionCard>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <KpiCard
                title="Active Technicians"
                value={engineers.length}
                color={theme.palette.primary.main}
                icon={<EngineeringIcon fontSize="medium" />}
                variant="compact"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <KpiCard
                title="Open"
                value={slaKpis.openRequests}
                color={theme.palette.info.main}
                icon={<PendingActionsIcon fontSize="medium" />}
                variant="compact"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <KpiCard
                title="Closed"
                value={slaKpis.closedRequests}
                color={theme.palette.success.main}
                icon={<CheckCircleIcon fontSize="medium" />}
                variant="compact"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <KpiCard
                title="SLA Breached"
                value={slaKpis.slaBreachCount}
                color={theme.palette.error.main}
                icon={<AssignmentIcon fontSize="medium" />}
                variant="compact"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <KpiCard
                title="Overdue"
                value={slaKpis.overdueCount}
                color={theme.palette.error.dark}
                icon={<AutorenewIcon fontSize="medium" />}
                variant="compact"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <KpiCard
                title="SLA At Risk"
                value={slaKpis.slaAtRiskCount}
                color={theme.palette.warning.main}
                icon={<PendingActionsIcon fontSize="medium" />}
                variant="compact"
              />
            </Grid>
          </Grid>

            <SectionCard title="High Priority Work Orders">
              <TableContainer sx={{ overflowX: "auto" }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Technician</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {highPriorityOrders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          No high priority work orders found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      highPriorityOrders.map((order) => (
                        <TableRow key={order.id} hover>
                          <TableCell>{order.id}</TableCell>
                          <TableCell>
                            {order.customerName}
                          </TableCell>
                          <TableCell>
                            {order.engineerName ||
                              "Unassigned"}
                          </TableCell>
                          <TableCell>
                            <StatusChip status={order.status} />
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </SectionCard>
          </Box>
        </>
      )}

      <Dialog
        open={assignDialogOpen}
        onClose={handleCloseAssignDialog}
        fullWidth
        maxWidth="sm"
        fullScreen={isMobile}
        aria-labelledby="assign-technician-dialog-title"
      >
        <DialogTitle id="assign-technician-dialog-title" sx={{ pb: 1 }}>
          <Typography variant="h6" component="span" sx={{ display: "block" }}>
            Assign Technician
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Assign an engineer to a work order
          </Typography>
        </DialogTitle>

        <DialogContent dividers>
          {assignError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {assignError}
            </Alert>
          )}

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                select
                label="Work Order"
                value={selectedServiceRequestId}
                onChange={(event) =>
                  setSelectedServiceRequestId(
                    Number(event.target.value)
                  )
                }
              >
                {serviceRequests.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.title} — {item.customerName}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                required
                select
                label="Technician"
                value={selectedEngineerId}
                onChange={(event) =>
                  setSelectedEngineerId(
                    Number(event.target.value)
                  )
                }
              >
                {engineers.map((engineer) => (
                  <MenuItem
                    key={engineer.id}
                    value={engineer.id}
                  >
                    {engineer.firstName} {engineer.lastName}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Box sx={{ flexGrow: 1 }} />

          <Button
            onClick={handleCloseAssignDialog}
            disabled={assigning}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleAssignTechnician}
            disabled={assigning}
          >
            {assigning ? "Assigning..." : "Assign"}
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
}

export default DispatcherDashboard;
