import { useEffect, useMemo, useState } from "react";

import Layout from "../../components/Layout/Layout";
import LineChartCard from "../../components/Dashboard/LineChartCard";
import PieChartCard from "../../components/Dashboard/PieChartCard";
import ActivityCard from "../../components/Dashboard/ActivityCard";
import {
  ErrorState,
  KpiCard,
  LoadingState,
  PageHeader,
} from "../../components/Common";
import api, { unwrapList, apiErrorMessage } from "../../services/api";

import { Grid, useTheme } from "@mui/material";

import {
  People,
  Business,
  LocationOn,
  Assignment,
  WarningAmber,
  ErrorOutlined,
  Schedule,
  CheckCircle,
  PendingActions,
} from "@mui/icons-material";

interface DashboardData {
  totalCustomers: number;
  totalServiceRequests: number;
  openRequests: number;
  closedRequests: number;
  overdueCount?: number;
  slaBreachCount?: number;
  slaAtRiskCount?: number;
}

interface WorkOrderRow {
  id: number;
  status: string;
}

const STATUS_ORDER = [
  "NEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "CLOSED",
  "CANCELLED",
];

function Dashboard() {
  const theme = useTheme();

  const [dashboardData, setDashboardData] =
    useState<DashboardData | null>(null);
  const [workOrders, setWorkOrders] = useState<WorkOrderRow[]>([]);
  const [siteCount, setSiteCount] = useState(0);
  const [engineerCount, setEngineerCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [dashboardRes, sitesRes, engineersRes, workOrdersRes] =
        await Promise.all([
          api.get("/dashboard"),
          api.get("/sites", { params: { size: 1 } }),
          api.get("/engineers", { params: { size: 1 } }),
          api.get("/work-orders", { params: { size: 200 } }),
        ]);

      setDashboardData(dashboardRes.data);
      setWorkOrders(unwrapList<WorkOrderRow>(workOrdersRes.data));

      const sitesPage = sitesRes.data;
      const engineersPage = engineersRes.data;
      setSiteCount(
        typeof sitesPage?.totalElements === "number"
          ? sitesPage.totalElements
          : unwrapList(sitesPage).length
      );
      setEngineerCount(
        typeof engineersPage?.totalElements === "number"
          ? engineersPage.totalElements
          : unwrapList(engineersPage).length
      );
    } catch (fetchError: unknown) {
      console.error("Failed to fetch dashboard data:", fetchError);
      setError(
        apiErrorMessage(
          fetchError,
          "Could not connect to the backend."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchDashboardData();
  }, []);

  const statusChartData = useMemo(() => {
    const counts = new Map<string, number>();
    STATUS_ORDER.forEach((status) => counts.set(status, 0));

    workOrders.forEach((item) => {
      const status = (item.status || "NEW").toUpperCase();
      counts.set(status, (counts.get(status) || 0) + 1);
    });

    return STATUS_ORDER.map((name) => ({
      name,
      value: counts.get(name) || 0,
    })).filter((row) => row.value > 0);
  }, [workOrders]);

  return (
    <Layout>
      <PageHeader
        title="KEYSTONE Dashboard"
        subtitle="Overview of your field service operations"
      />

      {error && <ErrorState message={error} />}

      {loading ? (
        <LoadingState message="Loading dashboard..." minHeight={280} />
      ) : dashboardData ? (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="Engineers"
              value={engineerCount}
              color={theme.palette.primary.main}
              icon={<People fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="Customers"
              value={dashboardData.totalCustomers}
              color={theme.palette.success.main}
              icon={<Business fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="Sites"
              value={siteCount}
              color={theme.palette.warning.main}
              icon={<LocationOn fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="Work Orders"
              value={dashboardData.totalServiceRequests}
              color={theme.palette.info.main}
              icon={<Assignment fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="Open"
              value={dashboardData.openRequests}
              color={theme.palette.info.dark}
              icon={<PendingActions fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="Closed"
              value={dashboardData.closedRequests}
              color={theme.palette.success.dark}
              icon={<CheckCircle fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="SLA Breached"
              value={dashboardData.slaBreachCount ?? 0}
              color={theme.palette.error.main}
              icon={<ErrorOutlined fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <KpiCard
              title="Overdue"
              value={dashboardData.overdueCount ?? 0}
              color={theme.palette.error.dark}
              icon={<WarningAmber fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <KpiCard
              title="SLA At Risk"
              value={dashboardData.slaAtRiskCount ?? 0}
              color={theme.palette.warning.main}
              icon={<Schedule fontSize="medium" />}
              variant="compact"
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 8 }}>
            <LineChartCard />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <PieChartCard
              title="Work Orders by Status"
              data={statusChartData}
              emptyMessage="No work orders available."
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <ActivityCard />
          </Grid>
        </Grid>
      ) : null}
    </Layout>
  );
}

export default Dashboard;
