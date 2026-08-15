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
    title: "Total Vendors",
    value: 78,
    color: "#1976d2",
  },
  {
    title: "Active Vendors",
    value: 65,
    color: "#2e7d32",
  },
  {
    title: "Preferred Vendors",
    value: 18,
    color: "#7b1fa2",
  },
  {
    title: "Inactive Vendors",
    value: 13,
    color: "#d32f2f",
  },
];

const categories = [
  "All",
  "Electrical",
  "Mechanical",
  "IT Equipment",
  "Office Supplies",
  "Safety Equipment",
];

const vendorPerformanceData = [
  { month: "Jan", vendors: 58 },
  { month: "Feb", vendors: 61 },
  { month: "Mar", vendors: 64 },
  { month: "Apr", vendors: 69 },
  { month: "May", vendors: 78 },
];

const vendorStatusData = [
  { name: "Active", value: 65 },
  { name: "Preferred", value: 18 },
  { name: "Inactive", value: 13 },
];

const COLORS = [
  "#2e7d32",
  "#7b1fa2",
  "#d32f2f",
];

function Vendors() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Vendor Management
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
              label="Search Vendor"
              placeholder="Search by Vendor Name"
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
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Preferred">Preferred</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>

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
                Add Vendor
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Vendor Directory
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
          Vendor Directory
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Vendor</strong></TableCell>

                <TableCell><strong>Contact Person</strong></TableCell>

                <TableCell><strong>Email</strong></TableCell>

                <TableCell><strong>Phone</strong></TableCell>

                <TableCell><strong>Category</strong></TableCell>

                <TableCell><strong>Rating</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>ABC Suppliers</TableCell>

                <TableCell>Rahul Sharma</TableCell>

                <TableCell>rahul@abcsuppliers.com</TableCell>

                <TableCell>+91 9876543210</TableCell>

                <TableCell>Electrical</TableCell>

                <TableCell>4.8 / 5</TableCell>

                <TableCell>
                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />
                </TableCell>

                <TableCell>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>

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
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Tech Components Ltd</TableCell>

                <TableCell>Anita Verma</TableCell>

                <TableCell>anita@techcomponents.com</TableCell>

                <TableCell>+91 9988776655</TableCell>

                <TableCell>IT Equipment</TableCell>

                <TableCell>4.6 / 5</TableCell>

                <TableCell>
                  <Chip
                    label="Preferred"
                    color="secondary"
                    size="small"
                  />
                </TableCell>

                <TableCell>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>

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
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Global Electronics</TableCell>

                <TableCell>Ramesh Patel</TableCell>

                <TableCell>ramesh@globalelectronics.com</TableCell>

                <TableCell>+91 9123456780</TableCell>

                <TableCell>Mechanical</TableCell>

                <TableCell>4.3 / 5</TableCell>

                <TableCell>
                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />
                </TableCell>

                <TableCell>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>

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
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Prime Industrial</TableCell>

                <TableCell>Priya Nair</TableCell>

                <TableCell>priya@primeindustrial.com</TableCell>

                <TableCell>+91 9001122334</TableCell>

                <TableCell>Safety Equipment</TableCell>

                <TableCell>4.9 / 5</TableCell>

                <TableCell>
                  <Chip
                    label="Inactive"
                    color="error"
                    size="small"
                  />
                </TableCell>

                <TableCell>

                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>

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
              Vendor Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Vendor Performance */}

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
              Vendor Performance
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={vendorPerformanceData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="vendors"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Vendor Status */}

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
              Vendor Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={vendorStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {vendorStatusData.map((_, index) => (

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
              Top Supplied Items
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
              Top Supplied Items
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Vendor</strong></TableCell>

                    <TableCell><strong>Item</strong></TableCell>

                    <TableCell><strong>Category</strong></TableCell>

                    <TableCell><strong>Quantity Supplied</strong></TableCell>

                    <TableCell><strong>Last Delivery</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>ABC Suppliers</TableCell>

                    <TableCell>Power Cables</TableCell>

                    <TableCell>Electrical</TableCell>

                    <TableCell>4,250</TableCell>

                    <TableCell>22 Jul 2026</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Tech Components Ltd</TableCell>

                    <TableCell>Network Switches</TableCell>

                    <TableCell>IT Equipment</TableCell>

                    <TableCell>320</TableCell>

                    <TableCell>20 Jul 2026</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Global Electronics</TableCell>

                    <TableCell>Control Boards</TableCell>

                    <TableCell>Mechanical</TableCell>

                    <TableCell>540</TableCell>

                    <TableCell>18 Jul 2026</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Prime Industrial</TableCell>

                    <TableCell>Safety Helmets</TableCell>

                    <TableCell>Safety Equipment</TableCell>

                    <TableCell>1,150</TableCell>

                    <TableCell>17 Jul 2026</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Vendor Performance Summary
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
              Vendor Performance Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Vendor</strong></TableCell>

                    <TableCell><strong>On-Time Delivery</strong></TableCell>

                    <TableCell><strong>Quality Score</strong></TableCell>

                    <TableCell><strong>Purchase Orders</strong></TableCell>

                    <TableCell><strong>Rating</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>ABC Suppliers</TableCell>

                    <TableCell>98%</TableCell>

                    <TableCell>97%</TableCell>

                    <TableCell>46</TableCell>

                    <TableCell>⭐⭐⭐⭐⭐</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Tech Components Ltd</TableCell>

                    <TableCell>95%</TableCell>

                    <TableCell>94%</TableCell>

                    <TableCell>39</TableCell>

                    <TableCell>⭐⭐⭐⭐☆</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Global Electronics</TableCell>

                    <TableCell>92%</TableCell>

                    <TableCell>91%</TableCell>

                    <TableCell>34</TableCell>

                    <TableCell>⭐⭐⭐⭐☆</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Prime Industrial</TableCell>

                    <TableCell>88%</TableCell>

                    <TableCell>89%</TableCell>

                    <TableCell>25</TableCell>

                    <TableCell>⭐⭐⭐⭐☆</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Vendor Activities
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
              Recent Vendor Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>

                    <TableCell><strong>Vendor</strong></TableCell>

                    <TableCell><strong>Activity</strong></TableCell>

                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>

                    <TableCell>ABC Suppliers</TableCell>

                    <TableCell>Vendor Profile Updated</TableCell>

                    <TableCell>Procurement Manager</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>

                    <TableCell>Tech Components Ltd</TableCell>

                    <TableCell>New Purchase Order Assigned</TableCell>

                    <TableCell>Purchase Executive</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>20 Jul 2026</TableCell>

                    <TableCell>Global Electronics</TableCell>

                    <TableCell>Contract Renewed</TableCell>

                    <TableCell>Admin</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* Vendor Summary */}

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
              Vendor Summary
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
                    Total Purchase Value
                  </Typography>

                  <Typography variant="h5">
                    ₹5,24,80,000
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Preferred Vendors
                  </Typography>

                  <Typography variant="h5">
                    18
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Average Vendor Rating
                  </Typography>

                  <Typography variant="h5">
                    ⭐ 4.7 / 5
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
          Print Vendor List
        </Button>

        <Button variant="contained">
          Export Vendor Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Vendors;