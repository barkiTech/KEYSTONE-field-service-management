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
    title: "Maintenance Plans",
    value: 248,
    color: "#1976d2",
  },
  {
    title: "COMPLETED",
    value: 198,
    color: "#2e7d32",
  },
  {
    title: "Upcoming",
    value: 38,
    color: "#ed6c02",
  },
  {
    title: "Overdue",
    value: 12,
    color: "#d32f2f",
  },
];

const maintenanceStatus = [
  "All",
  "Scheduled",
  "COMPLETED",
  "Overdue",
  "Cancelled",
];

const monthlyMaintenanceData = [
  { month: "Jan", maintenance: 32 },
  { month: "Feb", maintenance: 35 },
  { month: "Mar", maintenance: 41 },
  { month: "Apr", maintenance: 38 },
  { month: "May", maintenance: 46 },
];

const maintenanceStatusData = [
  { name: "COMPLETED", value: 198 },
  { name: "Upcoming", value: 38 },
  { name: "Overdue", value: 12 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function PreventiveMaintenance() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Preventive Maintenance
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
              label="Search Maintenance"
              placeholder="Maintenance ID / Asset"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="All"
            >

              {maintenanceStatus.map((status) => (

                <MenuItem
                  key={status}
                  value={status}
                >
                  {status}
                </MenuItem>

              ))}

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Priority"
              defaultValue="All"
            >

              <MenuItem value="All">All</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>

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
                New Schedule
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Preventive Maintenance Schedule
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
          Preventive Maintenance Schedule
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Maintenance ID</strong></TableCell>

                <TableCell><strong>Asset</strong></TableCell>

                <TableCell><strong>Technician</strong></TableCell>

                <TableCell><strong>Scheduled Date</strong></TableCell>

                <TableCell><strong>Priority</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>PM-1001</TableCell>

                <TableCell>Industrial Air Compressor</TableCell>

                <TableCell>Rahul Sharma</TableCell>

                <TableCell>28 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="High"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>

                  <Chip
                    label="Scheduled"
                    color="primary"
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
                      Complete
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

                <TableCell>PM-1002</TableCell>

                <TableCell>Generator Unit</TableCell>

                <TableCell>Anita Rao</TableCell>

                <TableCell>26 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Medium"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>

                  <Chip
                    label="COMPLETED"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>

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
                      Complete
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

                <TableCell>PM-1003</TableCell>

                <TableCell>HVAC System</TableCell>

                <TableCell>Suresh Kumar</TableCell>

                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Low"
                    color="info"
                    size="small"
                  />

                </TableCell>

                <TableCell>

                  <Chip
                    label="Overdue"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>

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
                      Complete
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

                <TableCell>PM-1004</TableCell>

                <TableCell>Water Pump</TableCell>

                <TableCell>Priya Nair</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="High"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>

                  <Chip
                    label="Cancelled"
                    color="default"
                    size="small"
                  />

                </TableCell>

                <TableCell>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>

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
                      Complete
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
              Maintenance Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Maintenance Analytics */}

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
              Monthly Maintenance Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyMaintenanceData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="maintenance"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Maintenance Status Distribution */}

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
              Maintenance Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={maintenanceStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {maintenanceStatusData.map((_, index) => (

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
              Asset-wise Maintenance Summary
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
              Asset-wise Maintenance Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Asset</strong></TableCell>
                    <TableCell><strong>Total Schedules</strong></TableCell>
                    <TableCell><strong>COMPLETED</strong></TableCell>
                    <TableCell><strong>NEW</strong></TableCell>
                    <TableCell><strong>Compliance</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Industrial Air Compressor</TableCell>
                    <TableCell>24</TableCell>
                    <TableCell>22</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>91.7%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Generator Unit</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>17</TableCell>
                    <TableCell>1</TableCell>
                    <TableCell>94.4%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>HVAC System</TableCell>
                    <TableCell>20</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>90.0%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Water Pump</TableCell>
                    <TableCell>15</TableCell>
                    <TableCell>13</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>86.7%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Maintenance Compliance Dashboard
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
              Maintenance Compliance Dashboard
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Month</strong></TableCell>
                    <TableCell><strong>Scheduled</strong></TableCell>
                    <TableCell><strong>COMPLETED</strong></TableCell>
                    <TableCell><strong>Overdue</strong></TableCell>
                    <TableCell><strong>Compliance Rate</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>January</TableCell>
                    <TableCell>32</TableCell>
                    <TableCell>30</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>93.8%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>February</TableCell>
                    <TableCell>35</TableCell>
                    <TableCell>33</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>94.3%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>March</TableCell>
                    <TableCell>41</TableCell>
                    <TableCell>39</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>95.1%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>April</TableCell>
                    <TableCell>38</TableCell>
                    <TableCell>36</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>94.7%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>May</TableCell>
                    <TableCell>46</TableCell>
                    <TableCell>44</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>95.7%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Maintenance Activities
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
              Recent Maintenance Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Maintenance ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>PM-1001</TableCell>
                    <TableCell>Maintenance schedule created</TableCell>
                    <TableCell>Maintenance Manager</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>PM-1002</TableCell>
                    <TableCell>Generator maintenance completed</TableCell>
                    <TableCell>Anita Rao</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>PM-1003</TableCell>
                    <TableCell>Overdue maintenance escalated</TableCell>
                    <TableCell>System</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>PM-1004</TableCell>
                    <TableCell>Maintenance schedule cancelled</TableCell>
                    <TableCell>Maintenance Supervisor</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Maintenance Summary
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
              Maintenance Summary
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
                    Completion Rate
                  </Typography>

                  <Typography variant="h5">
                    94.6%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Upcoming This Week
                  </Typography>

                  <Typography variant="h5">
                    14
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Critical Assets Covered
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
          Print Maintenance Report
        </Button>

        <Button variant="contained">
          Export Maintenance Report
        </Button>

      </Box>

    </Layout>
  );
}

export default PreventiveMaintenance;
