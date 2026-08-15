import Layout from "../../components/Layout/Layout";

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const systemStats = [
  {
    title: "Servers Online",
    value: "24",
  },
  {
    title: "CPU Usage",
    value: "62%",
  },
  {
    title: "Memory Usage",
    value: "71%",
  },
  {
    title: "Active Alerts",
    value: "8",
  },
];

const resourceUsage = [
  { month: "Jan", cpu: 52 },
  { month: "Feb", cpu: 58 },
  { month: "Mar", cpu: 61 },
  { month: "Apr", cpu: 66 },
  { month: "May", cpu: 64 },
  { month: "Jun", cpu: 69 },
];

const serverDistribution = [
  {
    name: "Healthy",
    value: 18,
  },
  {
    name: "Warning",
    value: 4,
  },
  {
    name: "Critical",
    value: 2,
  },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function SystemHealth() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        System Health Monitoring
      </Typography>

      <Grid container spacing={3}>

        {systemStats.map((item) => (

          <Grid
            key={item.title}
            size={{ xs: 12, sm: 6, md: 3 }}
          >

            <Card>

              <CardContent>

                <Typography color="text.secondary">
                  {item.title}
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "bold",
                    mt: 1,
                  }}
                >
                  {item.value}
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

      <Paper
        elevation={3}
        sx={{
          p: 3,
          mt: 3,
          borderRadius: 3,
        }}
      >

        <Grid container spacing={2}>

          <Grid size={{ xs: 12, md: 4 }}>

            <TextField
              fullWidth
              label="Search Server"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Healthy">Healthy</MenuItem>
              <MenuItem value="Warning">Warning</MenuItem>
              <MenuItem value="Critical">Critical</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Environment"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Production">Production</MenuItem>
              <MenuItem value="Staging">Staging</MenuItem>
              <MenuItem value="Development">Development</MenuItem>
            </TextField>

          </Grid>

          <Grid
            size={{ xs: 12, md: 2 }}
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >

            <Button
              variant="contained"
              fullWidth
            >
              Refresh
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Server Status Monitoring
      ========================================== */}

      <Paper
        elevation={3}
        sx={{
          p: 3,
          mt: 3,
          borderRadius: 3,
        }}
      >

        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            mb: 2,
          }}
        >
          Server Status Monitoring
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Server</strong></TableCell>
                <TableCell><strong>IP Address</strong></TableCell>
                <TableCell><strong>Environment</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>CPU</strong></TableCell>
                <TableCell><strong>Memory</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>APP-SRV-01</TableCell>
                <TableCell>192.168.1.10</TableCell>
                <TableCell>Production</TableCell>

                <TableCell>

                  <Chip
                    label="Healthy"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>42%</TableCell>
                <TableCell>63%</TableCell>

                <TableCell>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      flexWrap: "wrap",
                    }}
                  >

                    <Button
                      variant="outlined"
                      size="small"
                    >
                      View
                    </Button>

                    <Button
                      variant="contained"
                      size="small"
                    >
                      Restart
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Maintenance
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Shutdown
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>APP-SRV-02</TableCell>
                <TableCell>192.168.1.11</TableCell>
                <TableCell>Production</TableCell>

                <TableCell>

                  <Chip
                    label="Warning"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>78%</TableCell>
                <TableCell>82%</TableCell>

                <TableCell>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      flexWrap: "wrap",
                    }}
                  >

                    <Button variant="outlined" size="small">
                      View
                    </Button>

                    <Button variant="contained" size="small">
                      Restart
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Maintenance
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Shutdown
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>DB-SRV-01</TableCell>
                <TableCell>192.168.1.20</TableCell>
                <TableCell>Production</TableCell>

                <TableCell>

                  <Chip
                    label="Critical"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>96%</TableCell>
                <TableCell>91%</TableCell>

                <TableCell>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      flexWrap: "wrap",
                    }}
                  >

                    <Button variant="outlined" size="small">
                      View
                    </Button>

                    <Button variant="contained" size="small">
                      Restart
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Maintenance
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Shutdown
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>WEB-SRV-01</TableCell>
                <TableCell>192.168.1.30</TableCell>
                <TableCell>Staging</TableCell>

                <TableCell>

                  <Chip
                    label="Healthy"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>38%</TableCell>
                <TableCell>57%</TableCell>

                <TableCell>

                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      flexWrap: "wrap",
                    }}
                  >

                    <Button variant="outlined" size="small">
                      View
                    </Button>

                    <Button variant="contained" size="small">
                      Restart
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Maintenance
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Shutdown
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Network Performance
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12 }}>

          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 2,
              }}
            >
              Network Performance
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Node</strong></TableCell>
                    <TableCell><strong>Latency</strong></TableCell>
                    <TableCell><strong>Bandwidth</strong></TableCell>
                    <TableCell><strong>Packet Loss</strong></TableCell>
                    <TableCell><strong>Uptime</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Gateway-01</TableCell>
                    <TableCell>12 ms</TableCell>
                    <TableCell>980 Mbps</TableCell>
                    <TableCell>0.02%</TableCell>
                    <TableCell>99.99%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Router-02</TableCell>
                    <TableCell>18 ms</TableCell>
                    <TableCell>940 Mbps</TableCell>
                    <TableCell>0.08%</TableCell>
                    <TableCell>99.95%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Switch-01</TableCell>
                    <TableCell>9 ms</TableCell>
                    <TableCell>1 Gbps</TableCell>
                    <TableCell>0.00%</TableCell>
                    <TableCell>100%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Firewall-01</TableCell>
                    <TableCell>21 ms</TableCell>
                    <TableCell>905 Mbps</TableCell>
                    <TableCell>0.05%</TableCell>
                    <TableCell>99.91%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Resource Utilization Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, lg: 8 }}>

          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 2,
              }}
            >
              Resource Utilization Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={resourceUsage}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="cpu"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Server Health Distribution
        ========================================== */}

        <Grid size={{ xs: 12, lg: 4 }}>

          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 2,
              }}
            >
              Server Health Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={serverDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {serverDistribution.map((_, index) => (

                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />

                  ))}

                </Pie>

                <Tooltip />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Active Alerts
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12 }}>

          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 2,
              }}
            >
              Active Alerts
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Alert ID</strong></TableCell>
                    <TableCell><strong>Server</strong></TableCell>
                    <TableCell><strong>Issue</strong></TableCell>
                    <TableCell><strong>Severity</strong></TableCell>
                    <TableCell><strong>Time</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>ALT-1001</TableCell>
                    <TableCell>DB-SRV-01</TableCell>
                    <TableCell>CPU Usage Above 95%</TableCell>

                    <TableCell>

                      <Chip
                        label="Critical"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 11:10 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>ALT-1002</TableCell>
                    <TableCell>APP-SRV-02</TableCell>
                    <TableCell>Memory Usage Above 80%</TableCell>

                    <TableCell>

                      <Chip
                        label="Warning"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 10:55 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>ALT-1003</TableCell>
                    <TableCell>WEB-SRV-03</TableCell>
                    <TableCell>Disk Space Low</TableCell>

                    <TableCell>

                      <Chip
                        label="Medium"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 10:30 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>ALT-1004</TableCell>
                    <TableCell>API-SRV-01</TableCell>
                    <TableCell>High Network Latency</TableCell>

                    <TableCell>

                      <Chip
                        label="Warning"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 09:45 AM</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              System Performance Dashboard
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Average CPU
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                62%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Memory Usage
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                71%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Server Uptime
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                99.98%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Active Alerts
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                8
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent System Events
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, lg: 8 }}>

          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
            }}
          >

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 2,
              }}
            >
              Recent System Events
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Event</strong></TableCell>
                    <TableCell><strong>Server</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Server Restart Completed</TableCell>
                    <TableCell>APP-SRV-01</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Database Backup Finished</TableCell>
                    <TableCell>DB-SRV-01</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>CPU Threshold Exceeded</TableCell>
                    <TableCell>APP-SRV-02</TableCell>

                    <TableCell>

                      <Chip
                        label="Warning"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>Scheduled Maintenance Completed</TableCell>
                    <TableCell>WEB-SRV-01</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              System Summary
      ========================================== */}

        <Grid size={{ xs: 12, lg: 4 }}>

          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 3,
              height: "100%",
            }}
          >

            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 3,
              }}
            >
              System Summary
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Overall Health
                  </Typography>

                  <Typography variant="h5">
                    Excellent
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Server Availability
                  </Typography>

                  <Typography variant="h5">
                    99.98%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Incident Resolution
                  </Typography>

                  <Typography variant="h5">
                    96%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Footer Actions
      ========================================== */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
          mt: 4,
          mb: 2,
          flexWrap: "wrap",
        }}
      >

        <Button variant="outlined">
          Download CSV
        </Button>

        <Button variant="outlined">
          Print Health Report
        </Button>

        <Button variant="contained">
          Export Health Report
        </Button>

      </Box>

    </Layout>
  );
}

export default SystemHealth;