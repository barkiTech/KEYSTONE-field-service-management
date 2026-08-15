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
  AreaChart,
  Area,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const reportStats = [
  { title: "Generated Reports", value: "1,248" },
  { title: "Scheduled Reports", value: "96" },
  { title: "Custom Dashboards", value: "42" },
  { title: "Analytics Accuracy", value: "98%" },
];

const analyticsData = [
  { month: "Jan", reports: 180 },
  { month: "Feb", reports: 210 },
  { month: "Mar", reports: 245 },
  { month: "Apr", reports: 290 },
  { month: "May", reports: 340 },
  { month: "Jun", reports: 390 },
];

function ReportsAnalyticsDashboard() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Reports & Analytics Dashboard
      </Typography>

      <Grid container spacing={3}>

        {reportStats.map((item) => (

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
              label="Search Report"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Report Type"
              defaultValue="All"
            >
              <MenuItem value="All">All Reports</MenuItem>
              <MenuItem value="Operational">Operational</MenuItem>
              <MenuItem value="Financial">Financial</MenuItem>
              <MenuItem value="Maintenance">Maintenance</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Period"
              defaultValue="Monthly"
            >
              <MenuItem value="Daily">Daily</MenuItem>
              <MenuItem value="Weekly">Weekly</MenuItem>
              <MenuItem value="Monthly">Monthly</MenuItem>
              <MenuItem value="Yearly">Yearly</MenuItem>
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
              Generate
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Generated Reports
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
          Generated Reports
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Report ID</strong></TableCell>
                <TableCell><strong>Report Name</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Generated On</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>RPT-001</TableCell>
                <TableCell>Monthly Maintenance</TableCell>
                <TableCell>Maintenance</TableCell>
                <TableCell>24 Jul 2026</TableCell>

                <TableCell>
                  <Chip
                    label="COMPLETED"
                    color="success"
                    size="small"
                  />
                </TableCell>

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
                      color="primary"
                      size="small"
                    >
                      Share
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>RPT-002</TableCell>
                <TableCell>Energy Consumption</TableCell>
                <TableCell>Utilities</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="COMPLETED"
                    color="success"
                    size="small"
                  />

                </TableCell>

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
                      color="primary"
                      size="small"
                    >
                      Share
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>RPT-003</TableCell>
                <TableCell>Vendor Performance</TableCell>
                <TableCell>Procurement</TableCell>
                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Processing"
                    color="warning"
                    size="small"
                  />

                </TableCell>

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
                      color="primary"
                      size="small"
                    >
                      Share
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Scheduled Reports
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
              Scheduled Reports
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Report</strong></TableCell>
                    <TableCell><strong>Frequency</strong></TableCell>
                    <TableCell><strong>Next Run</strong></TableCell>
                    <TableCell><strong>Recipient</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Maintenance Summary</TableCell>
                    <TableCell>Weekly</TableCell>
                    <TableCell>27 Jul 2026</TableCell>
                    <TableCell>Facility Manager</TableCell>

                    <TableCell>

                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Financial Dashboard</TableCell>
                    <TableCell>Monthly</TableCell>
                    <TableCell>01 Aug 2026</TableCell>
                    <TableCell>Finance Team</TableCell>

                    <TableCell>

                      <Chip
                        label="Scheduled"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Energy Report</TableCell>
                    <TableCell>Daily</TableCell>
                    <TableCell>25 Jul 2026</TableCell>
                    <TableCell>Operations</TableCell>

                    <TableCell>

                      <Chip
                        label="Running"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Dashboard Widgets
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
          Dashboard Widgets
        </Typography>

        <Grid container spacing={2}>

          <Grid size={{ xs: 12, md: 4 }}>

            <Card>

              <CardContent>

                <Typography variant="subtitle1">
                  Active Reports
                </Typography>

                <Typography variant="h4">
                  96
                </Typography>

              </CardContent>

            </Card>

          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>

            <Card>

              <CardContent>

                <Typography variant="subtitle1">
                  Reports Generated Today
                </Typography>

                <Typography variant="h4">
                  28
                </Typography>

              </CardContent>

            </Card>

          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>

            <Card>

              <CardContent>

                <Typography variant="subtitle1">
                  Shared Reports
                </Typography>

                <Typography variant="h4">
                  314
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Analytics Dashboard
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
              Analytics Dashboard
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={analyticsData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="reports"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Report Summary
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
              Report Summary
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
                    Total Reports
                  </Typography>

                  <Typography variant="h5">
                    1,248
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Scheduled Reports
                  </Typography>

                  <Typography variant="h5">
                    96
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Reports Shared
                  </Typography>

                  <Typography variant="h5">
                    314
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Success Rate
                  </Typography>

                  <Typography variant="h5">
                    98%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Report Trends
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
          Report Trends
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Month</strong></TableCell>
                <TableCell><strong>Reports Generated</strong></TableCell>
                <TableCell><strong>Downloads</strong></TableCell>
                <TableCell><strong>Shares</strong></TableCell>
                <TableCell><strong>Trend</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>January</TableCell>
                <TableCell>180</TableCell>
                <TableCell>620</TableCell>
                <TableCell>98</TableCell>

                <TableCell>

                  <Chip
                    label="Growing"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>February</TableCell>
                <TableCell>210</TableCell>
                <TableCell>710</TableCell>
                <TableCell>112</TableCell>

                <TableCell>

                  <Chip
                    label="Growing"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>March</TableCell>
                <TableCell>245</TableCell>
                <TableCell>805</TableCell>
                <TableCell>128</TableCell>

                <TableCell>

                  <Chip
                    label="Stable"
                    color="primary"
                    size="small"
                  />

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Performance Metrics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1, mb: 2 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Avg. Generation Time
              </Typography>

              <Typography variant="h5">
                2.4 min
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Downloads
              </Typography>

              <Typography variant="h5">
                5,210
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Shared Reports
              </Typography>

              <Typography variant="h5">
                314
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Accuracy
              </Typography>

              <Typography variant="h5">
                98%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Report Activity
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
              Recent Report Activity
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Report</strong></TableCell>
                    <TableCell><strong>Action</strong></TableCell>
                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Monthly Maintenance</TableCell>
                    <TableCell>Generated</TableCell>
                    <TableCell>Admin</TableCell>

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
                    <TableCell>Energy Report</TableCell>
                    <TableCell>Downloaded</TableCell>
                    <TableCell>Operations</TableCell>

                    <TableCell>

                      <Chip
                        label="Success"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>Financial Dashboard</TableCell>
                    <TableCell>Shared</TableCell>
                    <TableCell>Finance</TableCell>

                    <TableCell>

                      <Chip
                        label="Sent"
                        color="warning"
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
              Dashboard Summary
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
              Dashboard Summary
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
                    Reports Generated
                  </Typography>

                  <Typography variant="h5">
                    1,248
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Scheduled Reports
                  </Typography>

                  <Typography variant="h5">
                    96
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Reports Shared
                  </Typography>

                  <Typography variant="h5">
                    314
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Analytics Accuracy
                  </Typography>

                  <Typography variant="h5">
                    98%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Report History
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
          Report History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Report ID</strong></TableCell>
                <TableCell><strong>Report Name</strong></TableCell>
                <TableCell><strong>Created By</strong></TableCell>
                <TableCell><strong>Created On</strong></TableCell>
                <TableCell><strong>Version</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>RPT-001</TableCell>
                <TableCell>Monthly Maintenance</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell>24 Jul 2026</TableCell>
                <TableCell>v2.1</TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>RPT-002</TableCell>
                <TableCell>Energy Report</TableCell>
                <TableCell>Operations</TableCell>
                <TableCell>23 Jul 2026</TableCell>
                <TableCell>v1.8</TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>RPT-003</TableCell>
                <TableCell>Vendor Performance</TableCell>
                <TableCell>Procurement</TableCell>
                <TableCell>22 Jul 2026</TableCell>
                <TableCell>v3.0</TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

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
          Print Dashboard
        </Button>

        <Button variant="contained">
          Export Analytics Report
        </Button>

      </Box>

    </Layout>
  );
}

export default ReportsAnalyticsDashboard;