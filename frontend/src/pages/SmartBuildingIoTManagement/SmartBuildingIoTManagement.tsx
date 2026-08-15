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

const iotStats = [
  {
    title: "Connected Devices",
    value: "1,248",
  },
  {
    title: "Online Devices",
    value: "1,182",
  },
  {
    title: "Active Sensors",
    value: "865",
  },
  {
    title: "Alerts Today",
    value: "19",
  },
];

const iotAnalytics = [
  {
    time: "08:00",
    devices: 820,
  },
  {
    time: "10:00",
    devices: 910,
  },
  {
    time: "12:00",
    devices: 975,
  },
  {
    time: "14:00",
    devices: 1080,
  },
  {
    time: "16:00",
    devices: 1145,
  },
  {
    time: "18:00",
    devices: 1182,
  },
];

function SmartBuildingIoTManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Smart Building IoT Management
      </Typography>

      <Grid container spacing={3}>

        {iotStats.map((item) => (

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
              label="Search Device"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Device Type"
              defaultValue="All"
            >
              <MenuItem value="All">All Devices</MenuItem>
              <MenuItem value="Sensor">Sensor</MenuItem>
              <MenuItem value="Camera">Camera</MenuItem>
              <MenuItem value="Gateway">Gateway</MenuItem>
              <MenuItem value="Controller">Controller</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="Online"
            >
              <MenuItem value="Online">Online</MenuItem>
              <MenuItem value="Offline">Offline</MenuItem>
              <MenuItem value="Maintenance">Maintenance</MenuItem>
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
              Add Device
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              IoT Device Inventory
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
          IoT Device Inventory
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Device ID</strong></TableCell>
                <TableCell><strong>Device Name</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Location</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>DEV-001</TableCell>
                <TableCell>Temperature Sensor</TableCell>
                <TableCell>Sensor</TableCell>
                <TableCell>Floor 1</TableCell>

                <TableCell>

                  <Chip
                    label="Online"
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
                      color="warning"
                      size="small"
                    >
                      Restart
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Remove
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>DEV-002</TableCell>
                <TableCell>Smart Camera</TableCell>
                <TableCell>Camera</TableCell>
                <TableCell>Lobby</TableCell>

                <TableCell>

                  <Chip
                    label="Offline"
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
                      color="warning"
                      size="small"
                    >
                      Restart
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Remove
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>DEV-003</TableCell>
                <TableCell>Access Controller</TableCell>
                <TableCell>Controller</TableCell>
                <TableCell>Main Gate</TableCell>

                <TableCell>

                  <Chip
                    label="Maintenance"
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
                      color="warning"
                      size="small"
                    >
                      Restart
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Remove
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Device Health Monitoring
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
              Device Health Monitoring
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Device</strong></TableCell>
                    <TableCell><strong>Battery</strong></TableCell>
                    <TableCell><strong>Signal</strong></TableCell>
                    <TableCell><strong>Last Sync</strong></TableCell>
                    <TableCell><strong>Health</strong></TableCell>
                    <TableCell><strong>Actions</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Temperature Sensor</TableCell>
                    <TableCell>95%</TableCell>
                    <TableCell>Strong</TableCell>
                    <TableCell>2 mins ago</TableCell>

                    <TableCell>

                      <Chip
                        label="Healthy"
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
                          Diagnose
                        </Button>

                        <Button
                          variant="contained"
                          color="warning"
                          size="small"
                        >
                          Restart
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Disable
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Smart Camera</TableCell>
                    <TableCell>70%</TableCell>
                    <TableCell>Medium</TableCell>
                    <TableCell>15 mins ago</TableCell>

                    <TableCell>

                      <Chip
                        label="Warning"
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
                          Diagnose
                        </Button>

                        <Button
                          variant="contained"
                          color="warning"
                          size="small"
                        >
                          Restart
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Disable
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Access Controller</TableCell>
                    <TableCell>88%</TableCell>
                    <TableCell>Strong</TableCell>
                    <TableCell>5 mins ago</TableCell>

                    <TableCell>

                      <Chip
                        label="Healthy"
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
                          Diagnose
                        </Button>

                        <Button
                          variant="contained"
                          color="warning"
                          size="small"
                        >
                          Restart
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Disable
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
              IoT Device Connectivity Analytics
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
              IoT Device Connectivity Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={iotAnalytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="time" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="devices"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Sensor Performance Dashboard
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
              Sensor Performance Dashboard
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
                    Active Sensors
                  </Typography>

                  <Typography variant="h5">
                    865
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Temperature Sensors
                  </Typography>

                  <Typography variant="h5">
                    220
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Motion Sensors
                  </Typography>

                  <Typography variant="h5">
                    310
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Air Quality Sensors
                  </Typography>

                  <Typography variant="h5">
                    335
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Active Alerts & Events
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
              Active Alerts & Events
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Alert ID</strong></TableCell>
                    <TableCell><strong>Device</strong></TableCell>
                    <TableCell><strong>Event</strong></TableCell>
                    <TableCell><strong>Priority</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>ALT-101</TableCell>
                    <TableCell>Temperature Sensor</TableCell>
                    <TableCell>High Temperature</TableCell>
                    <TableCell>High</TableCell>

                    <TableCell>

                      <Chip
                        label="Open"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>ALT-102</TableCell>
                    <TableCell>Smart Camera</TableCell>
                    <TableCell>Network Lost</TableCell>
                    <TableCell>Medium</TableCell>

                    <TableCell>

                      <Chip
                        label="Investigating"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>ALT-103</TableCell>
                    <TableCell>Access Controller</TableCell>
                    <TableCell>Firmware Update</TableCell>
                    <TableCell>Low</TableCell>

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
              Network Status Overview
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1, mb: 2 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Network Uptime
              </Typography>

              <Typography variant="h5">
                99.98%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Connected Gateways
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
                Offline Devices
              </Typography>

              <Typography variant="h5">
                66
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Avg. Response Time
              </Typography>

              <Typography variant="h5">
                24 ms
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              IoT Activity Logs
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
              IoT Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Time</strong></TableCell>
                    <TableCell><strong>Device</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>User/System</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>09:10 AM</TableCell>
                    <TableCell>Temperature Sensor</TableCell>
                    <TableCell>Firmware Updated</TableCell>
                    <TableCell>System</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>10:25 AM</TableCell>
                    <TableCell>Smart Camera</TableCell>
                    <TableCell>Restart Triggered</TableCell>
                    <TableCell>Admin</TableCell>

                    <TableCell>

                      <Chip
                        label="IN_PROGRESS"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>11:45 AM</TableCell>
                    <TableCell>Access Controller</TableCell>
                    <TableCell>Health Check</TableCell>
                    <TableCell>Monitoring Service</TableCell>

                    <TableCell>

                      <Chip
                        label="Successful"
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
              Smart Building Summary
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
              Smart Building Summary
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
                    Connected Devices
                  </Typography>

                  <Typography variant="h5">
                    1,248
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Online Devices
                  </Typography>

                  <Typography variant="h5">
                    1,182
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Alerts
                  </Typography>

                  <Typography variant="h5">
                    19
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Network Uptime
                  </Typography>

                  <Typography variant="h5">
                    99.98%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Device Activities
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
          Recent Device Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Device</strong></TableCell>
                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Temperature Sensor</TableCell>
                <TableCell>Calibration Completed</TableCell>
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

                <TableCell>Smart Camera</TableCell>
                <TableCell>Network Restored</TableCell>
                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Resolved"
                    color="primary"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Access Controller</TableCell>
                <TableCell>Firmware Upgrade</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="COMPLETED"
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
          Print IoT Report
        </Button>

        <Button variant="contained">
          Export IoT Report
        </Button>

      </Box>

    </Layout>
  );
}

export default SmartBuildingIoTManagement;