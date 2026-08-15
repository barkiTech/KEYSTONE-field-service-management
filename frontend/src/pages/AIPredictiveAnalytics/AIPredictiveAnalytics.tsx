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
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

const predictionStats = [
  {
    title: "Predictions Today",
    value: "1,248",
  },
  {
    title: "Prediction Accuracy",
    value: "96.4%",
  },
  {
    title: "Maintenance Alerts",
    value: "37",
  },
  {
    title: "AI Recommendations",
    value: "215",
  },
];

const demandForecast = [
  { month: "Jan", demand: 420 },
  { month: "Feb", demand: 460 },
  { month: "Mar", demand: 510 },
  { month: "Apr", demand: 590 },
  { month: "May", demand: 645 },
  { month: "Jun", demand: 710 },
];

const predictionDistribution = [
  {
    name: "Maintenance",
    value: 42,
  },
  {
    name: "Demand",
    value: 28,
  },
  {
    name: "Inventory",
    value: 18,
  },
  {
    name: "Customer",
    value: 12,
  },
];

const COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function AIPredictiveAnalytics() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        AI Predictive Analytics
      </Typography>

      <Grid container spacing={3}>

        {predictionStats.map((item) => (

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
              label="Search Prediction"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Prediction Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Demand">Demand Forecast</MenuItem>
              <MenuItem value="Maintenance">Maintenance</MenuItem>
              <MenuItem value="Inventory">Inventory</MenuItem>
              <MenuItem value="Customer">Customer Insights</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Confidence Level"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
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
              Run AI Model
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Demand Forecasting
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
          Demand Forecasting
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Service</strong></TableCell>
                <TableCell><strong>Current Demand</strong></TableCell>
                <TableCell><strong>Predicted Demand</strong></TableCell>
                <TableCell><strong>Confidence</strong></TableCell>
                <TableCell><strong>Forecast Period</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>AC Installation</TableCell>
                <TableCell>240</TableCell>
                <TableCell>318</TableCell>

                <TableCell>

                  <Chip
                    label="96%"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>Next 30 Days</TableCell>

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
                      Analyze
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Generate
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

                <TableCell>Electrical Repair</TableCell>
                <TableCell>190</TableCell>
                <TableCell>225</TableCell>

                <TableCell>

                  <Chip
                    label="94%"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>Next 30 Days</TableCell>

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
                      Analyze
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Generate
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

                <TableCell>Plumbing Service</TableCell>
                <TableCell>145</TableCell>
                <TableCell>176</TableCell>

                <TableCell>

                  <Chip
                    label="91%"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>Next 30 Days</TableCell>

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
                      Analyze
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Generate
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

                <TableCell>Home Inspection</TableCell>
                <TableCell>112</TableCell>
                <TableCell>138</TableCell>

                <TableCell>

                  <Chip
                    label="89%"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>Next 30 Days</TableCell>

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
                      Analyze
                    </Button>

                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                    >
                      Generate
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
              Predictive Maintenance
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
              Predictive Maintenance
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Asset</strong></TableCell>
                    <TableCell><strong>Health Score</strong></TableCell>
                    <TableCell><strong>Failure Risk</strong></TableCell>
                    <TableCell><strong>Recommended Action</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>HVAC Unit A-102</TableCell>
                    <TableCell>92%</TableCell>
                    <TableCell>Low</TableCell>
                    <TableCell>Routine Inspection</TableCell>

                    <TableCell>

                      <Chip
                        label="Healthy"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Generator G-14</TableCell>
                    <TableCell>74%</TableCell>
                    <TableCell>Medium</TableCell>
                    <TableCell>Preventive Maintenance</TableCell>

                    <TableCell>

                      <Chip
                        label="Attention"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Cooling Pump P-08</TableCell>
                    <TableCell>48%</TableCell>
                    <TableCell>High</TableCell>
                    <TableCell>Immediate Service</TableCell>

                    <TableCell>

                      <Chip
                        label="Critical"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Air Compressor C-21</TableCell>
                    <TableCell>87%</TableCell>
                    <TableCell>Low</TableCell>
                    <TableCell>Continue Monitoring</TableCell>

                    <TableCell>

                      <Chip
                        label="Healthy"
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

      </Grid>
            {/* ==========================================
              AI Forecast Chart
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
              AI Forecast Chart
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <LineChart data={demandForecast}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="demand"
                  stroke="#1976d2"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Prediction Distribution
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
              Prediction Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={predictionDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {predictionDistribution.map((_, index) => (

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
              ML Recommendation Dashboard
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
              ML Recommendation Dashboard
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Recommendation</strong></TableCell>
                    <TableCell><strong>Priority</strong></TableCell>
                    <TableCell><strong>Confidence</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Suggested Action</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>
                      Increase HVAC technician allocation
                    </TableCell>

                    <TableCell>

                      <Chip
                        label="High"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>98%</TableCell>

                    <TableCell>
                      Demand Forecast
                    </TableCell>

                    <TableCell>
                      Allocate 3 additional technicians
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>
                      Replace Cooling Pump P-08
                    </TableCell>

                    <TableCell>

                      <Chip
                        label="Critical"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>97%</TableCell>

                    <TableCell>
                      Maintenance
                    </TableCell>

                    <TableCell>
                      Schedule immediate replacement
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>
                      Restock Air Filters
                    </TableCell>

                    <TableCell>

                      <Chip
                        label="Medium"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>91%</TableCell>

                    <TableCell>
                      Inventory
                    </TableCell>

                    <TableCell>
                      Create Purchase Order
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>
                      Launch Customer Retention Campaign
                    </TableCell>

                    <TableCell>

                      <Chip
                        label="Medium"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>89%</TableCell>

                    <TableCell>
                      Customer Insights
                    </TableCell>

                    <TableCell>
                      Send Personalized Offers
                    </TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              AI Performance Metrics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Model Accuracy
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                96.4%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Active AI Models
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                12
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Predictions Generated
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                1,248
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                False Positives
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                3.6%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Prediction History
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
              Prediction History
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Prediction</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Confidence</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>HVAC Demand Increase</TableCell>
                    <TableCell>Demand Forecast</TableCell>
                    <TableCell>96%</TableCell>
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
                    <TableCell>Cooling Pump Failure</TableCell>
                    <TableCell>Maintenance</TableCell>
                    <TableCell>97%</TableCell>
                    <TableCell>
                      <Chip
                        label="Action Required"
                        color="warning"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>Inventory Shortage</TableCell>
                    <TableCell>Inventory</TableCell>
                    <TableCell>91%</TableCell>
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
                    <TableCell>Customer Churn Risk</TableCell>
                    <TableCell>Customer Insights</TableCell>
                    <TableCell>89%</TableCell>
                    <TableCell>
                      <Chip
                        label="Monitoring"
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
              AI Summary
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
              AI Summary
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
                    Model Accuracy
                  </Typography>

                  <Typography variant="h5">
                    96.4%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Predictions Today
                  </Typography>

                  <Typography variant="h5">
                    1,248
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    AI Health Score
                  </Typography>

                  <Typography variant="h5">
                    Excellent
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent AI Activities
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
          Recent AI Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Model</strong></TableCell>
                <TableCell><strong>Performed By</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>
                <TableCell>Demand Forecast Generated</TableCell>
                <TableCell>Demand Prediction Model</TableCell>
                <TableCell>AI Engine</TableCell>
                <TableCell>24 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>Maintenance Risk Analysis</TableCell>
                <TableCell>Predictive Maintenance</TableCell>
                <TableCell>AI Engine</TableCell>
                <TableCell>24 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>Inventory Forecast Updated</TableCell>
                <TableCell>Inventory Predictor</TableCell>
                <TableCell>System</TableCell>
                <TableCell>23 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>Customer Insight Generated</TableCell>
                <TableCell>Customer Analytics</TableCell>
                <TableCell>AI Engine</TableCell>
                <TableCell>23 Jul 2026</TableCell>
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
          Print AI Report
        </Button>

        <Button variant="contained">
          Export AI Report
        </Button>

      </Box>

    </Layout>
  );
}

export default AIPredictiveAnalytics;