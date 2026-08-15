import { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Grid,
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
import AssignmentIcon from "@mui/icons-material/Assignment";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import BuildIcon from "@mui/icons-material/Build";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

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
import api, { unwrapList, apiErrorMessage } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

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
}

function TechnicianDashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { engineerId } = useAuth();

  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<ServiceRequest | null>(null);
  const [minutes, setMinutes] = useState("30");
  const [timeNote, setTimeNote] = useState("");
  const [partId, setPartId] = useState("");
  const [partQty, setPartQty] = useState("1");

  const photoInputRef = useRef<HTMLInputElement>(null);

  const fetchDashboardData = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      setError("");
      const woRes = await api.get("/work-orders", { params: { size: 200 } });
      setServiceRequests(unwrapList<ServiceRequest>(woRes.data));
    } catch (fetchError) {
      setError(apiErrorMessage(fetchError, "Could not connect to the backend."));
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  useEffect(() => {
    void fetchDashboardData();
  }, []);

  const myOrders = useMemo(() => {
    // Backend already scopes technician list to assigned WOs
    return serviceRequests;
  }, [serviceRequests]);

  const stats = useMemo(() => {
    const assigned = myOrders.filter((i) => i.status === "ASSIGNED").length;
    const inProgress = myOrders.filter((i) => i.status === "IN_PROGRESS").length;
    const onHold = myOrders.filter((i) => i.status === "ON_HOLD").length;
    const completed = myOrders.filter((i) =>
      ["COMPLETED", "CLOSED"].includes(i.status)
    ).length;
    return [
      { title: "Assigned to me", value: myOrders.length, color: theme.palette.primary.main, icon: <AssignmentIcon /> },
      { title: "Assigned", value: assigned, color: theme.palette.info.main, icon: <PendingActionsIcon /> },
      { title: "In Progress / Hold", value: inProgress + onHold, color: theme.palette.warning.main, icon: <BuildIcon /> },
      { title: "Completed", value: completed, color: theme.palette.success.main, icon: <CheckCircleIcon /> },
    ];
  }, [myOrders, theme.palette]);

  const handleStatusUpdate = async (serviceRequest: ServiceRequest, newStatus: string) => {
    setUpdatingId(serviceRequest.id);
    setError("");
    try {
      await api.post(`/work-orders/${serviceRequest.id}/status`, {
        status: newStatus,
        note: `Technician action: ${newStatus}`,
      });
      setSuccessMessage(`Work order ${serviceRequest.code || serviceRequest.id} → ${newStatus}`);
      await fetchDashboardData(false);
    } catch (updateError) {
      setError(apiErrorMessage(updateError, "Failed to update work order status."));
    } finally {
      setUpdatingId(null);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !selectedWorkOrder) return;
    try {
      const formData = new FormData();
      formData.append("file", file);
      await api.post(`/files/upload?workOrderId=${selectedWorkOrder.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccessMessage("Photo uploaded for work order.");
    } catch (uploadError) {
      setError(apiErrorMessage(uploadError, "Failed to upload file."));
    } finally {
      event.target.value = "";
    }
  };

  const logTime = async () => {
    if (!selectedWorkOrder) return;
    try {
      await api.post(`/work-orders/${selectedWorkOrder.id}/time`, {
        minutes: Number(minutes),
        note: timeNote,
      });
      setSuccessMessage("Time logged.");
      setTimeNote("");
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to log time."));
    }
  };

  const consumePart = async () => {
    if (!selectedWorkOrder || !partId) return;
    try {
      await api.post(`/work-orders/${selectedWorkOrder.id}/parts`, {
        partId: Number(partId),
        quantity: Number(partQty),
      });
      setSuccessMessage("Part consumed.");
      await fetchDashboardData(false);
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to consume part."));
    }
  };

  return (
    <Layout>
      <PageHeader
        title="Technician Dashboard"
        subtitle={
          engineerId
            ? "Your assigned work orders (identity from login)"
            : "Your assigned work orders"
        }
      />

      {error && <ErrorState message={error} />}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage("")}>
          {successMessage}
        </Alert>
      )}

      {loading ? (
        <LoadingState message="Loading technician work orders..." />
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {stats.map((stat) => (
              <Grid key={stat.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <KpiCard title={stat.title} value={stat.value} icon={stat.icon} color={stat.color} />
              </Grid>
            ))}
          </Grid>

          <SectionCard title="My work orders">
            <FilterToolbar>
              <Typography variant="body2" color="text.secondary">
                Actions: Start, Hold, Complete only. Assignment and close are not available.
              </Typography>
            </FilterToolbar>

            <TableContainer>
              <Table size={isMobile ? "small" : "medium"}>
                <TableHead>
                  <TableRow>
                    <TableCell>Code</TableCell>
                    <TableCell>Title</TableCell>
                    <TableCell>Site</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {myOrders.map((order) => (
                    <TableRow
                      key={order.id}
                      hover
                      selected={selectedWorkOrder?.id === order.id}
                      onClick={() => setSelectedWorkOrder(order)}
                      sx={{ cursor: "pointer" }}
                    >
                      <TableCell>{order.code || `WO-${order.id}`}</TableCell>
                      <TableCell>{order.title}</TableCell>
                      <TableCell>{order.siteName}</TableCell>
                      <TableCell>
                        <PriorityChip priority={order.priority} />
                      </TableCell>
                      <TableCell>
                        <StatusChip status={order.status} />
                      </TableCell>
                      <TableCell align="right">
                        {(order.status === "ASSIGNED" || order.status === "ON_HOLD") && (
                          <Button
                            size="small"
                            disabled={updatingId === order.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              void handleStatusUpdate(order, "IN_PROGRESS");
                            }}
                          >
                            Start
                          </Button>
                        )}
                        {order.status === "IN_PROGRESS" && (
                          <>
                            <Button
                              size="small"
                              disabled={updatingId === order.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                void handleStatusUpdate(order, "ON_HOLD");
                              }}
                            >
                              Hold
                            </Button>
                            <Button
                              size="small"
                              disabled={updatingId === order.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                void handleStatusUpdate(order, "COMPLETED");
                              }}
                            >
                              Complete
                            </Button>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </SectionCard>

          {selectedWorkOrder && (
            <Box sx={{ mt: 3 }}>
              <SectionCard title={`Selected: ${selectedWorkOrder.code || selectedWorkOrder.id}`}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Photos
                    </Typography>
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={handleFileUpload}
                    />
                    <Button
                      startIcon={<CloudUploadIcon />}
                      variant="outlined"
                      onClick={() => photoInputRef.current?.click()}
                    >
                      Upload photo
                    </Button>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Log time
                    </Typography>
                    <TextField
                      label="Minutes"
                      size="small"
                      value={minutes}
                      onChange={(e) => setMinutes(e.target.value)}
                      sx={{ mr: 1, mb: 1, width: 100 }}
                    />
                    <TextField
                      label="Note"
                      size="small"
                      value={timeNote}
                      onChange={(e) => setTimeNote(e.target.value)}
                      sx={{ mb: 1, width: "100%" }}
                    />
                    <Button variant="contained" onClick={() => void logTime()}>
                      Save time
                    </Button>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Consume part
                    </Typography>
                    <TextField
                      size="small"
                      label="Part ID"
                      value={partId}
                      onChange={(e) => setPartId(e.target.value)}
                      helperText="Inventory catalog is Manager/Admin only"
                      sx={{ mb: 1, width: "100%" }}
                    />
                    <TextField
                      label="Qty"
                      size="small"
                      value={partQty}
                      onChange={(e) => setPartQty(e.target.value)}
                      sx={{ mr: 1, mb: 1, width: 80 }}
                    />
                    <Button variant="contained" onClick={() => void consumePart()}>
                      Consume
                    </Button>
                  </Grid>
                </Grid>
              </SectionCard>
            </Box>
          )}
        </>
      )}
    </Layout>
  );
}

export default TechnicianDashboard;
