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
    title: "Total Feedback",
    value: 1248,
    color: "#1976d2",
  },
  {
    title: "Positive",
    value: 1024,
    color: "#2e7d32",
  },
  {
    title: "Neutral",
    value: 148,
    color: "#ed6c02",
  },
  {
    title: "Negative",
    value: 76,
    color: "#d32f2f",
  },
];

const ratings = [
  "All",
  "5 Star",
  "4 Star",
  "3 Star",
  "2 Star",
  "1 Star",
];

const monthlyFeedbackData = [
  { month: "Jan", feedback: 182 },
  { month: "Feb", feedback: 196 },
  { month: "Mar", feedback: 221 },
  { month: "Apr", feedback: 258 },
  { month: "May", feedback: 391 },
];

const feedbackStatusData = [
  { name: "Positive", value: 1024 },
  { name: "Neutral", value: 148 },
  { name: "Negative", value: 76 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function CustomerFeedback() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Customer Feedback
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
              label="Search Feedback"
              placeholder="Customer / Work Order / Feedback ID"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Rating"
              defaultValue="All"
            >

              {ratings.map((rating) => (

                <MenuItem
                  key={rating}
                  value={rating}
                >
                  {rating}
                </MenuItem>

              ))}

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Feedback Type"
              defaultValue="All"
            >

              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Positive">Positive</MenuItem>
              <MenuItem value="Neutral">Neutral</MenuItem>
              <MenuItem value="Negative">Negative</MenuItem>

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
                Add Feedback
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Feedback Register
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
          Feedback Register
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Feedback ID</strong></TableCell>

                <TableCell><strong>Customer</strong></TableCell>

                <TableCell><strong>Work Order</strong></TableCell>

                <TableCell><strong>Rating</strong></TableCell>

                <TableCell><strong>Comments</strong></TableCell>

                <TableCell><strong>Submitted Date</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>FB-1001</TableCell>

                <TableCell>ABC Industries</TableCell>

                <TableCell>WO-1001</TableCell>

                <TableCell>

                  <Chip
                    label="★★★★★"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>
                  Excellent service and quick resolution.
                </TableCell>

                <TableCell>24 Jul 2026</TableCell>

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

                <TableCell>FB-1002</TableCell>

                <TableCell>XYZ Manufacturing</TableCell>

                <TableCell>WO-1008</TableCell>

                <TableCell>

                  <Chip
                    label="★★★★☆"
                    color="primary"
                    size="small"
                  />

                </TableCell>

                <TableCell>
                  Good support, but response was slightly delayed.
                </TableCell>

                <TableCell>23 Jul 2026</TableCell>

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

                <TableCell>FB-1003</TableCell>

                <TableCell>PQR Logistics</TableCell>

                <TableCell>WO-1015</TableCell>

                <TableCell>

                  <Chip
                    label="★★★☆☆"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>
                  Issue resolved, but took longer than expected.
                </TableCell>

                <TableCell>22 Jul 2026</TableCell>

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

                <TableCell>FB-1004</TableCell>

                <TableCell>Global Services Ltd.</TableCell>

                <TableCell>WO-1022</TableCell>

                <TableCell>

                  <Chip
                    label="★★☆☆☆"
                    color="error"
                    size="small"
                  />

                </TableCell>

                <TableCell>
                  Technician arrived late and issue remained unresolved.
                </TableCell>

                <TableCell>21 Jul 2026</TableCell>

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
              Monthly Feedback Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Feedback Analytics */}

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
              Monthly Feedback Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyFeedbackData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="feedback"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Customer Rating Distribution */}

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
              Customer Rating Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={feedbackStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {feedbackStatusData.map((_, index) => (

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
              Top Rated Technicians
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
              Top Rated Technicians
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Technician</strong></TableCell>
                    <TableCell><strong>Completed Jobs</strong></TableCell>
                    <TableCell><strong>Average Rating</strong></TableCell>
                    <TableCell><strong>Positive Feedback</strong></TableCell>
                    <TableCell><strong>CSAT</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>184</TableCell>
                    <TableCell>4.9 / 5</TableCell>
                    <TableCell>178</TableCell>
                    <TableCell>98%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Anita Rao</TableCell>
                    <TableCell>169</TableCell>
                    <TableCell>4.8 / 5</TableCell>
                    <TableCell>162</TableCell>
                    <TableCell>96%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Suresh Kumar</TableCell>
                    <TableCell>153</TableCell>
                    <TableCell>4.7 / 5</TableCell>
                    <TableCell>146</TableCell>
                    <TableCell>95%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Priya Nair</TableCell>
                    <TableCell>147</TableCell>
                    <TableCell>4.6 / 5</TableCell>
                    <TableCell>139</TableCell>
                    <TableCell>94%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Customer Satisfaction (CSAT) Dashboard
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
              Customer Satisfaction (CSAT) Dashboard
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Month</strong></TableCell>
                    <TableCell><strong>Total Feedback</strong></TableCell>
                    <TableCell><strong>Positive</strong></TableCell>
                    <TableCell><strong>Neutral</strong></TableCell>
                    <TableCell><strong>Negative</strong></TableCell>
                    <TableCell><strong>CSAT Score</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>January</TableCell>
                    <TableCell>182</TableCell>
                    <TableCell>152</TableCell>
                    <TableCell>20</TableCell>
                    <TableCell>10</TableCell>
                    <TableCell>92%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>February</TableCell>
                    <TableCell>196</TableCell>
                    <TableCell>168</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>10</TableCell>
                    <TableCell>94%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>March</TableCell>
                    <TableCell>221</TableCell>
                    <TableCell>188</TableCell>
                    <TableCell>21</TableCell>
                    <TableCell>12</TableCell>
                    <TableCell>94%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>April</TableCell>
                    <TableCell>258</TableCell>
                    <TableCell>216</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>14</TableCell>
                    <TableCell>93%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>May</TableCell>
                    <TableCell>391</TableCell>
                    <TableCell>300</TableCell>
                    <TableCell>61</TableCell>
                    <TableCell>30</TableCell>
                    <TableCell>91%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Feedback Activities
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
              Recent Feedback Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Feedback ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Handled By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>FB-1001</TableCell>
                    <TableCell>5-star feedback received</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>FB-1002</TableCell>
                    <TableCell>Customer issue resolved</TableCell>
                    <TableCell>Anita Rao</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>FB-1003</TableCell>
                    <TableCell>Feedback escalated to service manager</TableCell>
                    <TableCell>System</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>FB-1004</TableCell>
                    <TableCell>Negative feedback closed</TableCell>
                    <TableCell>Priya Nair</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Customer Feedback Summary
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
              Customer Feedback Summary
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
                    Average Rating
                  </Typography>

                  <Typography variant="h5">
                    4.7 / 5
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Customer Satisfaction
                  </Typography>

                  <Typography variant="h5">
                    93%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Feedback Resolution Rate
                  </Typography>

                  <Typography variant="h5">
                    96%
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
          Print Feedback Report
        </Button>

        <Button variant="contained">
          Export Feedback Report
        </Button>

      </Box>

    </Layout>
  );
}

export default CustomerFeedback;