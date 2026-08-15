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
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const apiStats = [
  {
    title: "APIs Online",
    value: "42",
  },
  {
    title: "Requests Today",
    value: "126K",
  },
  {
    title: "Avg Response",
    value: "182 ms",
  },
  {
    title: "Failed Requests",
    value: "46",
  },
];

const responseTimeData = [
  { month: "Jan", response: 240 },
  { month: "Feb", response: 225 },
  { month: "Mar", response: 210 },
  { month: "Apr", response: 195 },
  { month: "May", response: 188 },
  { month: "Jun", response: 182 },
];

const apiStatusData = [
  {
    name: "Healthy",
    value: 34,
  },
  {
    name: "Warning",
    value: 6,
  },
  {
    name: "Down",
    value: 2,
  },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function APIMonitoring() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        API Monitoring
      </Typography>

      <Grid container spacing={3}>

        {apiStats.map((item) => (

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
              label="Search API"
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
              <MenuItem value="Down">Down</MenuItem>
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
              API Endpoint Status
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
          API Endpoint Status
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>API Name</strong></TableCell>
                <TableCell><strong>Endpoint</strong></TableCell>
                <TableCell><strong>Method</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Response Time</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Authentication API</TableCell>
                <TableCell>/api/auth/login</TableCell>
                <TableCell>POST</TableCell>

                <TableCell>

                  <Chip
                    label="Healthy"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>168 ms</TableCell>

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
                      Test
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

                <TableCell>Customer API</TableCell>
                <TableCell>/api/customers</TableCell>
                <TableCell>GET</TableCell>

                <TableCell>

                  <Chip
                    label="Healthy"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>181 ms</TableCell>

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
                      Test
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

                <TableCell>Inventory API</TableCell>
                <TableCell>/api/inventory</TableCell>
                <TableCell>GET</TableCell>

                <TableCell>

                  <Chip
                    label="Warning"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>312 ms</TableCell>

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
                      Test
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

                <TableCell>Reports API</TableCell>
                <TableCell>/api/reports</TableCell>
                <TableCell>POST</TableCell>

                <TableCell>

                  <Chip
                    label="Down"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>Timeout</TableCell>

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
                      Test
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

      {/* ==========================================
              Request Volume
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
              Request Volume
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>API</strong></TableCell>
                    <TableCell><strong>Requests</strong></TableCell>
                    <TableCell><strong>Success</strong></TableCell>
                    <TableCell><strong>Failures</strong></TableCell>
                    <TableCell><strong>Availability</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Authentication API</TableCell>
                    <TableCell>42,315</TableCell>
                    <TableCell>42,110</TableCell>
                    <TableCell>205</TableCell>
                    <TableCell>99.52%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Customer API</TableCell>
                    <TableCell>31,208</TableCell>
                    <TableCell>31,120</TableCell>
                    <TableCell>88</TableCell>
                    <TableCell>99.72%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Inventory API</TableCell>
                    <TableCell>27,840</TableCell>
                    <TableCell>27,612</TableCell>
                    <TableCell>228</TableCell>
                    <TableCell>99.18%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Reports API</TableCell>
                    <TableCell>24,756</TableCell>
                    <TableCell>24,003</TableCell>
                    <TableCell>753</TableCell>
                    <TableCell>96.96%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Response Time Analytics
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
              Response Time Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <LineChart data={responseTimeData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="response"
                  stroke="#1976d2"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              API Health Distribution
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
              API Health Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={apiStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {apiStatusData.map((_, index) => (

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
              Failed Requests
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
              Failed Requests
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Request ID</strong></TableCell>
                    <TableCell><strong>API</strong></TableCell>
                    <TableCell><strong>Error</strong></TableCell>
                    <TableCell><strong>Status Code</strong></TableCell>
                    <TableCell><strong>Time</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>REQ-1001</TableCell>
                    <TableCell>Reports API</TableCell>
                    <TableCell>Gateway Timeout</TableCell>

                    <TableCell>

                      <Chip
                        label="504"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 11:45 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>REQ-1002</TableCell>
                    <TableCell>Inventory API</TableCell>
                    <TableCell>Internal Server Error</TableCell>

                    <TableCell>

                      <Chip
                        label="500"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 11:20 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>REQ-1003</TableCell>
                    <TableCell>Authentication API</TableCell>
                    <TableCell>Unauthorized</TableCell>

                    <TableCell>

                      <Chip
                        label="401"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 10:52 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>REQ-1004</TableCell>
                    <TableCell>Customer API</TableCell>
                    <TableCell>Bad Request</TableCell>

                    <TableCell>

                      <Chip
                        label="400"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 10:15 AM</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              API Performance Dashboard
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Avg Response Time
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                182 ms
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                API Availability
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                99.84%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Success Rate
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                99.12%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Failed Requests
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                46
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent API Activities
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
              Recent API Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>API</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Authentication Service Restarted</TableCell>
                    <TableCell>Authentication API</TableCell>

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
                    <TableCell>New API Version Deployed</TableCell>
                    <TableCell>Customer API</TableCell>

                    <TableCell>

                      <Chip
                        label="Success"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>High Response Time Detected</TableCell>
                    <TableCell>Inventory API</TableCell>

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
                    <TableCell>Reports API Recovered</TableCell>
                    <TableCell>Reports API</TableCell>

                    <TableCell>

                      <Chip
                        label="Recovered"
                        color="success"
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
              API Summary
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
              API Summary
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
                    Overall API Health
                  </Typography>

                  <Typography variant="h5">
                    Excellent
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Availability
                  </Typography>

                  <Typography variant="h5">
                    99.84%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Average Latency
                  </Typography>

                  <Typography variant="h5">
                    182 ms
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
          Print API Report
        </Button>

        <Button variant="contained">
          Export API Report
        </Button>

      </Box>

    </Layout>
  );
}

export default APIMonitoring;