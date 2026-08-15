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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const aiStats = [
  { title: "Total Conversations", value: "12,450" },
  { title: "Active Users", value: "2,310" },
  { title: "Resolved Queries", value: "11,982" },
  { title: "AI Accuracy", value: "97%" },
];

const conversationTypes = [
  { name: "Support", value: 45 },
  { name: "Work Orders", value: 25 },
  { name: "Inventory", value: 15 },
  { name: "Scheduling", value: 15 },
];

const monthlyAIUsage = [
  { month: "Jan", usage: 1200 },
  { month: "Feb", usage: 1450 },
  { month: "Mar", usage: 1710 },
  { month: "Apr", usage: 1980 },
  { month: "May", usage: 2235 },
  { month: "Jun", usage: 2475 },
];

const COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function AIAssistant() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        AI Assistant
      </Typography>

      <Grid container spacing={3}>

        {aiStats.map((item) => (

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
              label="Search Conversation"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Conversation Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Support">Support</MenuItem>
              <MenuItem value="Work Orders">Work Orders</MenuItem>
              <MenuItem value="Inventory">Inventory</MenuItem>
              <MenuItem value="Scheduling">Scheduling</MenuItem>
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
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="Resolved">Resolved</MenuItem>
              <MenuItem value="Escalated">Escalated</MenuItem>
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
              New Chat
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Conversation History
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
          Conversation History
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Conversation ID</strong></TableCell>
                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Last Updated</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>AI-1001</TableCell>
                <TableCell>John Smith</TableCell>
                <TableCell>Support</TableCell>

                <TableCell>

                  <Chip
                    label="Resolved"
                    color="success"
                    size="small"
                  />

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

                    <Button variant="outlined" size="small">
                      View
                    </Button>

                    <Button variant="contained" size="small">
                      Continue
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

                <TableCell>AI-1002</TableCell>
                <TableCell>Emma Wilson</TableCell>
                <TableCell>Inventory</TableCell>

                <TableCell>

                  <Chip
                    label="Open"
                    color="warning"
                    size="small"
                  />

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
                      Continue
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

                <TableCell>AI-1003</TableCell>
                <TableCell>Michael Brown</TableCell>
                <TableCell>Work Orders</TableCell>

                <TableCell>

                  <Chip
                    label="Escalated"
                    color="error"
                    size="small"
                  />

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
                      Continue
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

                <TableCell>AI-1004</TableCell>
                <TableCell>Sophia Davis</TableCell>
                <TableCell>Scheduling</TableCell>

                <TableCell>

                  <Chip
                    label="Resolved"
                    color="success"
                    size="small"
                  />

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
                      Continue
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
              AI Suggestions
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, lg: 6 }}>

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
              AI Suggestions
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >

              <Chip
                label="Recommend technician reassignment for delayed work orders."
                color="primary"
              />

              <Chip
                label="Restock low inventory items before next maintenance cycle."
                color="secondary"
              />

              <Chip
                label="Schedule preventive maintenance for high-risk assets."
                color="success"
              />

              <Chip
                label="Escalate unresolved customer complaints older than 7 days."
                color="warning"
              />

            </Box>

          </Paper>

        </Grid>

        {/* ==========================================
                Quick Actions
        ========================================== */}

        <Grid size={{ xs: 12, lg: 6 }}>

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
              Quick Actions
            </Typography>

            <Grid container spacing={2}>

              <Grid size={{ xs: 12, sm: 6 }}>

                <Button
                  variant="contained"
                  fullWidth
                >
                  Start New Conversation
                </Button>

              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>

                <Button
                  variant="outlined"
                  fullWidth
                >
                  View Analytics
                </Button>

              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>

                <Button
                  variant="contained"
                  color="success"
                  fullWidth
                >
                  Generate Report
                </Button>

              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>

                <Button
                  variant="outlined"
                  color="error"
                  fullWidth
                >
                  Clear History
                </Button>

              </Grid>

            </Grid>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              AI Usage Analytics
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
              AI Usage Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyAIUsage}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="usage"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
                Conversation Type Distribution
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
              Conversation Type Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={conversationTypes}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {conversationTypes.map((_, index) => (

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
              AI Performance Metrics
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
              AI Performance Metrics
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Metric</strong></TableCell>
                    <TableCell><strong>Current Value</strong></TableCell>
                    <TableCell><strong>Target</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Response Accuracy</TableCell>
                    <TableCell>97%</TableCell>
                    <TableCell>95%</TableCell>

                    <TableCell>

                      <Chip
                        label="Excellent"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Average Response Time</TableCell>
                    <TableCell>1.8 sec</TableCell>
                    <TableCell>2 sec</TableCell>

                    <TableCell>

                      <Chip
                        label="Optimal"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Automation Rate</TableCell>
                    <TableCell>84%</TableCell>
                    <TableCell>80%</TableCell>

                    <TableCell>

                      <Chip
                        label="On Track"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>User Satisfaction</TableCell>
                    <TableCell>94%</TableCell>
                    <TableCell>90%</TableCell>

                    <TableCell>

                      <Chip
                        label="High"
                        color="secondary"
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
              AI Productivity Dashboard
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Queries Processed Today
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                642
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Avg. Resolution Time
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                2.1 min
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                AI Recommendations
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                1,258
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Escalation Rate
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                6%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent AI Activities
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
              Recent AI Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Generated Work Order Summary</TableCell>
                    <TableCell>John Smith</TableCell>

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
                    <TableCell>Suggested Inventory Restock</TableCell>
                    <TableCell>Emma Wilson</TableCell>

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
                    <TableCell>Escalated Customer Issue</TableCell>
                    <TableCell>Michael Brown</TableCell>

                    <TableCell>

                      <Chip
                        label="Escalated"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>Maintenance Recommendation</TableCell>
                    <TableCell>Sophia Davis</TableCell>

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
                    AI Health
                  </Typography>

                  <Typography variant="h5">
                    Excellent
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Accuracy Score
                  </Typography>

                  <Typography variant="h5">
                    97%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Automation Success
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

export default AIAssistant;