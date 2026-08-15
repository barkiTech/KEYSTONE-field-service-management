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
    title: "Total Payments",
    value: 486,
    color: "#1976d2",
  },
  {
    title: "Received Today",
    value: "₹2.45 L",
    color: "#2e7d32",
  },
  {
    title: "Pending Payments",
    value: 38,
    color: "#ed6c02",
  },
  {
    title: "Failed Transactions",
    value: 4,
    color: "#d32f2f",
  },
];

const paymentMethods = [
  "All",
  "UPI",
  "Credit Card",
  "Debit Card",
  "Net Banking",
  "Cash",
];

const monthlyPaymentData = [
  { month: "Jan", amount: 4.2 },
  { month: "Feb", amount: 5.1 },
  { month: "Mar", amount: 5.8 },
  { month: "Apr", amount: 6.4 },
  { month: "May", amount: 7.2 },
];

const paymentStatusData = [
  { name: "COMPLETED", value: 444 },
  { name: "NEW", value: 38 },
  { name: "Failed", value: 4 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function Payments() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Payments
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
              label="Search Payment"
              placeholder="Payment ID / Invoice No."
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Payment Method"
              defaultValue="All"
            >

              {paymentMethods.map((method) => (

                <MenuItem
                  key={method}
                  value={method}
                >
                  {method}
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
              <MenuItem value="COMPLETED">COMPLETED</MenuItem>
              <MenuItem value="NEW">NEW</MenuItem>
              <MenuItem value="Failed">Failed</MenuItem>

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
                Record Payment
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Payment Transactions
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
          Payment Transactions
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Payment ID</strong></TableCell>

                <TableCell><strong>Invoice No.</strong></TableCell>

                <TableCell><strong>Customer</strong></TableCell>

                <TableCell><strong>Amount</strong></TableCell>

                <TableCell><strong>Method</strong></TableCell>

                <TableCell><strong>Payment Date</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>PAY-1001</TableCell>

                <TableCell>INV-2051</TableCell>

                <TableCell>ABC Industries</TableCell>

                <TableCell>₹45,000</TableCell>

                <TableCell>UPI</TableCell>

                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="COMPLETED"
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
                      color="info"
                      size="small"
                    >
                      Receipt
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

                <TableCell>PAY-1002</TableCell>

                <TableCell>INV-2055</TableCell>

                <TableCell>Global Telecom</TableCell>

                <TableCell>₹72,500</TableCell>

                <TableCell>Net Banking</TableCell>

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
                      color="info"
                      size="small"
                    >
                      Receipt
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

                <TableCell>PAY-1003</TableCell>

                <TableCell>INV-2062</TableCell>

                <TableCell>Prime Solutions</TableCell>

                <TableCell>₹31,200</TableCell>

                <TableCell>Credit Card</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="COMPLETED"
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
                      color="info"
                      size="small"
                    >
                      Receipt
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

                <TableCell>PAY-1004</TableCell>

                <TableCell>INV-2074</TableCell>

                <TableCell>Tech Components Ltd</TableCell>

                <TableCell>₹18,750</TableCell>

                <TableCell>Debit Card</TableCell>

                <TableCell>21 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Failed"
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
                      color="info"
                      size="small"
                    >
                      Receipt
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
              Payment Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Payment Analytics */}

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
              Monthly Payment Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyPaymentData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="amount"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Payment Status Distribution */}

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
              Payment Method Summary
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
              Payment Method Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Payment Method</strong></TableCell>
                    <TableCell><strong>Transactions</strong></TableCell>
                    <TableCell><strong>Total Amount</strong></TableCell>
                    <TableCell><strong>Successful</strong></TableCell>
                    <TableCell><strong>Failed</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>UPI</TableCell>
                    <TableCell>168</TableCell>
                    <TableCell>₹18.45 L</TableCell>
                    <TableCell>166</TableCell>
                    <TableCell>2</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Credit Card</TableCell>
                    <TableCell>104</TableCell>
                    <TableCell>₹14.32 L</TableCell>
                    <TableCell>102</TableCell>
                    <TableCell>2</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Debit Card</TableCell>
                    <TableCell>82</TableCell>
                    <TableCell>₹8.94 L</TableCell>
                    <TableCell>81</TableCell>
                    <TableCell>1</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Net Banking</TableCell>
                    <TableCell>96</TableCell>
                    <TableCell>₹16.28 L</TableCell>
                    <TableCell>95</TableCell>
                    <TableCell>1</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Cash</TableCell>
                    <TableCell>36</TableCell>
                    <TableCell>₹3.15 L</TableCell>
                    <TableCell>36</TableCell>
                    <TableCell>0</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Revenue Collection Performance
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
              Revenue Collection Performance
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Month</strong></TableCell>
                    <TableCell><strong>Invoices Generated</strong></TableCell>
                    <TableCell><strong>Collected</strong></TableCell>
                    <TableCell><strong>NEW</strong></TableCell>
                    <TableCell><strong>Collection Rate</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>January</TableCell>
                    <TableCell>₹4.50 L</TableCell>
                    <TableCell>₹4.20 L</TableCell>
                    <TableCell>₹0.30 L</TableCell>
                    <TableCell>93.3%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>February</TableCell>
                    <TableCell>₹5.40 L</TableCell>
                    <TableCell>₹5.10 L</TableCell>
                    <TableCell>₹0.30 L</TableCell>
                    <TableCell>94.4%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>March</TableCell>
                    <TableCell>₹6.10 L</TableCell>
                    <TableCell>₹5.80 L</TableCell>
                    <TableCell>₹0.30 L</TableCell>
                    <TableCell>95.1%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>April</TableCell>
                    <TableCell>₹6.70 L</TableCell>
                    <TableCell>₹6.40 L</TableCell>
                    <TableCell>₹0.30 L</TableCell>
                    <TableCell>95.5%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>May</TableCell>
                    <TableCell>₹7.50 L</TableCell>
                    <TableCell>₹7.20 L</TableCell>
                    <TableCell>₹0.30 L</TableCell>
                    <TableCell>96.0%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Payment Activities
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
              Recent Payment Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Payment ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>PAY-1001</TableCell>
                    <TableCell>Payment received successfully</TableCell>
                    <TableCell>Accounts Executive</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>PAY-1002</TableCell>
                    <TableCell>Payment awaiting bank confirmation</TableCell>
                    <TableCell>Finance Team</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>PAY-1003</TableCell>
                    <TableCell>Receipt generated and emailed</TableCell>
                    <TableCell>System</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>PAY-1004</TableCell>
                    <TableCell>Failed transaction logged</TableCell>
                    <TableCell>Payment Gateway</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Payment Summary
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
              Payment Summary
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
                    Total Revenue Collected
                  </Typography>

                  <Typography variant="h5">
                    ₹60.84 L
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending Collection
                  </Typography>

                  <Typography variant="h5">
                    ₹3.25 L
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Collection Efficiency
                  </Typography>

                  <Typography variant="h5">
                    95.1%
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
          Print Payment Report
        </Button>

        <Button variant="contained">
          Export Payment Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Payments;