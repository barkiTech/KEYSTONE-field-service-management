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
  { title: "Total Purchase Orders", value: 142, color: "#1976d2" },
  { title: "Approved", value: 118, color: "#2e7d32" },
  { title: "NEW", value: 16, color: "#ed6c02" },
  { title: "Cancelled", value: 8, color: "#d32f2f" },
];

const vendors = [
  "All",
  "ABC Suppliers",
  "Tech Components Ltd",
  "Global Electronics",
  "Prime Industrial",
];

const procurementData = [
  { month: "Jan", orders: 12 },
  { month: "Feb", orders: 16 },
  { month: "Mar", orders: 19 },
  { month: "Apr", orders: 14 },
  { month: "May", orders: 22 },
];

const statusData = [
  { name: "Approved", value: 118 },
  { name: "NEW", value: 16 },
  { name: "Cancelled", value: 8 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function PurchaseOrders() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Purchase Orders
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
              label="Search Purchase Order"
              placeholder="Search by PO Number"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Vendor"
              defaultValue="All"
            >

              {vendors.map((vendor) => (

                <MenuItem
                  key={vendor}
                  value={vendor}
                >
                  {vendor}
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
              <MenuItem value="Cancelled">Cancelled</MenuItem>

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
                Create PO
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Purchase Orders List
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
          Purchase Orders
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>PO Number</strong></TableCell>

                <TableCell><strong>Vendor</strong></TableCell>

                <TableCell><strong>Order Date</strong></TableCell>

                <TableCell><strong>Expected Delivery</strong></TableCell>

                <TableCell><strong>Amount</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>PO-1001</TableCell>

                <TableCell>ABC Suppliers</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>29 Jul 2026</TableCell>

                <TableCell>₹1,45,000</TableCell>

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

                <TableCell>PO-1002</TableCell>

                <TableCell>Tech Components Ltd</TableCell>

                <TableCell>20 Jul 2026</TableCell>

                <TableCell>28 Jul 2026</TableCell>

                <TableCell>₹2,30,000</TableCell>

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

                <TableCell>PO-1003</TableCell>

                <TableCell>Global Electronics</TableCell>

                <TableCell>18 Jul 2026</TableCell>

                <TableCell>26 Jul 2026</TableCell>

                <TableCell>₹95,000</TableCell>

                <TableCell>

                  <Chip
                    label="Cancelled"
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

                <TableCell>PO-1004</TableCell>

                <TableCell>Prime Industrial</TableCell>

                <TableCell>17 Jul 2026</TableCell>

                <TableCell>25 Jul 2026</TableCell>

                <TableCell>₹3,75,000</TableCell>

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

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>
            {/* ==========================================
              Procurement Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Procurement Orders Chart */}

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
              Monthly Purchase Orders
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={procurementData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="orders"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Status Pie Chart */}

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
              Purchase Order Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {statusData.map((_, index) => (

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
              Pending Deliveries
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
              Pending Deliveries
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>PO Number</strong></TableCell>

                    <TableCell><strong>Vendor</strong></TableCell>

                    <TableCell><strong>Expected Date</strong></TableCell>

                    <TableCell><strong>Amount</strong></TableCell>

                    <TableCell><strong>Delay (Days)</strong></TableCell>

                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>PO-1002</TableCell>

                    <TableCell>Tech Components Ltd</TableCell>

                    <TableCell>28 Jul 2026</TableCell>

                    <TableCell>₹2,30,000</TableCell>

                    <TableCell>2</TableCell>

                    <TableCell>

                      <Chip
                        label="NEW"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>PO-1010</TableCell>

                    <TableCell>ABC Suppliers</TableCell>

                    <TableCell>30 Jul 2026</TableCell>

                    <TableCell>₹1,10,000</TableCell>

                    <TableCell>5</TableCell>

                    <TableCell>

                      <Chip
                        label="Delayed"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>PO-1015</TableCell>

                    <TableCell>Prime Industrial</TableCell>

                    <TableCell>01 Aug 2026</TableCell>

                    <TableCell>₹3,20,000</TableCell>

                    <TableCell>1</TableCell>

                    <TableCell>

                      <Chip
                        label="In Transit"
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

      </Grid>

      {/* ==========================================
              Monthly Procurement Summary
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
              Monthly Procurement Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Month</strong></TableCell>

                    <TableCell><strong>Total Orders</strong></TableCell>

                    <TableCell><strong>Approved</strong></TableCell>

                    <TableCell><strong>NEW</strong></TableCell>

                    <TableCell><strong>Cancelled</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>January</TableCell>

                    <TableCell>12</TableCell>

                    <TableCell>10</TableCell>

                    <TableCell>1</TableCell>

                    <TableCell>1</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>February</TableCell>

                    <TableCell>16</TableCell>

                    <TableCell>14</TableCell>

                    <TableCell>2</TableCell>

                    <TableCell>0</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>March</TableCell>

                    <TableCell>19</TableCell>

                    <TableCell>17</TableCell>

                    <TableCell>1</TableCell>

                    <TableCell>1</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Purchase Order Activities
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
              Recent Purchase Order Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>

                    <TableCell><strong>PO Number</strong></TableCell>

                    <TableCell><strong>Activity</strong></TableCell>

                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>

                    <TableCell>PO-1001</TableCell>

                    <TableCell>Purchase Order Approved</TableCell>

                    <TableCell>Procurement Manager</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>

                    <TableCell>PO-1015</TableCell>

                    <TableCell>Items Shipped</TableCell>

                    <TableCell>Warehouse Team</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>20 Jul 2026</TableCell>

                    <TableCell>PO-1002</TableCell>

                    <TableCell>Purchase Order Created</TableCell>

                    <TableCell>Purchase Executive</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* Procurement Summary */}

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
              Procurement Summary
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
                    Total Procurement Value
                  </Typography>

                  <Typography variant="h5">
                    ₹1,85,75,000
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Orders Delivered
                  </Typography>

                  <Typography variant="h5">
                    102
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending Deliveries
                  </Typography>

                  <Typography variant="h5">
                    16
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
          Print Purchase Orders
        </Button>

        <Button variant="contained">
          Export Purchase Order Report
        </Button>

      </Box>

    </Layout>
  );
}

export default PurchaseOrders;