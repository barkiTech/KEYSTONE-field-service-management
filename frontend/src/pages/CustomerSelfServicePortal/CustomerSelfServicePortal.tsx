import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import Layout from "../../components/Layout/Layout";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  SectionCard,
  StatusChip,
  PriorityChip,
} from "../../components/Common";
import api, { unwrapList, apiErrorMessage } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

interface Site {
  id: number;
  siteName: string;
  address: string;
  city: string;
}

interface WorkOrder {
  id: number;
  code?: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  siteId: number;
  siteName: string;
}

interface HistoryRow {
  id: number;
  fromStatus: string;
  toStatus: string;
  changedAt: string;
  note?: string;
}

function CustomerSelfServicePortal() {
  const { role } = useAuth();
  const [sites, setSites] = useState<Site[]>([]);
  const [orders, setOrders] = useState<WorkOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [siteId, setSiteId] = useState<number | "">("");
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const [sitesRes, ordersRes] = await Promise.all([
        api.get("/sites", { params: { size: 50 } }),
        api.get("/work-orders", { params: { size: 50 } }),
      ]);
      const siteList = unwrapList<Site>(sitesRes.data);
      setSites(siteList);
      setOrders(unwrapList<WorkOrder>(ordersRes.data));
      if (siteList.length && siteId === "") {
        setSiteId(siteList[0].id);
      }
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to load portal data."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createRequest = async () => {
    if (!title || !siteId) {
      setError("Title and site are required.");
      return;
    }
    try {
      setError("");
      await api.post("/work-orders", {
        title,
        description,
        priority,
        siteId,
      });
      setSuccess("Service request submitted.");
      setTitle("");
      setDescription("");
      await load();
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to create request."));
    }
  };

  const openHistory = async (id: number) => {
    setSelectedId(id);
    try {
      const { data } = await api.get(`/work-orders/${id}/history`);
      setHistory(data);
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to load history."));
    }
  };

  if (role && role !== "CUSTOMER" && role !== "ADMIN" && role !== "MANAGER") {
    return (
      <Layout>
        <PageHeader title="Customer Portal" subtitle="Customer role required" />
        <ErrorState message="This portal is for customer accounts." />
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHeader
        title="Customer Portal"
        subtitle="Your sites, service requests, and work-order history"
      />

      {error && <ErrorState message={error} />}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}

      {loading ? (
        <LoadingState message="Loading your portal..." />
      ) : (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 5 }}>
            <SectionCard title="Raise a service request">
              <TextField
                fullWidth
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                sx={{ mb: 2 }}
              />
              <TextField
                select
                fullWidth
                label="Priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                sx={{ mb: 2 }}
              >
                <MenuItem value="HIGH">HIGH</MenuItem>
                <MenuItem value="MEDIUM">MEDIUM</MenuItem>
                <MenuItem value="LOW">LOW</MenuItem>
              </TextField>
              <TextField
                select
                fullWidth
                label="Site"
                value={siteId}
                onChange={(e) => setSiteId(Number(e.target.value))}
                sx={{ mb: 2 }}
              >
                {sites.map((s) => (
                  <MenuItem key={s.id} value={s.id}>
                    {s.siteName} — {s.city}
                  </MenuItem>
                ))}
              </TextField>
              <Button variant="contained" onClick={() => void createRequest()}>
                Submit request
              </Button>
            </SectionCard>

            <Box sx={{ mt: 3 }}>
              <SectionCard title="My sites">
                {sites.length === 0 ? (
                  <EmptyState title="No sites" description="Ask your provider to link sites to your account." />
                ) : (
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>City</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {sites.map((s) => (
                        <TableRow key={s.id}>
                          <TableCell>{s.siteName}</TableCell>
                          <TableCell>{s.city}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </SectionCard>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <SectionCard title="My work orders">
              {orders.length === 0 ? (
                <EmptyState title="No work orders" description="Submit a request to get started." />
              ) : (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Code</TableCell>
                        <TableCell>Title</TableCell>
                        <TableCell>Site</TableCell>
                        <TableCell>Priority</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell />
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {orders.map((o) => (
                        <TableRow key={o.id}>
                          <TableCell>{o.code || o.id}</TableCell>
                          <TableCell>{o.title}</TableCell>
                          <TableCell>{o.siteName}</TableCell>
                          <TableCell>
                            <PriorityChip priority={o.priority} />
                          </TableCell>
                          <TableCell>
                            <StatusChip status={o.status} />
                          </TableCell>
                          <TableCell>
                            <Button size="small" onClick={() => void openHistory(o.id)}>
                              History
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </SectionCard>

            {selectedId && (
              <Box sx={{ mt: 3 }}>
                <SectionCard title={`History for WO #${selectedId}`}>
                  {history.length === 0 ? (
                    <Typography color="text.secondary">No history yet.</Typography>
                  ) : (
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>When</TableCell>
                          <TableCell>From</TableCell>
                          <TableCell>To</TableCell>
                          <TableCell>Note</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {history.map((h) => (
                          <TableRow key={h.id}>
                            <TableCell>{new Date(h.changedAt).toLocaleString()}</TableCell>
                            <TableCell>{h.fromStatus || "—"}</TableCell>
                            <TableCell>{h.toStatus}</TableCell>
                            <TableCell>{h.note || "—"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </SectionCard>
              </Box>
            )}
          </Grid>
        </Grid>
      )}
    </Layout>
  );
}

export default CustomerSelfServicePortal;
