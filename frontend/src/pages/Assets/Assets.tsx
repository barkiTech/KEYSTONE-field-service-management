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
    title: "Total Assets",
    value: 486,
    color: "#1976d2",
  },
  {
    title: "Active Assets",
    value: 452,
    color: "#2e7d32",
  },
  {
    title: "Under Maintenance",
    value: 21,
    color: "#ed6c02",
  },
  {
    title: "Warranty Expiring",
    value: 13,
    color: "#d32f2f",
  },
];

const assetTypes = [
  "All",
  "Router",
  "Switch",
  "Server",
  "Printer",
  "Laptop",
];

const healthChartData = [
  {
    type: "Healthy",
    value: 420,
  },
  {
    type: "Maintenance",
    value: 40,
  },
  {
    type: "Faulty",
    value: 26,
  },
];

const maintenanceChartData = [
  {
    month: "Jan",
    assets: 15,
  },
  {
    month: "Feb",
    assets: 22,
  },
  {
    month: "Mar",
    assets: 18,
  },
  {
    month: "Apr",
    assets: 30,
  },
  {
    month: "May",
    assets: 27,
  },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function Assets() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Asset Management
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
              label="Search Asset"
              placeholder="Search by Asset ID or Name"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Asset Type"
              defaultValue="All"
            >

              {assetTypes.map((type) => (

                <MenuItem
                  key={type}
                  value={type}
                >
                  {type}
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

              <MenuItem value="All">
                All
              </MenuItem>

              <MenuItem value="Active">
                Active
              </MenuItem>

              <MenuItem value="Maintenance">
                Maintenance
              </MenuItem>

              <MenuItem value="Faulty">
                Faulty
              </MenuItem>

            </TextField>

          </Grid>

          <Grid
            size={{ xs: 12, md: 2 }}
          >

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                height: "100%",
              }}
            >

              <Button variant="contained">
                Add Asset
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Asset List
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
          Asset List
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Asset ID</strong></TableCell>

                <TableCell><strong>Asset Name</strong></TableCell>

                <TableCell><strong>Customer</strong></TableCell>

                <TableCell><strong>Site</strong></TableCell>

                <TableCell><strong>Type</strong></TableCell>

                <TableCell><strong>Warranty</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>A-1001</TableCell>

                <TableCell>Cisco Router 2900</TableCell>

                <TableCell>ABC Pvt Ltd</TableCell>

                <TableCell>Bangalore</TableCell>

                <TableCell>Router</TableCell>

                <TableCell>15 Dec 2027</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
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
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>A-1002</TableCell>

                <TableCell>HP LaserJet Printer</TableCell>

                <TableCell>Infosys</TableCell>

                <TableCell>Mysore</TableCell>

                <TableCell>Printer</TableCell>

                <TableCell>05 Aug 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Maintenance"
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
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>A-1003</TableCell>

                <TableCell>Dell PowerEdge Server</TableCell>

                <TableCell>Wipro</TableCell>

                <TableCell>Hyderabad</TableCell>

                <TableCell>Server</TableCell>

                <TableCell>Expired</TableCell>

                <TableCell>

                  <Chip
                    label="Faulty"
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
                      color="error"
                      size="small"
                    >
                      Delete
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>A-1004</TableCell>

                <TableCell>Lenovo ThinkPad</TableCell>

                <TableCell>TCS</TableCell>

                <TableCell>Pune</TableCell>

                <TableCell>Laptop</TableCell>

                <TableCell>12 Jan 2028</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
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
              Asset Charts
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Maintenance */}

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
              Monthly Maintenance
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={maintenanceChartData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="assets"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Asset Health */}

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
              Asset Health
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={healthChartData}
                  dataKey="value"
                  nameKey="type"
                  outerRadius={90}
                  label
                >

                  {healthChartData.map((_, index) => (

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
              Warranty Expiry Alerts
      ========================================== */}

      <Grid
        container
        spacing={3}
        sx={{ mt: 1 }}
      >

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
              Warranty Expiry Alerts
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell>
                      <strong>Asset</strong>
                    </TableCell>

                    <TableCell>
                      <strong>Customer</strong>
                    </TableCell>

                    <TableCell>
                      <strong>Warranty Ends</strong>
                    </TableCell>

                    <TableCell>
                      <strong>Status</strong>
                    </TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>HP LaserJet Printer</TableCell>

                    <TableCell>Infosys</TableCell>

                    <TableCell>05 Aug 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="Expiring Soon"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Dell PowerEdge Server</TableCell>

                    <TableCell>Wipro</TableCell>

                    <TableCell>Expired</TableCell>

                    <TableCell>

                      <Chip
                        label="Expired"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Cisco Router 2900</TableCell>

                    <TableCell>ABC Pvt Ltd</TableCell>

                    <TableCell>15 Dec 2027</TableCell>

                    <TableCell>

                      <Chip
                        label="Valid"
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
              Maintenance Schedule
      ========================================== */}

      <Grid
        container
        spacing={3}
        sx={{ mt: 1 }}
      >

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
              Upcoming Maintenance Schedule
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>

                    <TableCell><strong>Asset</strong></TableCell>

                    <TableCell><strong>Customer</strong></TableCell>

                    <TableCell><strong>Engineer</strong></TableCell>

                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>25 Jul 2026</TableCell>

                    <TableCell>Cisco Router 2900</TableCell>

                    <TableCell>ABC Pvt Ltd</TableCell>

                    <TableCell>John Doe</TableCell>

                    <TableCell>

                      <Chip
                        label="Scheduled"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>28 Jul 2026</TableCell>

                    <TableCell>Lenovo ThinkPad</TableCell>

                    <TableCell>TCS</TableCell>

                    <TableCell>Rahul Kumar</TableCell>

                    <TableCell>

                      <Chip
                        label="NEW"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>30 Jul 2026</TableCell>

                    <TableCell>HP LaserJet Printer</TableCell>

                    <TableCell>Infosys</TableCell>

                    <TableCell>Priya Sharma</TableCell>

                    <TableCell>

                      <Chip
                        label="Confirmed"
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
              Recent Asset Activity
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
              Recent Asset Activity
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>

                    <TableCell><strong>Asset</strong></TableCell>

                    <TableCell><strong>Activity</strong></TableCell>

                    <TableCell><strong>Engineer</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>

                    <TableCell>Cisco Router 2900</TableCell>

                    <TableCell>Preventive Maintenance</TableCell>

                    <TableCell>John Doe</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>

                    <TableCell>Dell PowerEdge Server</TableCell>

                    <TableCell>Hardware Replacement</TableCell>

                    <TableCell>Rahul Kumar</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>20 Jul 2026</TableCell>

                    <TableCell>HP LaserJet Printer</TableCell>

                    <TableCell>Firmware Update</TableCell>

                    <TableCell>Priya Sharma</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* Asset Summary */}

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
              Asset Summary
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
                    Total Asset Value
                  </Typography>

                  <Typography variant="h5">
                    ₹2,45,00,000
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Installations
                  </Typography>

                  <Typography variant="h5">
                    452
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Scheduled Services
                  </Typography>

                  <Typography variant="h5">
                    28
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
          Print Assets
        </Button>

        <Button variant="contained">
          Export Asset Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Assets;