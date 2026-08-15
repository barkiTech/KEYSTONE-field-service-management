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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const auditStats = [
  {
    title: "Total Logs",
    value: "18,540",
  },
  {
    title: "Active Users",
    value: "524",
  },
  {
    title: "Security Events",
    value: "143",
  },
  {
    title: "Failed Logins",
    value: "37",
  },
];

const monthlyAuditData = [
  { month: "Jan", logs: 1800 },
  { month: "Feb", logs: 2100 },
  { month: "Mar", logs: 2450 },
  { month: "Apr", logs: 2700 },
  { month: "May", logs: 3100 },
  { month: "Jun", logs: 3390 },
];

const eventDistribution = [
  {
    name: "Login",
    value: 40,
  },
  {
    name: "Work Orders",
    value: 25,
  },
  {
    name: "Inventory",
    value: 20,
  },
  {
    name: "Security",
    value: 15,
  },
];

const COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function AuditLogs() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Audit Logs
      </Typography>

      <Grid container spacing={3}>

        {auditStats.map((item) => (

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
              label="Search Audit Log"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Event Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Login">Login</MenuItem>
              <MenuItem value="Work Orders">Work Orders</MenuItem>
              <MenuItem value="Inventory">Inventory</MenuItem>
              <MenuItem value="Security">Security</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Success">Success</MenuItem>
              <MenuItem value="Warning">Warning</MenuItem>
              <MenuItem value="Failed">Failed</MenuItem>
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
              Export Logs
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Audit Log Register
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
          Audit Log Register
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Log ID</strong></TableCell>
                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Event</strong></TableCell>
                <TableCell><strong>Module</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Timestamp</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>LOG-1001</TableCell>
                <TableCell>John Smith</TableCell>
                <TableCell>Login</TableCell>
                <TableCell>Authentication</TableCell>

                <TableCell>

                  <Chip
                    label="Success"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>24 Jul 2026 09:15 AM</TableCell>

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
                      Download
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Archive
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>LOG-1002</TableCell>
                <TableCell>Emma Wilson</TableCell>
                <TableCell>Update</TableCell>
                <TableCell>Inventory</TableCell>

                <TableCell>

                  <Chip
                    label="Success"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>24 Jul 2026 10:05 AM</TableCell>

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
                      Download
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Archive
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>LOG-1003</TableCell>
                <TableCell>Michael Brown</TableCell>
                <TableCell>Failed Login</TableCell>
                <TableCell>Authentication</TableCell>

                <TableCell>

                  <Chip
                    label="Failed"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>24 Jul 2026 10:40 AM</TableCell>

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
                      Download
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Archive
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>LOG-1004</TableCell>
                <TableCell>Sophia Davis</TableCell>
                <TableCell>Delete Record</TableCell>
                <TableCell>Work Orders</TableCell>

                <TableCell>

                  <Chip
                    label="Warning"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>24 Jul 2026 11:25 AM</TableCell>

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
                      Download
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Archive
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              User Activity Summary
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
              User Activity Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Logins</strong></TableCell>
                    <TableCell><strong>Updates</strong></TableCell>
                    <TableCell><strong>Deletes</strong></TableCell>
                    <TableCell><strong>Last Activity</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>John Smith</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>12</TableCell>
                    <TableCell>0</TableCell>
                    <TableCell>24 Jul 2026 09:15 AM</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Emma Wilson</TableCell>
                    <TableCell>24</TableCell>
                    <TableCell>31</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>24 Jul 2026 10:05 AM</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Michael Brown</TableCell>
                    <TableCell>16</TableCell>
                    <TableCell>8</TableCell>
                    <TableCell>0</TableCell>
                    <TableCell>24 Jul 2026 10:40 AM</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Sophia Davis</TableCell>
                    <TableCell>19</TableCell>
                    <TableCell>15</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>24 Jul 2026 11:25 AM</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Monthly Audit Analytics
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
              Monthly Audit Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyAuditData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="logs"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
                Event Distribution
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
              Event Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={eventDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {eventDistribution.map((_, index) => (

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
              Security Event Monitoring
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
              Security Event Monitoring
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Event ID</strong></TableCell>
                    <TableCell><strong>Event</strong></TableCell>
                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Severity</strong></TableCell>
                    <TableCell><strong>Time</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>SEC-1001</TableCell>
                    <TableCell>Multiple Failed Login Attempts</TableCell>
                    <TableCell>Michael Brown</TableCell>

                    <TableCell>

                      <Chip
                        label="High"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 10:40 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>SEC-1002</TableCell>
                    <TableCell>Password Changed</TableCell>
                    <TableCell>John Smith</TableCell>

                    <TableCell>

                      <Chip
                        label="Medium"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 09:20 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>SEC-1003</TableCell>
                    <TableCell>Unauthorized Access Blocked</TableCell>
                    <TableCell>Unknown</TableCell>

                    <TableCell>

                      <Chip
                        label="Critical"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 08:45 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>SEC-1004</TableCell>
                    <TableCell>Permission Updated</TableCell>
                    <TableCell>Emma Wilson</TableCell>

                    <TableCell>

                      <Chip
                        label="Low"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>23 Jul 2026 04:30 PM</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Audit Performance Dashboard
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Daily Logs
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                864
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Successful Events
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                98%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Security Alerts
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                18
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Archived Logs
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                4,216
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Audit Activities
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
              Recent Audit Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>User Login Successful</TableCell>
                    <TableCell>John Smith</TableCell>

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
                    <TableCell>Inventory Updated</TableCell>
                    <TableCell>Emma Wilson</TableCell>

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
                    <TableCell>Multiple Failed Login Attempts</TableCell>
                    <TableCell>Michael Brown</TableCell>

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
                    <TableCell>Work Order Deleted</TableCell>
                    <TableCell>Sophia Davis</TableCell>

                    <TableCell>

                      <Chip
                        label="Reviewed"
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
              Audit Summary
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
              Audit Summary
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
                    System Health
                  </Typography>

                  <Typography variant="h5">
                    Stable
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Security Score
                  </Typography>

                  <Typography variant="h5">
                    98%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Compliance Rate
                  </Typography>

                  <Typography variant="h5">
                    99%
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
          Print Audit Report
        </Button>

        <Button variant="contained">
          Export Audit Report
        </Button>

      </Box>

    </Layout>
  );
}

export default AuditLogs;