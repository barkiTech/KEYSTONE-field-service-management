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
    title: "Total Transfers",
    value: 184,
    color: "#1976d2",
  },
  {
    title: "Pending Transfers",
    value: 16,
    color: "#ed6c02",
  },
  {
    title: "Completed Today",
    value: 21,
    color: "#2e7d32",
  },
  {
    title: "Cancelled",
    value: 5,
    color: "#d32f2f",
  },
];

const warehouses = [
  "All",
  "Bangalore",
  "Mumbai",
  "Hyderabad",
  "Chennai",
];

const monthlyTransferData = [
  { month: "Jan", transfers: 18 },
  { month: "Feb", transfers: 22 },
  { month: "Mar", transfers: 26 },
  { month: "Apr", transfers: 31 },
  { month: "May", transfers: 38 },
];

const transferStatusData = [
  { name: "COMPLETED", value: 145 },
  { name: "NEW", value: 28 },
  { name: "Cancelled", value: 11 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function StockTransfer() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Stock Transfer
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
              label="Search Transfer"
              placeholder="Transfer ID"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Source Warehouse"
              defaultValue="All"
            >

              {warehouses.map((warehouse) => (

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
              label="Status"
              defaultValue="All"
            >

              <MenuItem value="All">All</MenuItem>
              <MenuItem value="COMPLETED">COMPLETED</MenuItem>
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
                New Transfer
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Stock Transfer Register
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
          Stock Transfer Register
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Transfer ID</strong></TableCell>

                <TableCell><strong>Source</strong></TableCell>

                <TableCell><strong>Destination</strong></TableCell>

                <TableCell><strong>Item</strong></TableCell>

                <TableCell><strong>Quantity</strong></TableCell>

                <TableCell><strong>Transfer Date</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>TR-1001</TableCell>

                <TableCell>Bangalore</TableCell>

                <TableCell>Hyderabad</TableCell>

                <TableCell>Industrial Motor</TableCell>

                <TableCell>25</TableCell>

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
                      color="success"
                      size="small"
                    >
                      Complete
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

                <TableCell>TR-1002</TableCell>

                <TableCell>Mumbai</TableCell>

                <TableCell>Chennai</TableCell>

                <TableCell>Fiber Cable</TableCell>

                <TableCell>80</TableCell>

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
                      Complete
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

                <TableCell>TR-1003</TableCell>

                <TableCell>Hyderabad</TableCell>

                <TableCell>Bangalore</TableCell>

                <TableCell>Network Switch</TableCell>

                <TableCell>35</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="In Transit"
                    color="info"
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
                      Complete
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

                <TableCell>TR-1004</TableCell>

                <TableCell>Chennai</TableCell>

                <TableCell>Mumbai</TableCell>

                <TableCell>Safety Helmet</TableCell>

                <TableCell>120</TableCell>

                <TableCell>21 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Cancelled"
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
                      Complete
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
              Transfer Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Transfer Analytics */}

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
              Monthly Transfer Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyTransferData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="transfers"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Transfer Status Distribution */}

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
              Transfer Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={transferStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {transferStatusData.map((_, index) => (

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
              Inventory Movement Summary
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
              Inventory Movement Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Item</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Total Transfers</strong></TableCell>
                    <TableCell><strong>Quantity Moved</strong></TableCell>
                    <TableCell><strong>Most Used Route</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Industrial Motor</TableCell>
                    <TableCell>Mechanical</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>560</TableCell>
                    <TableCell>Bangalore → Hyderabad</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Fiber Cable</TableCell>
                    <TableCell>Networking</TableCell>
                    <TableCell>35</TableCell>
                    <TableCell>920</TableCell>
                    <TableCell>Mumbai → Chennai</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Network Switch</TableCell>
                    <TableCell>Electronics</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>310</TableCell>
                    <TableCell>Hyderabad → Bangalore</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Safety Helmet</TableCell>
                    <TableCell>Safety</TableCell>
                    <TableCell>42</TableCell>
                    <TableCell>1,200</TableCell>
                    <TableCell>Chennai → Mumbai</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Warehouse Transfer Performance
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
              Warehouse Transfer Performance
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Warehouse</strong></TableCell>
                    <TableCell><strong>Outgoing</strong></TableCell>
                    <TableCell><strong>Incoming</strong></TableCell>
                    <TableCell><strong>COMPLETED</strong></TableCell>
                    <TableCell><strong>NEW</strong></TableCell>
                    <TableCell><strong>Success Rate</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Bangalore</TableCell>
                    <TableCell>52</TableCell>
                    <TableCell>47</TableCell>
                    <TableCell>95</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>95.9%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Mumbai</TableCell>
                    <TableCell>45</TableCell>
                    <TableCell>44</TableCell>
                    <TableCell>84</TableCell>
                    <TableCell>5</TableCell>
                    <TableCell>94.4%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Hyderabad</TableCell>
                    <TableCell>39</TableCell>
                    <TableCell>42</TableCell>
                    <TableCell>77</TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>95.1%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Chennai</TableCell>
                    <TableCell>48</TableCell>
                    <TableCell>51</TableCell>
                    <TableCell>94</TableCell>
                    <TableCell>5</TableCell>
                    <TableCell>94.9%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
      {/* ==========================================
              Recent Transfer Activities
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
              Recent Transfer Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Transfer ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>TR-1001</TableCell>
                    <TableCell>Transfer Completed Successfully</TableCell>
                    <TableCell>Warehouse Manager</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>TR-1002</TableCell>
                    <TableCell>Transfer Request Approved</TableCell>
                    <TableCell>Inventory Executive</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>TR-1003</TableCell>
                    <TableCell>Items Dispatched from Source Warehouse</TableCell>
                    <TableCell>Store Supervisor</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>TR-1004</TableCell>
                    <TableCell>Transfer Cancelled by Administrator</TableCell>
                    <TableCell>System Administrator</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Transfer Summary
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
              Transfer Summary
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
                    Total Items Transferred
                  </Typography>

                  <Typography variant="h5">
                    18,450
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Successful Transfers
                  </Typography>

                  <Typography variant="h5">
                    145
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Transfer Success Rate
                  </Typography>

                  <Typography variant="h5">
                    95.2%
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
          Print Transfer Report
        </Button>

        <Button variant="contained">
          Export Transfer Report
        </Button>

      </Box>

    </Layout>
  );
}

export default StockTransfer;