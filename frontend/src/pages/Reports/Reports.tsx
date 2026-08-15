import { useEffect, useMemo, useState } from "react";

import Layout from "../../components/Layout/Layout";
import api, { unwrapList } from "../../services/api";

import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
  useTheme,
} from "@mui/material";

import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import EngineeringIcon from "@mui/icons-material/Engineering";
import BusinessIcon from "@mui/icons-material/Business";
import BuildIcon from "@mui/icons-material/Build";

import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import RefreshIcon from "@mui/icons-material/Refresh";

import StatusChart from "../../components/Reports/StatusChart";
import MonthlyChart from "../../components/Reports/MonthlyChart";
import EngineerChart from "../../components/Reports/EngineerChart";

import {
  EmptyState,
  ErrorState,
  FilterToolbar,
  KpiCard,
  LoadingState,
  PageHeader,
} from "../../components/Common";

import {
  exportReportExcel,
  exportReportPdf,
  type ReportExportInput,
  type ReportFilterLabels,
} from "./reportExport";

import type { StatusChartDatum } from "../../components/Reports/StatusChart";
import type { EngineerChartDatum } from "../../components/Reports/EngineerChart";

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
}

interface Customer {
  id: number;
  companyName: string;
}

interface Site {
  id: number;
  siteName: string;
  customerId: number;
}

function buildStatusChartData(
  requests: ServiceRequest[]
): StatusChartDatum[] {
  const pendingCount = requests.filter(
    (item) => item.status === "NEW"
  ).length;
  const inProgressCount = requests.filter(
    (item) => item.status === "IN_PROGRESS"
  ).length;
  const completedCount = requests.filter(
    (item) => item.status === "COMPLETED"
  ).length;

  return [
    { name: "NEW", value: pendingCount },
    { name: "IN_PROGRESS", value: inProgressCount },
    { name: "COMPLETED", value: completedCount },
  ];
}

function buildEngineerChartData(
  requests: ServiceRequest[]
): EngineerChartDatum[] {
  const counts = new Map<string, number>();

  requests.forEach((item) => {
    const label =
      item.engineerId != null && item.engineerName
        ? item.engineerName
        : "Unassigned";

    counts.set(label, (counts.get(label) || 0) + 1);
  });

  return Array.from(counts.entries()).map(
    ([engineer, count]) => ({
      engineer,
      count,
    })
  );
}

