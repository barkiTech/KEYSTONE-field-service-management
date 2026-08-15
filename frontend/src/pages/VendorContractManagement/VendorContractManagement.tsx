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

const vendorStats = [
  { title: "Total Vendors", value: "486" },
  { title: "Active Contracts", value: "218" },
  { title: "Expiring Soon", value: "16" },
  { title: "Pending Approvals", value: "9" },
];

const vendorAnalytics = [
  { month: "Jan", contracts: 180 },
  { month: "Feb", contracts: 188 },
  { month: "Mar", contracts: 194 },
  { month: "Apr", contracts: 201 },
  { month: "May", contracts: 209 },
  { month: "Jun", contracts: 218 },
];

function VendorContractManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Vendor & Contract Management
      </Typography>

      <Grid container spacing={3}>

        {vendorStats.map((item) => (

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
              label="Search Vendor"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Vendor Type"
              defaultValue="All"
            >
              <MenuItem value="All">
                All Vendors
              </MenuItem>

              <MenuItem value="Supplier">
                Supplier
              </MenuItem>

              <MenuItem value="Service Provider">
                Service Provider
              </MenuItem>

              <MenuItem value="Contractor">
                Contractor
              </MenuItem>

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Contract Status"
              defaultValue="Active"
            >
              <MenuItem value="Active">
                Active
              </MenuItem>

              <MenuItem value="NEW">
                Pending
              </MenuItem>

              <MenuItem value="Expired">
                Expired
              </MenuItem>

              <MenuItem value="Renewal">
                Renewal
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
              Add Vendor
            </Button>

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

                <TableCell><strong>Vendor ID</strong></TableCell>
                <TableCell><strong>Vendor Name</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Contact</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>VEN-001</TableCell>
                <TableCell>ABC Facility Services</TableCell>
                <TableCell>Maintenance</TableCell>
                <TableCell>+91 9876543210</TableCell>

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
                      color="warning"
                      size="small"
                    >
                      Renew
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Terminate
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>VEN-002</TableCell>
                <TableCell>Global Tech Solutions</TableCell>
                <TableCell>IT Services</TableCell>
                <TableCell>+91 9988776655</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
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
                      color="warning"
                      size="small"
                    >
                      Renew
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Terminate
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>VEN-003</TableCell>
                <TableCell>Secure Guard Pvt Ltd</TableCell>
                <TableCell>Security</TableCell>
                <TableCell>+91 9123456789</TableCell>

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

                    <Button variant="outlined" size="small">
                      View
                    </Button>

                    <Button variant="contained" size="small">
                      Edit
                    </Button>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                    >
                      Renew
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                    >
                      Terminate
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Contract Management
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
              Contract Management
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Contract ID</strong></TableCell>
                    <TableCell><strong>Vendor</strong></TableCell>
                    <TableCell><strong>Start Date</strong></TableCell>
                    <TableCell><strong>Expiry Date</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                    <TableCell><strong>Actions</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>CON-001</TableCell>
                    <TableCell>ABC Facility Services</TableCell>
                    <TableCell>01 Jan 2026</TableCell>
                    <TableCell>31 Dec 2026</TableCell>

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
                          color="warning"
                          size="small"
                        >
                          Renew
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Terminate
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>CON-002</TableCell>
                    <TableCell>Global Tech Solutions</TableCell>
                    <TableCell>15 Mar 2026</TableCell>
                    <TableCell>14 Mar 2027</TableCell>

                    <TableCell>

                      <Chip
                        label="Renewal Due"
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
                          color="warning"
                          size="small"
                        >
                          Renew
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Terminate
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>CON-003</TableCell>
                    <TableCell>Secure Guard Pvt Ltd</TableCell>
                    <TableCell>01 Jul 2025</TableCell>
                    <TableCell>30 Jun 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="Expired"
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

                        <Button variant="outlined" size="small">
                          View
                        </Button>

                        <Button variant="contained" size="small">
                          Edit
                        </Button>

                        <Button
                          variant="contained"
                          color="warning"
                          size="small"
                        >
                          Renew
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Terminate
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
              Vendor Performance Analytics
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
              Vendor Performance Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={vendorAnalytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="contracts"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Contract Renewal Dashboard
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
              Contract Renewal Dashboard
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
                    Active Contracts
                  </Typography>

                  <Typography variant="h5">
                    218
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Expiring This Month
                  </Typography>

                  <Typography variant="h5">
                    16
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Renewed Contracts
                  </Typography>

                  <Typography variant="h5">
                    28
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending Approval
                  </Typography>

                  <Typography variant="h5">
                    9
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Expiring Contracts Overview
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
              Expiring Contracts Overview
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Contract ID</strong></TableCell>
                    <TableCell><strong>Vendor</strong></TableCell>
                    <TableCell><strong>Expiry Date</strong></TableCell>
                    <TableCell><strong>Days Left</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>CON-012</TableCell>
                    <TableCell>ABC Facility Services</TableCell>
                    <TableCell>05 Aug 2026</TableCell>
                    <TableCell>12</TableCell>

                    <TableCell>

                      <Chip
                        label="Renew Soon"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>CON-028</TableCell>
                    <TableCell>Global Tech Solutions</TableCell>
                    <TableCell>15 Aug 2026</TableCell>
                    <TableCell>22</TableCell>

                    <TableCell>

                      <Chip
                        label="Upcoming"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>CON-035</TableCell>
                    <TableCell>Secure Guard Pvt Ltd</TableCell>
                    <TableCell>28 Jul 2026</TableCell>
                    <TableCell>4</TableCell>

                    <TableCell>

                      <Chip
                        label="Critical"
                        color="error"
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
              Vendor Performance Scorecards
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1, mb: 2 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Quality Score
              </Typography>

              <Typography variant="h5">
                96%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                On-Time Delivery
              </Typography>

              <Typography variant="h5">
                94%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                SLA Compliance
              </Typography>

              <Typography variant="h5">
                98%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Vendor Rating
              </Typography>

              <Typography variant="h5">
                4.8 / 5
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Vendor Activity Logs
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
              Vendor Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Vendor</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>ABC Facility Services</TableCell>
                    <TableCell>Contract Renewed</TableCell>
                    <TableCell>Procurement Team</TableCell>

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
                    <TableCell>Global Tech Solutions</TableCell>
                    <TableCell>Performance Review</TableCell>
                    <TableCell>Vendor Manager</TableCell>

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
                    <TableCell>Secure Guard Pvt Ltd</TableCell>
                    <TableCell>Contract Expired</TableCell>
                    <TableCell>System</TableCell>

                    <TableCell>

                      <Chip
                        label="Expired"
                        color="error"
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
              Vendor Summary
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
                    Total Vendors
                  </Typography>

                  <Typography variant="h5">
                    486
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Contracts
                  </Typography>

                  <Typography variant="h5">
                    218
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Renewal Due
                  </Typography>

                  <Typography variant="h5">
                    16
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Average Vendor Rating
                  </Typography>

                  <Typography variant="h5">
                    4.8 / 5
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Contract Activities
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
          Recent Contract Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Contract</strong></TableCell>
                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>CON-001</TableCell>
                <TableCell>Contract Renewed</TableCell>
                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="COMPLETED"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>CON-002</TableCell>
                <TableCell>Approval Pending</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="NEW"
                    color="warning"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>CON-003</TableCell>
                <TableCell>Contract Expired</TableCell>
                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Expired"
                    color="error"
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
          Print Vendor Report
        </Button>

        <Button variant="contained">
          Export Vendor Report
        </Button>

      </Box>

    </Layout>
  );
}

export default VendorContractManagement;