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

const visitorStats = [
  { title: "Today's Visitors", value: "248" },
  { title: "Checked In", value: "192" },
  { title: "Checked Out", value: "156" },
  { title: "Pending Approval", value: "14" },
];

const visitorAnalytics = [
  { month: "Jan", visitors: 520 },
  { month: "Feb", visitors: 610 },
  { month: "Mar", visitors: 720 },
  { month: "Apr", visitors: 690 },
  { month: "May", visitors: 810 },
  { month: "Jun", visitors: 920 },
];

function VisitorManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", mb: 3 }}
      >
        Visitor Management
      </Typography>

      <Grid container spacing={3}>

        {visitorStats.map((item) => (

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
                  sx={{ fontWeight: "bold", mt: 1 }}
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
              label="Search Visitor"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Visitor Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Guest">Guest</MenuItem>
              <MenuItem value="Vendor">Vendor</MenuItem>
              <MenuItem value="Employee">Employee</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="Checked In"
            >
              <MenuItem value="Checked In">Checked In</MenuItem>
              <MenuItem value="Checked Out">Checked Out</MenuItem>
              <MenuItem value="NEW">NEW</MenuItem>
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
              Add Visitor
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Visitor Records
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
          sx={{ fontWeight: "bold", mb: 2 }}
        >
          Visitor Records
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Visitor ID</strong></TableCell>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Purpose</strong></TableCell>
                <TableCell><strong>Host</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>VIS-001</TableCell>
                <TableCell>Rahul Sharma</TableCell>
                <TableCell>Business Meeting</TableCell>
                <TableCell>Amit Kumar</TableCell>

                <TableCell>
                  <Chip
                    label="Checked In"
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
                      Check Out
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>VIS-002</TableCell>
                <TableCell>Priya Singh</TableCell>
                <TableCell>Interview</TableCell>
                <TableCell>HR Department</TableCell>

                <TableCell>
                  <Chip
                    label="NEW"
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
                      color="primary"
                      size="small"
                    >
                      Approve
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>VIS-003</TableCell>
                <TableCell>David Wilson</TableCell>
                <TableCell>Vendor Visit</TableCell>
                <TableCell>Maintenance Team</TableCell>

                <TableCell>
                  <Chip
                    label="Checked Out"
                    color="default"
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
                      variant="outlined"
                      size="small"
                    >
                      History
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Check-In / Check-Out Management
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
              Check-In / Check-Out Management
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Visitor</strong></TableCell>
                    <TableCell><strong>Check-In</strong></TableCell>
                    <TableCell><strong>Check-Out</strong></TableCell>
                    <TableCell><strong>Duration</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>09:10 AM</TableCell>
                    <TableCell>--</TableCell>
                    <TableCell>2h 15m</TableCell>

                    <TableCell>

                      <Chip
                        label="Inside"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Priya Singh</TableCell>
                    <TableCell>10:05 AM</TableCell>
                    <TableCell>11:20 AM</TableCell>
                    <TableCell>1h 15m</TableCell>

                    <TableCell>

                      <Chip
                        label="Exited"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>David Wilson</TableCell>
                    <TableCell>01:00 PM</TableCell>
                    <TableCell>--</TableCell>
                    <TableCell>45m</TableCell>

                    <TableCell>

                      <Chip
                        label="Inside"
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
              Visitor Pass Management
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
          Visitor Pass Management
        </Typography>

        <Grid container spacing={2}>

          <Grid size={{ xs: 12, md: 4 }}>

            <Card>

              <CardContent>

                <Typography variant="subtitle1">
                  Temporary Passes
                </Typography>

                <Typography variant="h4">
                  32
                </Typography>

              </CardContent>

            </Card>

          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>

            <Card>

              <CardContent>

                <Typography variant="subtitle1">
                  Active Passes
                </Typography>

                <Typography variant="h4">
                  18
                </Typography>

              </CardContent>

            </Card>

          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>

            <Card>

              <CardContent>

                <Typography variant="subtitle1">
                  Expired Passes
                </Typography>

                <Typography variant="h4">
                  14
                </Typography>

              </CardContent>

            </Card>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Visitor Analytics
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
              Visitor Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={visitorAnalytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="visitors"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Visitor Summary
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
              Visitor Summary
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
                    Total Visitors
                  </Typography>

                  <Typography variant="h5">
                    4,320
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Checked In
                  </Typography>

                  <Typography variant="h5">
                    192
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending Approval
                  </Typography>

                  <Typography variant="h5">
                    14
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Average Visit Time
                  </Typography>

                  <Typography variant="h5">
                    1h 45m
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Department-wise Visits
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
          Department-wise Visits
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Visitors</strong></TableCell>
                <TableCell><strong>Hosts</strong></TableCell>
                <TableCell><strong>Avg. Duration</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Human Resources</TableCell>
                <TableCell>84</TableCell>
                <TableCell>12</TableCell>
                <TableCell>1h 20m</TableCell>

                <TableCell>

                  <Chip
                    label="Normal"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Administration</TableCell>
                <TableCell>102</TableCell>
                <TableCell>18</TableCell>
                <TableCell>2h 05m</TableCell>

                <TableCell>

                  <Chip
                    label="Busy"
                    color="warning"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Maintenance</TableCell>
                <TableCell>39</TableCell>
                <TableCell>8</TableCell>
                <TableCell>55m</TableCell>

                <TableCell>

                  <Chip
                    label="Normal"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Monthly Visitor Trends
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1, mb: 2 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Monthly Visitors
              </Typography>

              <Typography variant="h5">
                920
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Peak Day
              </Typography>

              <Typography variant="h5">
                Friday
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Avg. Daily Visitors
              </Typography>

              <Typography variant="h5">
                31
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Approval Rate
              </Typography>

              <Typography variant="h5">
                98%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Visitor Activity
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
              Recent Visitor Activity
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Visitor</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Host</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>Checked In</TableCell>
                    <TableCell>Amit Kumar</TableCell>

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
                    <TableCell>Priya Singh</TableCell>
                    <TableCell>Approval Pending</TableCell>
                    <TableCell>HR Department</TableCell>

                    <TableCell>

                      <Chip
                        label="NEW"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>David Wilson</TableCell>
                    <TableCell>Checked Out</TableCell>
                    <TableCell>Maintenance</TableCell>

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
              Visitor Summary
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
              Visitor Summary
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
                    Total Visitors
                  </Typography>

                  <Typography variant="h5">
                    4,320
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Visitors
                  </Typography>

                  <Typography variant="h5">
                    192
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending Approvals
                  </Typography>

                  <Typography variant="h5">
                    14
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Visitor Passes Issued
                  </Typography>

                  <Typography variant="h5">
                    248
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Visitor Logs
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
          Visitor Logs
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Log ID</strong></TableCell>
                <TableCell><strong>Visitor</strong></TableCell>
                <TableCell><strong>Entry Time</strong></TableCell>
                <TableCell><strong>Exit Time</strong></TableCell>
                <TableCell><strong>Remarks</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>LOG-101</TableCell>
                <TableCell>Rahul Sharma</TableCell>
                <TableCell>09:10 AM</TableCell>
                <TableCell>11:30 AM</TableCell>
                <TableCell>Meeting Completed</TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>LOG-102</TableCell>
                <TableCell>Priya Singh</TableCell>
                <TableCell>10:15 AM</TableCell>
                <TableCell>--</TableCell>
                <TableCell>Awaiting Approval</TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>LOG-103</TableCell>
                <TableCell>David Wilson</TableCell>
                <TableCell>01:00 PM</TableCell>
                <TableCell>02:10 PM</TableCell>
                <TableCell>Vendor Visit</TableCell>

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
          Print Visitor Report
        </Button>

        <Button variant="contained">
          Export Visitor Report
        </Button>

      </Box>

    </Layout>
  );
}

export default VisitorManagement;