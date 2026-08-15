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

import Layout from "../../components/Layout/Layout";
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

const stats = [
  {
    title: "Total Invoices",
    value: 248,
    color: "#1976d2",
  },
  {
    title: "Paid",
    value: 198,
    color: "#2e7d32",
  },
  {
    title: "NEW",
    value: 36,
    color: "#ed6c02",
  },
  {
    title: "Overdue",
    value: 14,
    color: "#d32f2f",
  },
];

const customers = [
  "All",
  "ABC Pvt Ltd",
  "Infosys",
  "Wipro",
  "TCS",
  "Accenture",
];

const revenueChartData = [
  { month: "Jan", revenue: 12 },
  { month: "Feb", revenue: 18 },
  { month: "Mar", revenue: 15 },
  { month: "Apr", revenue: 21 },
  { month: "May", revenue: 19 },
];

const paymentStatusData = [
  { name: "Paid", value: 198 },
  { name: "NEW", value: 36 },
  { name: "Overdue", value: 14 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function Invoices() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Invoices & Billing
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
              label="Search Invoice"
              placeholder="Search by Invoice ID or Customer"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Customer"
              defaultValue="All"
            >

              {customers.map((customer) => (

                <MenuItem
                  key={customer}
                  value={customer}
                >
                  {customer}
                </MenuItem>

              ))}

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Payment Status"
              defaultValue="All"
            >

              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Paid">Paid</MenuItem>
              <MenuItem value="NEW">NEW</MenuItem>
              <MenuItem value="Overdue">Overdue</MenuItem>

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
                Create Invoice
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Invoice List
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
          Invoice List
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Invoice No</strong></TableCell>

                <TableCell><strong>Customer</strong></TableCell>

                <TableCell><strong>Date</strong></TableCell>

                <TableCell><strong>Amount</strong></TableCell>

                <TableCell><strong>Payment Method</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>INV-1001</TableCell>

                <TableCell>ABC Pvt Ltd</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>₹1,25,000</TableCell>

                <TableCell>Bank Transfer</TableCell>

                <TableCell>

                  <Chip
                    label="Paid"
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
                      variant="outlined"
                      color="secondary"
                      size="small"
                    >
                      Print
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

                <TableCell>INV-1002</TableCell>

                <TableCell>Infosys</TableCell>

                <TableCell>20 Jul 2026</TableCell>

                <TableCell>₹2,80,000</TableCell>

                <TableCell>UPI</TableCell>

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
                      variant="outlined"
                      color="secondary"
                      size="small"
                    >
                      Print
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

                <TableCell>INV-1003</TableCell>

                <TableCell>Wipro</TableCell>

                <TableCell>18 Jul 2026</TableCell>

                <TableCell>₹4,10,000</TableCell>

                <TableCell>Credit Card</TableCell>

                <TableCell>

                  <Chip
                    label="Overdue"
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
                      variant="outlined"
                      color="secondary"
                      size="small"
                    >
                      Print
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

                <TableCell>INV-1004</TableCell>

                <TableCell>TCS</TableCell>

                <TableCell>16 Jul 2026</TableCell>

                <TableCell>₹1,95,000</TableCell>

                <TableCell>Net Banking</TableCell>

                <TableCell>

                  <Chip
                    label="Paid"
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
                      variant="outlined"
                      color="secondary"
                      size="small"
                    >
                      Print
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
              Revenue Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Revenue Chart */}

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
              Monthly Revenue
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={revenueChartData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="revenue"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Payment Status */}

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
              Payment Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={paymentStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {paymentStatusData.map((_, index) => (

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
              Overdue Payments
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
              Overdue Payments
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Invoice No</strong></TableCell>

                    <TableCell><strong>Customer</strong></TableCell>

                    <TableCell><strong>Due Date</strong></TableCell>

                    <TableCell><strong>Amount</strong></TableCell>

                    <TableCell><strong>Days Overdue</strong></TableCell>

                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>INV-1003</TableCell>

                    <TableCell>Wipro</TableCell>

                    <TableCell>15 Jul 2026</TableCell>

                    <TableCell>₹4,10,000</TableCell>

                    <TableCell>7</TableCell>

                    <TableCell>

                      <Chip
                        label="Overdue"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>INV-1011</TableCell>

                    <TableCell>Infosys</TableCell>

                    <TableCell>10 Jul 2026</TableCell>

                    <TableCell>₹2,35,000</TableCell>

                    <TableCell>12</TableCell>

                    <TableCell>

                      <Chip
                        label="Critical"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>INV-1015</TableCell>

                    <TableCell>Accenture</TableCell>

                    <TableCell>18 Jul 2026</TableCell>

                    <TableCell>₹1,60,000</TableCell>

                    <TableCell>4</TableCell>

                    <TableCell>

                      <Chip
                        label="Reminder Sent"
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
              Revenue Summary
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
              Monthly Revenue Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Month</strong></TableCell>

                    <TableCell><strong>Total Revenue</strong></TableCell>

                    <TableCell><strong>Paid</strong></TableCell>

                    <TableCell><strong>NEW</strong></TableCell>

                    <TableCell><strong>Overdue</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>January</TableCell>

                    <TableCell>₹12,00,000</TableCell>

                    <TableCell>₹10,80,000</TableCell>

                    <TableCell>₹90,000</TableCell>

                    <TableCell>₹30,000</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>February</TableCell>

                    <TableCell>₹18,00,000</TableCell>

                    <TableCell>₹16,20,000</TableCell>

                    <TableCell>₹1,20,000</TableCell>

                    <TableCell>₹60,000</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>March</TableCell>

                    <TableCell>₹15,00,000</TableCell>

                    <TableCell>₹13,50,000</TableCell>

                    <TableCell>₹1,00,000</TableCell>

                    <TableCell>₹50,000</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Invoice Activities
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
              Recent Invoice Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>

                    <TableCell><strong>Invoice</strong></TableCell>

                    <TableCell><strong>Activity</strong></TableCell>

                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>

                    <TableCell>INV-1001</TableCell>

                    <TableCell>Invoice Paid</TableCell>

                    <TableCell>Accounts Team</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>

                    <TableCell>INV-1015</TableCell>

                    <TableCell>Payment Reminder Sent</TableCell>

                    <TableCell>System</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>20 Jul 2026</TableCell>

                    <TableCell>INV-1008</TableCell>

                    <TableCell>Invoice Generated</TableCell>

                    <TableCell>Billing Admin</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* Billing Summary */}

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
              Billing Summary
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
                    Total Revenue
                  </Typography>

                  <Typography variant="h5">
                    ₹8,75,40,000
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Collected This Month
                  </Typography>

                  <Typography variant="h5">
                    ₹1,92,00,000
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Outstanding Amount
                  </Typography>

                  <Typography variant="h5">
                    ₹58,50,000
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Footer Buttons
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
          Print Invoices
        </Button>

        <Button variant="contained">
          Export Invoice Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Invoices;