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
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const workforceStats = [
  {
    title: "Field Employees",
    value: "245",
  },
  {
    title: "Active Today",
    value: "218",
  },
  {
    title: "Open Work Orders",
    value: "96",
  },
  {
    title: "Attendance Rate",
    value: "94%",
  },
];

const workforceAnalytics = [
  {
    day: "Mon",
    completed: 52,
  },
  {
    day: "Tue",
    completed: 68,
  },
  {
    day: "Wed",
    completed: 74,
  },
  {
    day: "Thu",
    completed: 83,
  },
  {
    day: "Fri",
    completed: 91,
  },
  {
    day: "Sat",
    completed: 78,
  },
];

function MobileWorkforceManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Mobile Workforce Management
      </Typography>

      <Grid container spacing={3}>

        {workforceStats.map((item) => (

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
              label="Search Employee"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Department"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Maintenance">
                Maintenance
              </MenuItem>
              <MenuItem value="Electrical">
                Electrical
              </MenuItem>
              <MenuItem value="Cleaning">
                Cleaning
              </MenuItem>
              <MenuItem value="Security">
                Security
              </MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Availability"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Available">
                Available
              </MenuItem>
              <MenuItem value="On Duty">
                On Duty
              </MenuItem>
              <MenuItem value="Offline">
                Offline
              </MenuItem>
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
              Assign Task
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Field Employee Directory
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
          Field Employee Directory
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Employee ID</strong></TableCell>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Location</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>EMP-1001</TableCell>
                <TableCell>Rahul Sharma</TableCell>
                <TableCell>Maintenance</TableCell>
                <TableCell>Bengaluru</TableCell>

                <TableCell>

                  <Chip
                    label="On Duty"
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
                      color="info"
                      size="small"
                    >
                      Assign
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

                <TableCell>EMP-1002</TableCell>
                <TableCell>Priya Patel</TableCell>
                <TableCell>Electrical</TableCell>
                <TableCell>Mysuru</TableCell>

                <TableCell>

                  <Chip
                    label="Available"
                    color="primary"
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
                      color="info"
                      size="small"
                    >
                      Assign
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

                <TableCell>EMP-1003</TableCell>
                <TableCell>Amit Kumar</TableCell>
                <TableCell>Security</TableCell>
                <TableCell>Hubballi</TableCell>

                <TableCell>

                  <Chip
                    label="Offline"
                    color="warning"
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
                      color="info"
                      size="small"
                    >
                      Assign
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
              Work Order Management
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
              Work Order Management
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Order ID</strong></TableCell>
                    <TableCell><strong>Task</strong></TableCell>
                    <TableCell><strong>Assigned To</strong></TableCell>
                    <TableCell><strong>Priority</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                    <TableCell><strong>Actions</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>WO-2001</TableCell>
                    <TableCell>HVAC Inspection</TableCell>
                    <TableCell>Rahul Sharma</TableCell>

                    <TableCell>

                      <Chip
                        label="High"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>

                      <Chip
                        label="IN_PROGRESS"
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

                    <TableCell>WO-2002</TableCell>
                    <TableCell>Electrical Repair</TableCell>
                    <TableCell>Priya Patel</TableCell>

                    <TableCell>

                      <Chip
                        label="Medium"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>

                      <Chip
                        label="Assigned"
                        color="info"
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

                    <TableCell>WO-2003</TableCell>
                    <TableCell>Security Patrol</TableCell>
                    <TableCell>Amit Kumar</TableCell>

                    <TableCell>

                      <Chip
                        label="Low"
                        color="primary"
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

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Live Location Tracking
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
              Live Location Tracking
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Employee</strong></TableCell>
                    <TableCell><strong>Current Location</strong></TableCell>
                    <TableCell><strong>Last Updated</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>Bengaluru - Zone A</TableCell>
                    <TableCell>10:25 AM</TableCell>

                    <TableCell>

                      <Chip
                        label="Online"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Priya Patel</TableCell>
                    <TableCell>Mysuru - Zone C</TableCell>
                    <TableCell>10:18 AM</TableCell>

                    <TableCell>

                      <Chip
                        label="Travelling"
                        color="info"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Amit Kumar</TableCell>
                    <TableCell>Hubballi - Zone B</TableCell>
                    <TableCell>09:58 AM</TableCell>

                    <TableCell>

                      <Chip
                        label="Offline"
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
              Route Optimization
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
                mb: 2,
              }}
            >
              Route Optimization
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
                    Active Routes
                  </Typography>

                  <Typography variant="h4">
                    36
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Optimized Routes
                  </Typography>

                  <Typography variant="h4">
                    31
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Fuel Saved
                  </Typography>

                  <Typography variant="h4">
                    18%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Workforce Performance Analytics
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
              Workforce Performance Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <LineChart data={workforceAnalytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="day" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="#1976d2"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Attendance & Shift Tracking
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
              Attendance & Shift Tracking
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
                    Present Today
                  </Typography>

                  <Typography variant="h5">
                    218
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    On Leave
                  </Typography>

                  <Typography variant="h5">
                    12
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Night Shift
                  </Typography>

                  <Typography variant="h5">
                    46
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Attendance Rate
                  </Typography>

                  <Typography variant="h5">
                    94%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Daily Activity Logs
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
              Daily Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Time</strong></TableCell>
                    <TableCell><strong>Employee</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>09:10 AM</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>HVAC Inspection Started</TableCell>

                    <TableCell>

                      <Chip
                        label="IN_PROGRESS"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>10:05 AM</TableCell>
                    <TableCell>Priya Patel</TableCell>
                    <TableCell>Electrical Repair Completed</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>11:20 AM</TableCell>
                    <TableCell>Amit Kumar</TableCell>
                    <TableCell>Security Patrol Assigned</TableCell>

                    <TableCell>

                      <Chip
                        label="Assigned"
                        color="info"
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
              Workforce Summary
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
              Workforce Summary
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
                    Active Employees
                  </Typography>

                  <Typography variant="h5">
                    218
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Completed Tasks
                  </Typography>

                  <Typography variant="h5">
                    91
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Attendance
                  </Typography>

                  <Typography variant="h5">
                    94%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Workforce Activities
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
          Recent Workforce Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Employee</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Task Assigned</TableCell>
                <TableCell>Rahul Sharma</TableCell>
                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Assigned"
                    color="info"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Maintenance Completed</TableCell>
                <TableCell>Priya Patel</TableCell>
                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="COMPLETED"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Shift Started</TableCell>
                <TableCell>Amit Kumar</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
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
          Print Workforce Report
        </Button>

        <Button variant="contained">
          Export Workforce Report
        </Button>

      </Box>

    </Layout>
  );
}

export default MobileWorkforceManagement;