function Reports() {
  const theme = useTheme();

  const [serviceRequests, setServiceRequests] =
    useState<ServiceRequest[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [engineers, setEngineers] = useState<Engineer[]>([]);
  const [sites, setSites] = useState<Site[]>([]);
  const [summary, setSummary] = useState<{
    overdueCount: number;
    slaBreachCount: number;
    statusCounts: Record<string, number>;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] =
    useState("All");
  const [engineerFilter, setEngineerFilter] = useState<
    number | "all" | "unassigned"
  >("all");
  const [customerFilter, setCustomerFilter] = useState<
    number | "all"
  >("all");

  const fetchReportData = async () => {
    try {
      setLoading(true);
      setError("");

      const [srRes, custRes, engRes, sitesRes, summaryRes] =
        await Promise.all([
          api.get("/work-orders", { params: { size: 200 } }),
          api.get("/customers", { params: { size: 200 } }),
          api.get("/engineers", { params: { size: 200 } }),
          api.get("/sites", { params: { size: 200 } }),
          api.get("/reports/summary"),
        ]);

      setServiceRequests(unwrapList(srRes.data));
      setCustomers(unwrapList(custRes.data));
      setEngineers(unwrapList(engRes.data));
      setSites(unwrapList(sitesRes.data));
      setSummary(summaryRes.data);
    } catch (fetchError: any) {
      console.error("Failed to fetch report data:", fetchError);
      setError(
        "Unable to load report data. Please check the backend connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReportData();
  }, []);

  const filteredServiceRequests = useMemo(() => {
    return serviceRequests.filter((item) => {
      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;
      const matchesPriority =
        priorityFilter === "All" ||
        item.priority === priorityFilter;
      const matchesEngineer =
        engineerFilter === "all" ||
        (engineerFilter === "unassigned"
          ? item.engineerId == null
          : item.engineerId === engineerFilter);
      const matchesCustomer =
        customerFilter === "all" ||
        item.customerId === customerFilter;

      return (
        matchesStatus &&
        matchesPriority &&
        matchesEngineer &&
        matchesCustomer
      );
    });
  }, [
    serviceRequests,
    statusFilter,
    priorityFilter,
    engineerFilter,
    customerFilter,
  ]);

  const statusChartData = useMemo(
    () => buildStatusChartData(filteredServiceRequests),
    [filteredServiceRequests]
  );

  const engineerChartData = useMemo(
    () => buildEngineerChartData(filteredServiceRequests),
    [filteredServiceRequests]
  );

  const completedCount = useMemo(
    () =>
      filteredServiceRequests.filter(
        (item) => item.status === "COMPLETED"
      ).length,
    [filteredServiceRequests]
  );

  const pendingCount = useMemo(
    () =>
      filteredServiceRequests.filter(
        (item) => item.status === "NEW"
      ).length,
    [filteredServiceRequests]
  );

  const hasActiveFilters =
    statusFilter !== "All" ||
    priorityFilter !== "All" ||
    engineerFilter !== "all" ||
    customerFilter !== "all";

  const filterLabels = useMemo<ReportFilterLabels>(() => {
    const selectedEngineer = engineers.find(
      (engineer) => engineer.id === engineerFilter
    );
    const selectedCustomer = customers.find(
      (customer) => customer.id === customerFilter
    );

    return {
      status: statusFilter,
      priority: priorityFilter,
      engineer:
        engineerFilter === "all"
          ? "All Engineers"
          : engineerFilter === "unassigned"
            ? "Unassigned"
            : `${selectedEngineer?.firstName ?? ""} ${selectedEngineer?.lastName ?? ""}`.trim(),
      customer:
        customerFilter === "all"
          ? "All Customers"
          : selectedCustomer?.companyName || "Unknown",
    };
  }, [
    statusFilter,
    priorityFilter,
    engineerFilter,
    customerFilter,
    engineers,
    customers,
  ]);

  const buildExportInput = (): ReportExportInput => {
    const generatedAt = new Date();

    return {
      generatedAt,
      filters: filterLabels,
      kpis: {
        workOrders: filteredServiceRequests.length,
        completed: completedCount,
        pending: pendingCount,
        engineers: engineers.length,
        customers: customers.length,
        sites: sites.length,
      },
      statusBreakdown: statusChartData,
      engineerBreakdown: engineerChartData,
      workOrders: filteredServiceRequests.map((item) => ({
        id: item.id,
        title: item.title,
        customerName: item.customerName,
        siteName: item.siteName,
        engineerName: item.engineerName || "Unassigned",
        priority: item.priority,
        status: item.status,
      })),
    };
  };

  const handleClearFilters = () => {
    setStatusFilter("All");
    setPriorityFilter("All");
    setEngineerFilter("all");
    setCustomerFilter("all");
  };

  const handleExportPdf = () => {
    exportReportPdf(buildExportInput());
  };

  const handleExportExcel = () => {
    exportReportExcel(buildExportInput());
  };

  const exportDisabled = loading || Boolean(error);

  return (
    <Layout>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Analyze work order performance, apply filters, and export reports"
        actions={
          <Box
            sx={{
              display: "flex",
              gap: 1.5,
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="outlined"
              startIcon={<PictureAsPdfIcon />}
              onClick={handleExportPdf}
              disabled={exportDisabled}
            >
              Export PDF
            </Button>

            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleExportExcel}
              disabled={exportDisabled}
            >
              Export Excel
            </Button>
          </Box>
        }
      />

      {!error && (
        <FilterToolbar
          actions={
            <>
              <Button
                variant="text"
                onClick={handleClearFilters}
                disabled={!hasActiveFilters}
              >
                Clear
              </Button>

              <Button
                variant="outlined"
                startIcon={<RefreshIcon />}
                onClick={fetchReportData}
                disabled={loading}
              >
                Refresh
              </Button>
            </>
          }
        >
          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 160 } }}
          >
            <InputLabel>Status</InputLabel>

            <Select
              value={statusFilter}
              label="Status"
              onChange={(event: SelectChangeEvent) =>
                setStatusFilter(event.target.value)
              }
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="NEW">NEW</MenuItem>
              <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
              <MenuItem value="COMPLETED">COMPLETED</MenuItem>
            </Select>
          </FormControl>

          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 140 } }}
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

          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 180 } }}
          >
            <InputLabel>Engineer</InputLabel>

            <Select
              value={String(engineerFilter)}
              label="Engineer"
              onChange={(event: SelectChangeEvent) => {
                const value = event.target.value;

                if (value === "all" || value === "unassigned") {
                  setEngineerFilter(value);
                  return;
                }

                setEngineerFilter(Number(value));
              }}
            >
              <MenuItem value="all">All Engineers</MenuItem>
              <MenuItem value="unassigned">Unassigned</MenuItem>
              {engineers.map((engineer) => (
                <MenuItem key={engineer.id} value={engineer.id}>
                  {engineer.firstName} {engineer.lastName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl
            size="small"
            sx={{ minWidth: { xs: "100%", sm: 180 } }}
          >
            <InputLabel>Customer</InputLabel>

            <Select
              value={String(customerFilter)}
              label="Customer"
              onChange={(event: SelectChangeEvent) => {
                const value = event.target.value;

                if (value === "all") {
                  setCustomerFilter("all");
                  return;
                }

                setCustomerFilter(Number(value));
              }}
            >
              <MenuItem value="all">All Customers</MenuItem>
              {customers.map((customer) => (
                <MenuItem key={customer.id} value={customer.id}>
                  {customer.companyName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </FilterToolbar>
      )}

      {error && <ErrorState message={error} />}

      {loading ? (
        <LoadingState
          message="Loading reports..."
          minHeight={300}
        />
      ) : (
        !error &&
        (filteredServiceRequests.length === 0 ? (
          <EmptyState
            title={
              hasActiveFilters
                ? "No matching work orders"
                : "No work orders yet"
            }
            description={
              hasActiveFilters
                ? "Try adjusting your report filters."
                : "Work order data will appear here once service requests are created."
            }
            minHeight={300}
          />
        ) : (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="Work Orders"
                value={filteredServiceRequests.length}
                icon={<AssignmentIcon fontSize="medium" />}
                color={theme.palette.info.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="COMPLETED"
                value={completedCount}
                icon={<CheckCircleIcon fontSize="medium" />}
                color={theme.palette.success.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="NEW"
                value={pendingCount}
                icon={<PendingActionsIcon fontSize="medium" />}
                color={theme.palette.warning.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="Engineers"
                value={engineers.length}
                icon={<EngineeringIcon fontSize="medium" />}
                color={theme.palette.primary.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="Customers"
                value={customers.length}
                icon={<BusinessIcon fontSize="medium" />}
                color={theme.palette.secondary.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="Sites"
                value={sites.length}
                icon={<BuildIcon fontSize="medium" />}
                color={theme.palette.error.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="Overdue (API)"
                value={summary?.overdueCount ?? 0}
                icon={<PendingActionsIcon fontSize="medium" />}
                color={theme.palette.warning.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <KpiCard
                title="SLA Breached (API)"
                value={summary?.slaBreachCount ?? 0}
                icon={<AssignmentIcon fontSize="medium" />}
                color={theme.palette.error.main}
                variant="compact"
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <StatusChart data={statusChartData} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <EngineerChart data={engineerChartData} />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <MonthlyChart unavailable />
            </Grid>
          </Grid>
        ))
      )}
    </Layout>
  );
}

export default Reports;
