import {
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  TextField,
  MenuItem,
  Button,
  Box,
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

import Layout from "../../components/Layout/Layout";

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

const stats = [
  {
    title: "Active SLA Policies",
    value: 126,
    color: "#1976d2",
  },
  {
    title: "Within SLA",
    value: 109,
    color: "#2e7d32",
  },
  {
    title: "At Risk",
    value: 11,
    color: "#ed6c02",
  },
  {
    title: "Breached",
    value: 6,
    color: "#d32f2f",
  },
];

const priorities = [
  "All",
  "Critical",
  "High",
  "Medium",
  "Low",
];

const monthlySLAData = [
  { month: "Jan", compliance: 96 },
  { month: "Feb", compliance: 97 },
  { month: "Mar", compliance: 95 },
  { month: "Apr", compliance: 98 },
  { month: "May", compliance: 97 },
];

const slaStatusData = [
  { name: "Within SLA", value: 109 },
  { name: "At Risk", value: 11 },
  { name: "Breached", value: 6 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function AdvancedSLA() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Advanced SLA
      </Typography>

      {/* KPI Cards */}

      <Grid container spacing={3}>

        {stats.map((item) => (

          <Grid
            key={item.title}
            size={{ xs: 12, sm: 6, md: 3 }}
          >

            <Card
              sx={{
                borderLeft: `6px solid ${item.color}`,
              }}
            >

              <CardContent>

                <Typography color="text.secondary">
                  {item.title}
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    mt: 2,
                    fontWeight: "bold",
                  }}
                >
                  {item.value}
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

      {/* Search & Filters */}

      <Paper
        elevation={3}
        sx={{
          p: 3,
          mt: 4,
          borderRadius: 3,
        }}
      >

        <Grid container spacing={2}>

          <Grid size={{ xs: 12, md: 4 }}>

            <TextField
              fullWidth
              label="Search SLA"
              placeholder="SLA ID / Customer / Work Order"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Priority"
              defaultValue="All"
            >

              {priorities.map((priority) => (

                <MenuItem
                  key={priority}
                  value={priority}
                >
                  {priority}
                </MenuItem>

              ))}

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
              <MenuItem value="Within SLA">Within SLA</MenuItem>
              <MenuItem value="At Risk">At Risk</MenuItem>
              <MenuItem value="Breached">Breached</MenuItem>

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 2 }}>

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                height: "100%",
              }}
            >

              <Button variant="contained">
                Create SLA
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              SLA Register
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
          SLA Register
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>SLA ID</strong></TableCell>

                <TableCell><strong>Customer</strong></TableCell>

                <TableCell><strong>Work Order</strong></TableCell>

                <TableCell><strong>Priority</strong></TableCell>

                <TableCell><strong>Response Time</strong></TableCell>

                <TableCell><strong>SLA Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>SLA-1001</TableCell>

                <TableCell>ABC Industries</TableCell>

                <TableCell>WO-1001</TableCell>

                <TableCell>

                  <Chip
                    label="Critical"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>30 Minutes</TableCell>

                <TableCell>

                  <Chip
                    label="Within SLA"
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
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Resolve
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

                <TableCell>SLA-1002</TableCell>

                <TableCell>XYZ Manufacturing</TableCell>

                <TableCell>WO-1008</TableCell>

                <TableCell>

                  <Chip
                    label="High"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>1 Hour</TableCell>

                <TableCell>

                  <Chip
                    label="At Risk"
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
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Resolve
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

                <TableCell>SLA-1003</TableCell>

                <TableCell>PQR Logistics</TableCell>

                <TableCell>WO-1015</TableCell>

                <TableCell>

                  <Chip
                    label="Medium"
                    color="info"
                    size="small"
                  />

                </TableCell>

                <TableCell>2 Hours</TableCell>

                <TableCell>

                  <Chip
                    label="Breached"
                    color="error"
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
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Resolve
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

                <TableCell>SLA-1004</TableCell>

                <TableCell>Global Services Ltd.</TableCell>

                <TableCell>WO-1022</TableCell>

                <TableCell>

                  <Chip
                    label="Low"
                    color="primary"
                    size="small"
                  />

                </TableCell>

                <TableCell>4 Hours</TableCell>

                <TableCell>

                  <Chip
                    label="Within SLA"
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
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Resolve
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
              SLA Performance Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* SLA Performance Analytics */}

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
              Monthly SLA Performance
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlySLAData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="compliance"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* SLA Status Distribution */}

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
              SLA Status Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={slaStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {slaStatusData.map((_, index) => (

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
              SLA Compliance Dashboard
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
              SLA Compliance Dashboard
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Month</strong></TableCell>
                    <TableCell><strong>Total SLA</strong></TableCell>
                    <TableCell><strong>Within SLA</strong></TableCell>
                    <TableCell><strong>Breached</strong></TableCell>
                    <TableCell><strong>Compliance Rate</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>January</TableCell>
                    <TableCell>102</TableCell>
                    <TableCell>98</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>96.1%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>February</TableCell>
                    <TableCell>109</TableCell>
                    <TableCell>106</TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>97.2%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>March</TableCell>
                    <TableCell>114</TableCell>
                    <TableCell>108</TableCell>
                    <TableCell>6</TableCell>
                    <TableCell>94.7%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>April</TableCell>
                    <TableCell>120</TableCell>
                    <TableCell>118</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>98.3%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>May</TableCell>
                    <TableCell>126</TableCell>
                    <TableCell>122</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>96.8%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Response Time Performance Summary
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
              Response Time Performance Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Priority</strong></TableCell>
                    <TableCell><strong>Target Response</strong></TableCell>
                    <TableCell><strong>Average Response</strong></TableCell>
                    <TableCell><strong>Cases</strong></TableCell>
                    <TableCell><strong>Achievement</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Critical</TableCell>
                    <TableCell>30 Minutes</TableCell>
                    <TableCell>24 Minutes</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>96%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>High</TableCell>
                    <TableCell>1 Hour</TableCell>
                    <TableCell>48 Minutes</TableCell>
                    <TableCell>34</TableCell>
                    <TableCell>94%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Medium</TableCell>
                    <TableCell>2 Hours</TableCell>
                    <TableCell>1.7 Hours</TableCell>
                    <TableCell>46</TableCell>
                    <TableCell>92%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Low</TableCell>
                    <TableCell>4 Hours</TableCell>
                    <TableCell>3.5 Hours</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>95%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent SLA Activities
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
              Recent SLA Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>SLA ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>SLA-1001</TableCell>
                    <TableCell>Critical SLA resolved within target</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>SLA-1002</TableCell>
                    <TableCell>SLA escalated due to response delay</TableCell>
                    <TableCell>Anita Rao</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>SLA-1003</TableCell>
                    <TableCell>Breach notification sent</TableCell>
                    <TableCell>System</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>SLA-1004</TableCell>
                    <TableCell>New SLA policy assigned</TableCell>
                    <TableCell>Service Manager</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              SLA Summary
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
              SLA Summary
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
                    Overall Compliance
                  </Typography>

                  <Typography variant="h5">
                    96.8%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Average Response Time
                  </Typography>

                  <Typography variant="h5">
                    42 Minutes
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Breaches
                  </Typography>

                  <Typography variant="h5">
                    6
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
          Print SLA Report
        </Button>

        <Button variant="contained">
          Export SLA Report
        </Button>

      </Box>

    </Layout>
  );
}

export default AdvancedSLA;