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
    title: "Warehouses",
    value: 8,
    color: "#1976d2",
  },
  {
    title: "Available Stock",
    value: "18,250",
    color: "#2e7d32",
  },
  {
    title: "Incoming Shipments",
    value: 42,
    color: "#ed6c02",
  },
  {
    title: "Low Stock Items",
    value: 16,
    color: "#d32f2f",
  },
];

const warehouseLocations = [
  "All",
  "Bangalore",
  "Mumbai",
  "Hyderabad",
  "Chennai",
  "Delhi",
];

const stockMovementData = [
  { month: "Jan", movement: 280 },
  { month: "Feb", movement: 320 },
  { month: "Mar", movement: 295 },
  { month: "Apr", movement: 355 },
  { month: "May", movement: 390 },
];

const warehouseStatusData = [
  { name: "Available", value: 18250 },
  { name: "Reserved", value: 4250 },
  { name: "Damaged", value: 320 },
];

const COLORS = [
  "#2e7d32",
  "#1976d2",
  "#d32f2f",
];

function Warehouse() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Warehouse Management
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
              label="Search Item"
              placeholder="Search by SKU or Item Name"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Warehouse"
              defaultValue="All"
            >

              {warehouseLocations.map((warehouse) => (

                <MenuItem
                  key={warehouse}
                  value={warehouse}
                >
                  {warehouse}
                </MenuItem>

              ))}

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Stock Status"
              defaultValue="All"
            >

              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Reserved">Reserved</MenuItem>
              <MenuItem value="Low Stock">Low Stock</MenuItem>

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
                Add Stock
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Warehouse Inventory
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
          Warehouse Inventory
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>SKU</strong></TableCell>

                <TableCell><strong>Item Name</strong></TableCell>

                <TableCell><strong>Warehouse</strong></TableCell>

                <TableCell><strong>Available Qty</strong></TableCell>

                <TableCell><strong>Reorder Level</strong></TableCell>

                <TableCell><strong>Rack</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>SKU-1001</TableCell>

                <TableCell>Industrial Motor</TableCell>

                <TableCell>Bangalore</TableCell>

                <TableCell>250</TableCell>

                <TableCell>50</TableCell>

                <TableCell>A-01</TableCell>

                <TableCell>

                  <Chip
                    label="Available"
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
                      color="secondary"
                      size="small"
                    >
                      Transfer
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

                <TableCell>SKU-1002</TableCell>

                <TableCell>Network Switch</TableCell>

                <TableCell>Mumbai</TableCell>

                <TableCell>95</TableCell>

                <TableCell>40</TableCell>

                <TableCell>B-12</TableCell>

                <TableCell>

                  <Chip
                    label="Available"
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
                      color="secondary"
                      size="small"
                    >
                      Transfer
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

                <TableCell>SKU-1003</TableCell>

                <TableCell>Safety Helmet</TableCell>

                <TableCell>Hyderabad</TableCell>

                <TableCell>22</TableCell>

                <TableCell>30</TableCell>

                <TableCell>C-08</TableCell>

                <TableCell>

                  <Chip
                    label="Low Stock"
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
                      color="secondary"
                      size="small"
                    >
                      Transfer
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

                <TableCell>SKU-1004</TableCell>

                <TableCell>Fiber Cable</TableCell>

                <TableCell>Chennai</TableCell>

                <TableCell>0</TableCell>

                <TableCell>20</TableCell>

                <TableCell>D-03</TableCell>

                <TableCell>

                  <Chip
                    label="Out of Stock"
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
                      color="secondary"
                      size="small"
                    >
                      Transfer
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
              Warehouse Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Stock Movement */}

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
              Monthly Stock Movement
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={stockMovementData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="movement"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Warehouse Utilization */}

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
              Warehouse Utilization
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={warehouseStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {warehouseStatusData.map((_, index) => (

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
              Incoming & Outgoing Shipments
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
              Incoming & Outgoing Shipments
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Shipment ID</strong></TableCell>

                    <TableCell><strong>Type</strong></TableCell>

                    <TableCell><strong>Warehouse</strong></TableCell>

                    <TableCell><strong>Vendor / Destination</strong></TableCell>

                    <TableCell><strong>Expected Date</strong></TableCell>

                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>SH-1001</TableCell>

                    <TableCell>Incoming</TableCell>

                    <TableCell>Bangalore</TableCell>

                    <TableCell>ABC Suppliers</TableCell>

                    <TableCell>25 Jul 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="In Transit"
                        color="info"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>SH-1002</TableCell>

                    <TableCell>Outgoing</TableCell>

                    <TableCell>Mumbai</TableCell>

                    <TableCell>Customer Site A</TableCell>

                    <TableCell>24 Jul 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="Dispatched"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>SH-1003</TableCell>

                    <TableCell>Incoming</TableCell>

                    <TableCell>Hyderabad</TableCell>

                    <TableCell>Global Electronics</TableCell>

                    <TableCell>26 Jul 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="NEW"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>SH-1004</TableCell>

                    <TableCell>Outgoing</TableCell>

                    <TableCell>Chennai</TableCell>

                    <TableCell>Service Center</TableCell>

                    <TableCell>23 Jul 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="Delivered"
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
              Warehouse Capacity Summary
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
              Warehouse Capacity Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Warehouse</strong></TableCell>

                    <TableCell><strong>Total Capacity</strong></TableCell>

                    <TableCell><strong>Occupied</strong></TableCell>

                    <TableCell><strong>Available</strong></TableCell>

                    <TableCell><strong>Utilization</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Bangalore</TableCell>
                    <TableCell>10,000</TableCell>
                    <TableCell>8,250</TableCell>
                    <TableCell>1,750</TableCell>
                    <TableCell>82.5%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Mumbai</TableCell>
                    <TableCell>8,000</TableCell>
                    <TableCell>6,350</TableCell>
                    <TableCell>1,650</TableCell>
                    <TableCell>79.4%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Hyderabad</TableCell>
                    <TableCell>6,500</TableCell>
                    <TableCell>5,200</TableCell>
                    <TableCell>1,300</TableCell>
                    <TableCell>80.0%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Chennai</TableCell>
                    <TableCell>7,500</TableCell>
                    <TableCell>6,000</TableCell>
                    <TableCell>1,500</TableCell>
                    <TableCell>80.0%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Warehouse Activities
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
              Recent Warehouse Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>

                    <TableCell><strong>Warehouse</strong></TableCell>

                    <TableCell><strong>Activity</strong></TableCell>

                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>

                    <TableCell>Bangalore</TableCell>

                    <TableCell>Stock Received (GRN)</TableCell>

                    <TableCell>Warehouse Manager</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>

                    <TableCell>Mumbai</TableCell>

                    <TableCell>Stock Transferred to Hyderabad</TableCell>

                    <TableCell>Inventory Executive</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>20 Jul 2026</TableCell>

                    <TableCell>Hyderabad</TableCell>

                    <TableCell>Cycle Count Completed</TableCell>

                    <TableCell>Store Supervisor</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* Warehouse Summary */}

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
              Warehouse Summary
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
                    Total Stock Value
                  </Typography>

                  <Typography variant="h5">
                    ₹12,48,60,000
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Total Shipments
                  </Typography>

                  <Typography variant="h5">
                    428
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Warehouse Utilization
                  </Typography>

                  <Typography variant="h5">
                    81%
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
          Print Warehouse Report
        </Button>

        <Button variant="contained">
          Export Warehouse Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Warehouse;