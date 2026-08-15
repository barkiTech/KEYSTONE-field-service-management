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
    title: "Total GRNs",
    value: 312,
    color: "#1976d2",
  },
  {
    title: "Received Today",
    value: 18,
    color: "#2e7d32",
  },
  {
    title: "Pending Inspection",
    value: 11,
    color: "#ed6c02",
  },
  {
    title: "Rejected Items",
    value: 7,
    color: "#d32f2f",
  },
];

const vendors = [
  "All",
  "ABC Suppliers",
  "Tech Components Ltd",
  "Global Electronics",
  "Prime Industrial",
];

const monthlyGRNData = [
  { month: "Jan", grns: 42 },
  { month: "Feb", grns: 48 },
  { month: "Mar", grns: 56 },
  { month: "Apr", grns: 61 },
  { month: "May", grns: 67 },
];

const inspectionStatusData = [
  { name: "Approved", value: 280 },
  { name: "NEW", value: 25 },
  { name: "Rejected", value: 7 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function GRN() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Goods Receipt Note (GRN)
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
              label="Search GRN"
              placeholder="Search by GRN Number"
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
              label="Inspection Status"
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
                Create GRN
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              GRN Register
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
          Goods Receipt Register
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>GRN No.</strong></TableCell>

                <TableCell><strong>PO Number</strong></TableCell>

                <TableCell><strong>Vendor</strong></TableCell>

                <TableCell><strong>Warehouse</strong></TableCell>

                <TableCell><strong>Receipt Date</strong></TableCell>

                <TableCell><strong>Items Received</strong></TableCell>

                <TableCell><strong>Inspection</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>GRN-1001</TableCell>

                <TableCell>PO-2051</TableCell>

                <TableCell>ABC Suppliers</TableCell>

                <TableCell>Bangalore</TableCell>

                <TableCell>24 Jul 2026</TableCell>

                <TableCell>45</TableCell>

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

                <TableCell>GRN-1002</TableCell>

                <TableCell>PO-2058</TableCell>

                <TableCell>Global Electronics</TableCell>

                <TableCell>Hyderabad</TableCell>

                <TableCell>23 Jul 2026</TableCell>

                <TableCell>22</TableCell>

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

                <TableCell>GRN-1003</TableCell>

                <TableCell>PO-2064</TableCell>

                <TableCell>Prime Industrial</TableCell>

                <TableCell>Mumbai</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>36</TableCell>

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

              <TableRow hover>

                <TableCell>GRN-1004</TableCell>

                <TableCell>PO-2072</TableCell>

                <TableCell>Tech Components Ltd</TableCell>

                <TableCell>Chennai</TableCell>

                <TableCell>21 Jul 2026</TableCell>

                <TableCell>28</TableCell>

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

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>
            {/* ==========================================
              GRN Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly GRN Analytics */}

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
              Monthly GRN Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyGRNData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="grns"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Inspection Status */}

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
              Inspection Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={inspectionStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {inspectionStatusData.map((_, index) => (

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
              Received Items Summary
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
              Received Items Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Item</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Vendor</strong></TableCell>
                    <TableCell><strong>Quantity</strong></TableCell>
                    <TableCell><strong>Accepted</strong></TableCell>
                    <TableCell><strong>Rejected</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Industrial Motor</TableCell>
                    <TableCell>Mechanical</TableCell>
                    <TableCell>ABC Suppliers</TableCell>
                    <TableCell>50</TableCell>
                    <TableCell>48</TableCell>
                    <TableCell>2</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Fiber Cable</TableCell>
                    <TableCell>Networking</TableCell>
                    <TableCell>Global Electronics</TableCell>
                    <TableCell>30</TableCell>
                    <TableCell>30</TableCell>
                    <TableCell>0</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Safety Helmet</TableCell>
                    <TableCell>Safety</TableCell>
                    <TableCell>Prime Industrial</TableCell>
                    <TableCell>40</TableCell>
                    <TableCell>38</TableCell>
                    <TableCell>2</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Network Switch</TableCell>
                    <TableCell>Electronics</TableCell>
                    <TableCell>Tech Components Ltd</TableCell>
                    <TableCell>25</TableCell>
                    <TableCell>25</TableCell>
                    <TableCell>0</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Warehouse Receiving Performance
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
              Warehouse Receiving Performance
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Warehouse</strong></TableCell>
                    <TableCell><strong>Total GRNs</strong></TableCell>
                    <TableCell><strong>Approved</strong></TableCell>
                    <TableCell><strong>NEW</strong></TableCell>
                    <TableCell><strong>Rejected</strong></TableCell>
                    <TableCell><strong>Approval Rate</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Bangalore</TableCell>
                    <TableCell>96</TableCell>
                    <TableCell>90</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>93.8%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Mumbai</TableCell>
                    <TableCell>78</TableCell>
                    <TableCell>72</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>92.3%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Hyderabad</TableCell>
                    <TableCell>69</TableCell>
                    <TableCell>64</TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>92.8%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Chennai</TableCell>
                    <TableCell>69</TableCell>
                    <TableCell>64</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>92.8%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent GRN Activities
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
              Recent GRN Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>GRN No.</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>GRN-1001</TableCell>
                    <TableCell>GRN Approved & Stock Updated</TableCell>
                    <TableCell>Warehouse Manager</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>GRN-1002</TableCell>
                    <TableCell>Quality Inspection Pending</TableCell>
                    <TableCell>Quality Inspector</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>GRN-1003</TableCell>
                    <TableCell>Rejected Items Returned to Vendor</TableCell>
                    <TableCell>Inventory Executive</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>GRN-1004</TableCell>
                    <TableCell>Goods Received Successfully</TableCell>
                    <TableCell>Store Supervisor</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* Summary Cards */}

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
              GRN Summary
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
                    Total Received Items
                  </Typography>

                  <Typography variant="h5">
                    12,480
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Approved GRNs
                  </Typography>

                  <Typography variant="h5">
                    280
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Rejected Items
                  </Typography>

                  <Typography variant="h5">
                    124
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
          Print GRN Report
        </Button>

        <Button variant="contained">
          Export GRN Report
        </Button>

      </Box>

    </Layout>
  );
}

export default GRN;