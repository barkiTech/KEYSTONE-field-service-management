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

const workflowStats = [
  {
    title: "Active Workflows",
    value: "42",
  },
  {
    title: "Automation Rules",
    value: "118",
  },
  {
    title: "Executions Today",
    value: "2,346",
  },
  {
    title: "Success Rate",
    value: "99.2%",
  },
];

const workflowExecutions = [
  { month: "Jan", executions: 1200 },
  { month: "Feb", executions: 1480 },
  { month: "Mar", executions: 1750 },
  { month: "Apr", executions: 1980 },
  { month: "May", executions: 2260 },
  { month: "Jun", executions: 2346 },
];

const workflowDistribution = [
  {
    name: "Service",
    value: 35,
  },
  {
    name: "Inventory",
    value: 25,
  },
  {
    name: "Billing",
    value: 20,
  },
  {
    name: "Notifications",
    value: 20,
  },
];

const COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function WorkflowAutomation() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Workflow Automation
      </Typography>

      <Grid container spacing={3}>

        {workflowStats.map((item) => (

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
              label="Search Workflow"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Workflow Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Service">Service</MenuItem>
              <MenuItem value="Inventory">Inventory</MenuItem>
              <MenuItem value="Billing">Billing</MenuItem>
              <MenuItem value="Notifications">Notifications</MenuItem>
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
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Paused">Paused</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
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
              Create Workflow
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Automation Rules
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
          Automation Rules
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Rule Name</strong></TableCell>
                <TableCell><strong>Trigger</strong></TableCell>
                <TableCell><strong>Action</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Last Run</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Auto Assign Technician</TableCell>
                <TableCell>Work Order Created</TableCell>
                <TableCell>Assign Nearest Technician</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>24 Jul 2026 10:15 AM</TableCell>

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
                      Run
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

                <TableCell>Invoice Reminder</TableCell>
                <TableCell>Invoice Due</TableCell>
                <TableCell>Send Email Reminder</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>24 Jul 2026 09:45 AM</TableCell>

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
                      Run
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

                <TableCell>Low Stock Alert</TableCell>
                <TableCell>Inventory Below Threshold</TableCell>
                <TableCell>Create Purchase Request</TableCell>

                <TableCell>

                  <Chip
                    label="Paused"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>23 Jul 2026 06:20 PM</TableCell>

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
                      Run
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

                <TableCell>Customer Feedback Request</TableCell>
                <TableCell>Job Completed</TableCell>
                <TableCell>Send Feedback Form</TableCell>

                <TableCell>

                  <Chip
                    label="Draft"
                    color="default"
                    size="small"
                  />

                </TableCell>

                <TableCell>22 Jul 2026 04:10 PM</TableCell>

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
                      Run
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
              Workflow Templates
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
              Workflow Templates
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Template</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Steps</strong></TableCell>
                    <TableCell><strong>Usage</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Service Dispatch Flow</TableCell>
                    <TableCell>Service</TableCell>
                    <TableCell>8</TableCell>
                    <TableCell>128</TableCell>
                    <TableCell>
                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Inventory Replenishment</TableCell>
                    <TableCell>Inventory</TableCell>
                    <TableCell>6</TableCell>
                    <TableCell>74</TableCell>
                    <TableCell>
                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Invoice Approval</TableCell>
                    <TableCell>Finance</TableCell>
                    <TableCell>5</TableCell>
                    <TableCell>52</TableCell>
                    <TableCell>
                      <Chip
                        label="Draft"
                        color="warning"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Customer Onboarding</TableCell>
                    <TableCell>CRM</TableCell>
                    <TableCell>7</TableCell>
                    <TableCell>91</TableCell>
                    <TableCell>
                      <Chip
                        label="Active"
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
              Trigger & Action Management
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
              Trigger & Action Management
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Trigger</strong></TableCell>
                    <TableCell><strong>Action</strong></TableCell>
                    <TableCell><strong>Workflow</strong></TableCell>
                    <TableCell><strong>Execution Time</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Work Order Created</TableCell>
                    <TableCell>Assign Technician</TableCell>
                    <TableCell>Service Dispatch</TableCell>
                    <TableCell>Instant</TableCell>

                    <TableCell>

                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Invoice Generated</TableCell>
                    <TableCell>Send Email</TableCell>
                    <TableCell>Billing Notification</TableCell>
                    <TableCell>5 Minutes</TableCell>

                    <TableCell>

                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Low Inventory</TableCell>
                    <TableCell>Create Purchase Order</TableCell>
                    <TableCell>Inventory Automation</TableCell>
                    <TableCell>Instant</TableCell>

                    <TableCell>

                      <Chip
                        label="Paused"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Job Completed</TableCell>
                    <TableCell>Send Feedback Request</TableCell>
                    <TableCell>Customer Feedback</TableCell>
                    <TableCell>10 Minutes</TableCell>

                    <TableCell>

                      <Chip
                        label="Draft"
                        color="default"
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
              Workflow Execution Analytics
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
              Workflow Execution Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={workflowExecutions}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="executions"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Workflow Distribution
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
              Workflow Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={workflowDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {workflowDistribution.map((_, index) => (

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
              Automation Performance Dashboard
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Total Executions
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                28,430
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
                99.2%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Failed Runs
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                31
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Average Runtime
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                1.8s
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Workflow Execution Logs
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
              Workflow Execution Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Workflow</strong></TableCell>
                    <TableCell><strong>Trigger</strong></TableCell>
                    <TableCell><strong>Duration</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026 10:15 AM</TableCell>
                    <TableCell>Service Dispatch</TableCell>
                    <TableCell>Work Order Created</TableCell>
                    <TableCell>1.4 s</TableCell>
                    <TableCell>
                      <Chip
                        label="Success"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>24 Jul 2026 09:42 AM</TableCell>
                    <TableCell>Invoice Reminder</TableCell>
                    <TableCell>Invoice Due</TableCell>
                    <TableCell>2.0 s</TableCell>
                    <TableCell>
                      <Chip
                        label="Success"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026 05:50 PM</TableCell>
                    <TableCell>Inventory Automation</TableCell>
                    <TableCell>Low Inventory</TableCell>
                    <TableCell>0.8 s</TableCell>
                    <TableCell>
                      <Chip
                        label="Failed"
                        color="error"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026 04:25 PM</TableCell>
                    <TableCell>Customer Feedback</TableCell>
                    <TableCell>Job Completed</TableCell>
                    <TableCell>1.9 s</TableCell>
                    <TableCell>
                      <Chip
                        label="Success"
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
              Workflow Summary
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
              Workflow Summary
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
                    Active Workflows
                  </Typography>

                  <Typography variant="h5">
                    42
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Executions Today
                  </Typography>

                  <Typography variant="h5">
                    2,346
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Success Rate
                  </Typography>

                  <Typography variant="h5">
                    99.2%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Automation Activities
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
          Recent Automation Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Workflow</strong></TableCell>
                <TableCell><strong>Performed By</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>
                <TableCell>Workflow Created</TableCell>
                <TableCell>Service Dispatch</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell>24 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>Workflow Updated</TableCell>
                <TableCell>Invoice Reminder</TableCell>
                <TableCell>Manager</TableCell>
                <TableCell>24 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>Workflow Paused</TableCell>
                <TableCell>Inventory Automation</TableCell>
                <TableCell>Inventory Admin</TableCell>
                <TableCell>23 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>Workflow Executed</TableCell>
                <TableCell>Customer Feedback</TableCell>
                <TableCell>System</TableCell>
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
          Print Workflow Report
        </Button>

        <Button variant="contained">
          Export Workflow Report
        </Button>

      </Box>

    </Layout>
  );
}

export default WorkflowAutomation;