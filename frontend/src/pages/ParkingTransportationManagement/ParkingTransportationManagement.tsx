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
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const parkingStats = [
  { title: "Total Parking Slots", value: "520" },
  { title: "Occupied Slots", value: "398" },
  { title: "Available Slots", value: "122" },
  { title: "Active Vehicles", value: "431" },
];

const parkingAnalytics = [
  { month: "Jan", vehicles: 310 },
  { month: "Feb", vehicles: 325 },
  { month: "Mar", vehicles: 340 },
  { month: "Apr", vehicles: 360 },
  { month: "May", vehicles: 390 },
  { month: "Jun", vehicles: 431 },
];

function ParkingTransportationManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Parking & Transportation Management
      </Typography>

      <Grid container spacing={3}>

        {parkingStats.map((item) => (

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
              label="Search Vehicle"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Parking Zone"
              defaultValue="All"
            >
              <MenuItem value="All">All Zones</MenuItem>
              <MenuItem value="A">Zone A</MenuItem>
              <MenuItem value="B">Zone B</MenuItem>
              <MenuItem value="C">Zone C</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Vehicle Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Car">Car</MenuItem>
              <MenuItem value="Bike">Bike</MenuItem>
              <MenuItem value="Bus">Bus</MenuItem>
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
              Add Vehicle
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Parking Slot Management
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
          Parking Slot Management
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Slot ID</strong></TableCell>
                <TableCell><strong>Zone</strong></TableCell>
                <TableCell><strong>Vehicle Number</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>P-101</TableCell>
                <TableCell>A</TableCell>
                <TableCell>KA-22-AB-1234</TableCell>
                <TableCell>Car</TableCell>

                <TableCell>

                  <Chip
                    label="Occupied"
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
                      Allocate
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Release
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>P-205</TableCell>
                <TableCell>B</TableCell>
                <TableCell>KA-22-CD-5678</TableCell>
                <TableCell>Bike</TableCell>

                <TableCell>

                  <Chip
                    label="Occupied"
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
                      Allocate
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Release
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>P-310</TableCell>
                <TableCell>C</TableCell>
                <TableCell>Available</TableCell>
                <TableCell>-</TableCell>

                <TableCell>

                  <Chip
                    label="Available"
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

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Allocate
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Transportation Schedule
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
              Transportation Schedule
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Route</strong></TableCell>
                    <TableCell><strong>Vehicle</strong></TableCell>
                    <TableCell><strong>Driver</strong></TableCell>
                    <TableCell><strong>Departure</strong></TableCell>
                    <TableCell><strong>Arrival</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Campus → City</TableCell>
                    <TableCell>Bus 01</TableCell>
                    <TableCell>Ramesh</TableCell>
                    <TableCell>08:00 AM</TableCell>
                    <TableCell>08:45 AM</TableCell>

                    <TableCell>

                      <Chip
                        label="On Time"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Campus → Station</TableCell>
                    <TableCell>Bus 02</TableCell>
                    <TableCell>Suresh</TableCell>
                    <TableCell>09:30 AM</TableCell>
                    <TableCell>10:10 AM</TableCell>

                    <TableCell>

                      <Chip
                        label="Delayed"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Campus → Airport</TableCell>
                    <TableCell>Van 03</TableCell>
                    <TableCell>Mahesh</TableCell>
                    <TableCell>11:00 AM</TableCell>
                    <TableCell>12:00 PM</TableCell>

                    <TableCell>

                      <Chip
                        label="Scheduled"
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

      </Grid>
            {/* ==========================================
              Parking Utilization Analytics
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
              Parking Utilization Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={parkingAnalytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="vehicles"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Vehicle Type Distribution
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
              Vehicle Type Distribution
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
                    Cars
                  </Typography>

                  <Typography variant="h5">
                    250
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Bikes
                  </Typography>

                  <Typography variant="h5">
                    130
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Buses
                  </Typography>

                  <Typography variant="h5">
                    28
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Vans
                  </Typography>

                  <Typography variant="h5">
                    23
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Transportation Performance Dashboard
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
              Transportation Performance Dashboard
            </Typography>

            <Grid container spacing={2}>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>

                <Card>

                  <CardContent>

                    <Typography color="text.secondary">
                      Trips Today
                    </Typography>

                    <Typography variant="h5">
                      42
                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>

                <Card>

                  <CardContent>

                    <Typography color="text.secondary">
                      On-Time Trips
                    </Typography>

                    <Typography variant="h5">
                      38
                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>

                <Card>

                  <CardContent>

                    <Typography color="text.secondary">
                      Delayed Trips
                    </Typography>

                    <Typography variant="h5">
                      4
                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>

                <Card>

                  <CardContent>

                    <Typography color="text.secondary">
                      Fleet Utilization
                    </Typography>

                    <Typography variant="h5">
                      91%
                    </Typography>

                  </CardContent>

                </Card>

              </Grid>

            </Grid>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Daily Parking Summary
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
          Daily Parking Summary
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Zone</strong></TableCell>
                <TableCell><strong>Total Slots</strong></TableCell>
                <TableCell><strong>Occupied</strong></TableCell>
                <TableCell><strong>Available</strong></TableCell>
                <TableCell><strong>Occupancy</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>A</TableCell>
                <TableCell>180</TableCell>
                <TableCell>160</TableCell>
                <TableCell>20</TableCell>

                <TableCell>

                  <Chip
                    label="89%"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>B</TableCell>
                <TableCell>170</TableCell>
                <TableCell>140</TableCell>
                <TableCell>30</TableCell>

                <TableCell>

                  <Chip
                    label="82%"
                    color="primary"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>C</TableCell>
                <TableCell>170</TableCell>
                <TableCell>98</TableCell>
                <TableCell>72</TableCell>

                <TableCell>

                  <Chip
                    label="58%"
                    color="warning"
                    size="small"
                  />

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>
            {/* ==========================================
              Vehicle Activity Logs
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
              Vehicle Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Vehicle</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Operator</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>KA-22-AB-1234</TableCell>
                    <TableCell>Parking Allocated</TableCell>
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

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>KA-22-CD-5678</TableCell>
                    <TableCell>Vehicle Checked In</TableCell>
                    <TableCell>Security</TableCell>

                    <TableCell>
                      <Chip
                        label="COMPLETED"
                        color="primary"
                        size="small"
                      />
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>Bus-02</TableCell>
                    <TableCell>Trip Delayed</TableCell>
                    <TableCell>Transport Manager</TableCell>

                    <TableCell>
                      <Chip
                        label="Delayed"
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
              Parking Summary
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
              Parking Summary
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
                    Total Slots
                  </Typography>

                  <Typography variant="h5">
                    520
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Occupied
                  </Typography>

                  <Typography variant="h5">
                    398
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Available
                  </Typography>

                  <Typography variant="h5">
                    122
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Fleet Utilization
                  </Typography>

                  <Typography variant="h5">
                    91%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Transportation Activities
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
          Recent Transportation Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Vehicle</strong></TableCell>
                <TableCell><strong>Route</strong></TableCell>
                <TableCell><strong>Departure</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Bus-01</TableCell>
                <TableCell>Campus → City</TableCell>
                <TableCell>08:00 AM</TableCell>

                <TableCell>
                  <Chip
                    label="COMPLETED"
                    color="success"
                    size="small"
                  />
                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Bus-02</TableCell>
                <TableCell>Campus → Station</TableCell>
                <TableCell>09:30 AM</TableCell>

                <TableCell>
                  <Chip
                    label="Delayed"
                    color="warning"
                    size="small"
                  />
                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Van-03</TableCell>
                <TableCell>Campus → Airport</TableCell>
                <TableCell>11:00 AM</TableCell>

                <TableCell>
                  <Chip
                    label="Scheduled"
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
          Print Parking Report
        </Button>

        <Button variant="contained">
          Export Parking Report
        </Button>

      </Box>

    </Layout>
  );
}

export default ParkingTransportationManagement;