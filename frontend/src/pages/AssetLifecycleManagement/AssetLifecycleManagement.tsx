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
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const assetStats = [
  {
    title: "Total Assets",
    value: "2,845",
  },
  {
    title: "Active Assets",
    value: "2,612",
  },
  {
    title: "Under Maintenance",
    value: "138",
  },
  {
    title: "Retired Assets",
    value: "95",
  },
];

const assetLifecycleData = [
  {
    month: "Jan",
    assets: 220,
  },
  {
    month: "Feb",
    assets: 245,
  },
  {
    month: "Mar",
    assets: 268,
  },
  {
    month: "Apr",
    assets: 284,
  },
  {
    month: "May",
    assets: 302,
  },
  {
    month: "Jun",
    assets: 325,
  },
];

function AssetLifecycleManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Asset Lifecycle Management
      </Typography>

      <Grid container spacing={3}>

        {assetStats.map((item) => (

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
              label="Search Asset"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Asset Category"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="IT Equipment">
                IT Equipment
              </MenuItem>
              <MenuItem value="Machinery">
                Machinery
              </MenuItem>
              <MenuItem value="Furniture">
                Furniture
              </MenuItem>
              <MenuItem value="Vehicles">
                Vehicles
              </MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Asset Status"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Active">
                Active
              </MenuItem>
              <MenuItem value="Maintenance">
                Maintenance
              </MenuItem>
              <MenuItem value="Retired">
                Retired
              </MenuItem>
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
              Add Asset
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Asset Inventory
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
          Asset Inventory
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Asset ID</strong></TableCell>
                <TableCell><strong>Asset Name</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Location</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>

              <TableRow hover>
                <TableCell>AST-1001</TableCell>
                <TableCell>Dell Latitude 7440</TableCell>
                <TableCell>IT Equipment</TableCell>
                <TableCell>Bengaluru HQ</TableCell>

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

                <TableCell>AST-1002</TableCell>
                <TableCell>Forklift Truck</TableCell>
                <TableCell>Machinery</TableCell>
                <TableCell>Warehouse A</TableCell>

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

                <TableCell>AST-1003</TableCell>
                <TableCell>Office Desk</TableCell>
                <TableCell>Furniture</TableCell>
                <TableCell>Floor 3</TableCell>

                <TableCell>
                  <Chip
                    label="Retired"
                    color="default"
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
              Asset Lifecycle Tracking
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
              Asset Lifecycle Tracking
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Asset</strong></TableCell>
                    <TableCell><strong>Purchase Date</strong></TableCell>
                    <TableCell><strong>Warranty</strong></TableCell>
                    <TableCell><strong>Current Stage</strong></TableCell>
                    <TableCell><strong>Condition</strong></TableCell>
                    <TableCell><strong>Actions</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Dell Latitude 7440</TableCell>
                    <TableCell>12 Jan 2024</TableCell>
                    <TableCell>12 Jan 2027</TableCell>

                    <TableCell>
                      <Chip
                        label="In Use"
                        color="success"
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label="Excellent"
                        color="primary"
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
                          Maintain
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Retire
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Forklift Truck</TableCell>
                    <TableCell>05 Aug 2022</TableCell>
                    <TableCell>05 Aug 2025</TableCell>

                    <TableCell>
                      <Chip
                        label="Maintenance"
                        color="warning"
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label="Good"
                        color="info"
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
                          Maintain
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Retire
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Office Desk</TableCell>
                    <TableCell>20 Mar 2018</TableCell>
                    <TableCell>Expired</TableCell>

                    <TableCell>
                      <Chip
                        label="Retired"
                        color="default"
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label="Fair"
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
                          Maintain
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Retire
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Asset Location Tracking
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
              Asset Location Tracking
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Asset</strong></TableCell>
                    <TableCell><strong>Location</strong></TableCell>
                    <TableCell><strong>Assigned To</strong></TableCell>
                    <TableCell><strong>Last Updated</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Dell Latitude 7440</TableCell>
                    <TableCell>Bengaluru HQ</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>Today 09:45 AM</TableCell>

                    <TableCell>

                      <Chip
                        label="Available"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Forklift Truck</TableCell>
                    <TableCell>Warehouse A</TableCell>
                    <TableCell>Maintenance Team</TableCell>
                    <TableCell>Today 08:30 AM</TableCell>

                    <TableCell>

                      <Chip
                        label="In Maintenance"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Office Desk</TableCell>
                    <TableCell>Floor 3</TableCell>
                    <TableCell>Not Assigned</TableCell>
                    <TableCell>Yesterday</TableCell>

                    <TableCell>

                      <Chip
                        label="Retired"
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

        {/* ==========================================
              Maintenance Schedule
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
                mb: 2,
              }}
            >
              Maintenance Schedule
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
                    Scheduled Today
                  </Typography>

                  <Typography variant="h4">
                    18
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Completed
                  </Typography>

                  <Typography variant="h4">
                    14
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending
                  </Typography>

                  <Typography variant="h4">
                    4
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Asset Utilization Analytics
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
              Asset Utilization Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={assetLifecycleData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="assets"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Depreciation Overview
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
              Depreciation Overview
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
                    Original Asset Value
                  </Typography>

                  <Typography variant="h5">
                    ₹4.25 Cr
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Total Depreciation
                  </Typography>

                  <Typography variant="h5">
                    ₹58 Lakh
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Current Asset Value
                  </Typography>

                  <Typography variant="h5">
                    ₹3.67 Cr
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Average Asset Age
                  </Typography>

                  <Typography variant="h5">
                    4.2 Years
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Asset Activity Logs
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
              Asset Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Asset</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Dell Latitude 7440</TableCell>
                    <TableCell>Software Upgrade</TableCell>
                    <TableCell>IT Team</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>Forklift Truck</TableCell>
                    <TableCell>Preventive Maintenance</TableCell>
                    <TableCell>Maintenance Team</TableCell>

                    <TableCell>

                      <Chip
                        label="IN_PROGRESS"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>Office Desk</TableCell>
                    <TableCell>Asset Retirement</TableCell>
                    <TableCell>Admin</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="primary"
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
              Asset Summary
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
                    Total Assets
                  </Typography>

                  <Typography variant="h5">
                    2,845
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Assets
                  </Typography>

                  <Typography variant="h5">
                    2,612
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Under Maintenance
                  </Typography>

                  <Typography variant="h5">
                    138
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Retired Assets
                  </Typography>

                  <Typography variant="h5">
                    95
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Asset Activities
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
          Recent Asset Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Asset</strong></TableCell>
                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Dell Latitude 7440</TableCell>
                <TableCell>Assigned to Employee</TableCell>
                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Assigned"
                    color="info"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Forklift Truck</TableCell>
                <TableCell>Maintenance Scheduled</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Scheduled"
                    color="warning"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Office Desk</TableCell>
                <TableCell>Asset Retired</TableCell>
                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Closed"
                    color="success"
                    size="small"
                  />

                </TableCell>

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
          Print Asset Report
        </Button>

        <Button variant="contained">
          Export Asset Report
        </Button>

      </Box>

    </Layout>
  );
}

export default AssetLifecycleManagement;