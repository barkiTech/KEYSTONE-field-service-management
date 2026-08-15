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
    title: "Total Expenses",
    value: "₹12.84 L",
    color: "#d32f2f",
  },
  {
    title: "This Month",
    value: "₹2.35 L",
    color: "#1976d2",
  },
  {
    title: "Approved",
    value: 184,
    color: "#2e7d32",
  },
  {
    title: "Pending Approval",
    value: 21,
    color: "#ed6c02",
  },
];

const categories = [
  "All",
  "Travel",
  "Fuel",
  "Maintenance",
  "Office",
  "Utilities",
  "Others",
];

const monthlyExpenseData = [
  { month: "Jan", amount: 1.8 },
  { month: "Feb", amount: 2.1 },
  { month: "Mar", amount: 2.4 },
  { month: "Apr", amount: 2.2 },
  { month: "May", amount: 2.35 },
];

const expenseStatusData = [
  { name: "Approved", value: 184 },
  { name: "NEW", value: 21 },
  { name: "Rejected", value: 7 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function Expenses() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Expenses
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
              label="Search Expense"
              placeholder="Expense ID / Employee"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Category"
              defaultValue="All"
            >

              {categories.map((category) => (

                <MenuItem
                  key={category}
                  value={category}
                >
                  {category}
                </MenuItem>

              ))}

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
              <MenuItem value="Approved">Approved</MenuItem>
              <MenuItem value="NEW">NEW</MenuItem>
              <MenuItem value="Rejected">Rejected</MenuItem>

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
                Add Expense
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Expense Register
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
          Expense Register
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Expense ID</strong></TableCell>

                <TableCell><strong>Employee</strong></TableCell>

                <TableCell><strong>Category</strong></TableCell>

                <TableCell><strong>Description</strong></TableCell>

                <TableCell><strong>Amount</strong></TableCell>

                <TableCell><strong>Expense Date</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>EXP-1001</TableCell>

                <TableCell>Rahul Sharma</TableCell>

                <TableCell>Travel</TableCell>

                <TableCell>Client Site Visit</TableCell>

                <TableCell>₹12,500</TableCell>

                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Approved"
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
                      color="success"
                      size="small"
                    >
                      Approve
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

                <TableCell>EXP-1002</TableCell>

                <TableCell>Anita Rao</TableCell>

                <TableCell>Fuel</TableCell>

                <TableCell>Technician Vehicle Fuel</TableCell>

                <TableCell>₹4,200</TableCell>

                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="NEW"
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
                      color="success"
                      size="small"
                    >
                      Approve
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

                <TableCell>EXP-1003</TableCell>

                <TableCell>Suresh Kumar</TableCell>

                <TableCell>Office</TableCell>

                <TableCell>Office Stationery</TableCell>

                <TableCell>₹8,750</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Approved"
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
                      Approve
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

                <TableCell>EXP-1004</TableCell>

                <TableCell>Priya Nair</TableCell>

                <TableCell>Maintenance</TableCell>

                <TableCell>Equipment Repair</TableCell>

                <TableCell>₹21,300</TableCell>

                <TableCell>21 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Rejected"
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
                      Approve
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
              Expense Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Expense Analytics */}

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
              Monthly Expense Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyExpenseData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="amount"
                  fill="#d32f2f"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Expense Distribution */}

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
              Expense Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={expenseStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {expenseStatusData.map((_, index) => (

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
              Category-wise Expense Summary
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
              Category-wise Expense Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Total Expenses</strong></TableCell>
                    <TableCell><strong>Total Amount</strong></TableCell>
                    <TableCell><strong>Average Cost</strong></TableCell>
                    <TableCell><strong>Percentage</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Travel</TableCell>
                    <TableCell>42</TableCell>
                    <TableCell>₹3.45 L</TableCell>
                    <TableCell>₹8,214</TableCell>
                    <TableCell>26.9%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Fuel</TableCell>
                    <TableCell>56</TableCell>
                    <TableCell>₹2.12 L</TableCell>
                    <TableCell>₹3,786</TableCell>
                    <TableCell>16.5%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Maintenance</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>₹2.95 L</TableCell>
                    <TableCell>₹10,536</TableCell>
                    <TableCell>23.0%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Office</TableCell>
                    <TableCell>34</TableCell>
                    <TableCell>₹1.76 L</TableCell>
                    <TableCell>₹5,176</TableCell>
                    <TableCell>13.7%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Utilities</TableCell>
                    <TableCell>24</TableCell>
                    <TableCell>₹1.48 L</TableCell>
                    <TableCell>₹6,167</TableCell>
                    <TableCell>11.5%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Others</TableCell>
                    <TableCell>21</TableCell>
                    <TableCell>₹1.08 L</TableCell>
                    <TableCell>₹5,143</TableCell>
                    <TableCell>8.4%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Budget vs Actual Expense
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
              Budget vs Actual Expense
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Department</strong></TableCell>
                    <TableCell><strong>Budget</strong></TableCell>
                    <TableCell><strong>Actual</strong></TableCell>
                    <TableCell><strong>Variance</strong></TableCell>
                    <TableCell><strong>Utilization</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Operations</TableCell>
                    <TableCell>₹5.00 L</TableCell>
                    <TableCell>₹4.82 L</TableCell>
                    <TableCell>-₹18,000</TableCell>
                    <TableCell>96.4%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Service</TableCell>
                    <TableCell>₹3.50 L</TableCell>
                    <TableCell>₹3.22 L</TableCell>
                    <TableCell>-₹28,000</TableCell>
                    <TableCell>92.0%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Sales</TableCell>
                    <TableCell>₹2.20 L</TableCell>
                    <TableCell>₹2.36 L</TableCell>
                    <TableCell>+₹16,000</TableCell>
                    <TableCell>107.3%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Administration</TableCell>
                    <TableCell>₹1.50 L</TableCell>
                    <TableCell>₹1.42 L</TableCell>
                    <TableCell>-₹8,000</TableCell>
                    <TableCell>94.7%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Expense Activities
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
              Recent Expense Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Expense ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>EXP-1001</TableCell>
                    <TableCell>Travel expense approved</TableCell>
                    <TableCell>Finance Manager</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>EXP-1002</TableCell>
                    <TableCell>Fuel reimbursement submitted</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>EXP-1003</TableCell>
                    <TableCell>Office purchase verified</TableCell>
                    <TableCell>Accounts Team</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>EXP-1004</TableCell>
                    <TableCell>Maintenance expense rejected</TableCell>
                    <TableCell>Finance Manager</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Expense Summary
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
              Expense Summary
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
                    Total Approved
                  </Typography>

                  <Typography variant="h5">
                    ₹11.42 L
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending Approval
                  </Typography>

                  <Typography variant="h5">
                    ₹0.94 L
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Budget Utilization
                  </Typography>

                  <Typography variant="h5">
                    96.8%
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
          Print Expense Report
        </Button>

        <Button variant="contained">
          Export Expense Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Expenses;