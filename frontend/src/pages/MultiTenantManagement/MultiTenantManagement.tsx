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
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const tenantStats = [
  {
    title: "Total Tenants",
    value: "125",
  },
  {
    title: "Active Tenants",
    value: "118",
  },
  {
    title: "Total Users",
    value: "4,860",
  },
  {
    title: "Storage Used",
    value: "8.4 TB",
  },
];

const tenantDistribution = [
  {
    name: "Enterprise",
    value: 42,
  },
  {
    name: "Business",
    value: 33,
  },
  {
    name: "Professional",
    value: 15,
  },
  {
    name: "Starter",
    value: 10,
  },
];

const COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function MultiTenantManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Multi-Tenant Management
      </Typography>

      <Grid container spacing={3}>

        {tenantStats.map((item) => (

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
              label="Search Tenant"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Subscription Plan"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Enterprise">
                Enterprise
              </MenuItem>
              <MenuItem value="Business">
                Business
              </MenuItem>
              <MenuItem value="Professional">
                Professional
              </MenuItem>
              <MenuItem value="Starter">
                Starter
              </MenuItem>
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
              <MenuItem value="Active">
                Active
              </MenuItem>
              <MenuItem value="Inactive">
                Inactive
              </MenuItem>
              <MenuItem value="Suspended">
                Suspended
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
              Add Tenant
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Tenant Directory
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
          Tenant Directory
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Tenant Name</strong></TableCell>
                <TableCell><strong>Plan</strong></TableCell>
                <TableCell><strong>Users</strong></TableCell>
                <TableCell><strong>Storage</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>ABC Services Pvt Ltd</TableCell>

                <TableCell>Enterprise</TableCell>

                <TableCell>840</TableCell>

                <TableCell>1.8 TB</TableCell>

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
                      color="info"
                      size="small"
                    >
                      Manage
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

                <TableCell>TechNova Solutions</TableCell>

                <TableCell>Business</TableCell>

                <TableCell>420</TableCell>

                <TableCell>820 GB</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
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
                      Manage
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

                <TableCell>Prime Facility Care</TableCell>

                <TableCell>Professional</TableCell>

                <TableCell>175</TableCell>

                <TableCell>310 GB</TableCell>

                <TableCell>

                  <Chip
                    label="Inactive"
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
                      Manage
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

                <TableCell>Smart Utility Systems</TableCell>

                <TableCell>Starter</TableCell>

                <TableCell>62</TableCell>

                <TableCell>95 GB</TableCell>

                <TableCell>

                  <Chip
                    label="Suspended"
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
                      Manage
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
              User Allocation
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
              User Allocation
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Tenant</strong></TableCell>
                    <TableCell><strong>Licensed Users</strong></TableCell>
                    <TableCell><strong>Active Users</strong></TableCell>
                    <TableCell><strong>Available</strong></TableCell>
                    <TableCell><strong>Utilization</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>ABC Services Pvt Ltd</TableCell>
                    <TableCell>1000</TableCell>
                    <TableCell>840</TableCell>
                    <TableCell>160</TableCell>

                    <TableCell>

                      <Chip
                        label="84%"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>TechNova Solutions</TableCell>
                    <TableCell>500</TableCell>
                    <TableCell>420</TableCell>
                    <TableCell>80</TableCell>

                    <TableCell>

                      <Chip
                        label="84%"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Prime Facility Care</TableCell>
                    <TableCell>250</TableCell>
                    <TableCell>175</TableCell>
                    <TableCell>75</TableCell>

                    <TableCell>

                      <Chip
                        label="70%"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Smart Utility Systems</TableCell>
                    <TableCell>100</TableCell>
                    <TableCell>62</TableCell>
                    <TableCell>38</TableCell>

                    <TableCell>

                      <Chip
                        label="62%"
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
              Tenant Usage Analytics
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
              Tenant Usage Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={tenantDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >

                  {tenantDistribution.map((_, index) => (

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

        {/* ==========================================
              Tenant Distribution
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
              Tenant Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={tenantDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {tenantDistribution.map((_, index) => (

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
              Tenant Performance Dashboard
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
              Tenant Performance Dashboard
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Tenant</strong></TableCell>
                    <TableCell><strong>System Uptime</strong></TableCell>
                    <TableCell><strong>API Requests</strong></TableCell>
                    <TableCell><strong>Storage Usage</strong></TableCell>
                    <TableCell><strong>Performance</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>ABC Services Pvt Ltd</TableCell>
                    <TableCell>99.99%</TableCell>
                    <TableCell>1.8M</TableCell>
                    <TableCell>1.8 TB</TableCell>

                    <TableCell>

                      <Chip
                        label="Excellent"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>TechNova Solutions</TableCell>
                    <TableCell>99.82%</TableCell>
                    <TableCell>960K</TableCell>
                    <TableCell>820 GB</TableCell>

                    <TableCell>

                      <Chip
                        label="Good"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Prime Facility Care</TableCell>
                    <TableCell>98.90%</TableCell>
                    <TableCell>410K</TableCell>
                    <TableCell>310 GB</TableCell>

                    <TableCell>

                      <Chip
                        label="Average"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Smart Utility Systems</TableCell>
                    <TableCell>97.40%</TableCell>
                    <TableCell>120K</TableCell>
                    <TableCell>95 GB</TableCell>

                    <TableCell>

                      <Chip
                        label="Needs Attention"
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
              Resource Utilization Metrics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                CPU Utilization
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                68%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Memory Usage
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                74%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Database Usage
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                81%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Network Traffic
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: "bold" }}
              >
                1.9 Gbps
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Tenant Activity Logs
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
              Tenant Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Tenant</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026 10:20 AM</TableCell>
                    <TableCell>ABC Services Pvt Ltd</TableCell>
                    <TableCell>User Account Created</TableCell>
                    <TableCell>Admin</TableCell>

                    <TableCell>

                      <Chip
                        label="Success"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>24 Jul 2026 09:15 AM</TableCell>
                    <TableCell>TechNova Solutions</TableCell>
                    <TableCell>Storage Upgraded</TableCell>
                    <TableCell>System</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026 05:10 PM</TableCell>
                    <TableCell>Prime Facility Care</TableCell>
                    <TableCell>Subscription Updated</TableCell>
                    <TableCell>Manager</TableCell>

                    <TableCell>

                      <Chip
                        label="NEW"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026 03:45 PM</TableCell>
                    <TableCell>Smart Utility Systems</TableCell>
                    <TableCell>Tenant Suspended</TableCell>
                    <TableCell>Super Admin</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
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
              Tenant Summary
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
              Tenant Summary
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
                    Active Tenants
                  </Typography>

                  <Typography variant="h5">
                    118
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Total Users
                  </Typography>

                  <Typography variant="h5">
                    4,860
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Storage Usage
                  </Typography>

                  <Typography variant="h5">
                    8.4 TB
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Tenant Activities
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
          Recent Tenant Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Tenant</strong></TableCell>
                <TableCell><strong>Performed By</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Tenant Created</TableCell>
                <TableCell>ABC Services Pvt Ltd</TableCell>
                <TableCell>Super Admin</TableCell>
                <TableCell>24 Jul 2026</TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Subscription Upgraded</TableCell>
                <TableCell>TechNova Solutions</TableCell>
                <TableCell>Admin</TableCell>
                <TableCell>24 Jul 2026</TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>User Roles Updated</TableCell>
                <TableCell>Prime Facility Care</TableCell>
                <TableCell>Manager</TableCell>
                <TableCell>23 Jul 2026</TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Storage Quota Modified</TableCell>
                <TableCell>Smart Utility Systems</TableCell>
                <TableCell>System</TableCell>
                <TableCell>23 Jul 2026</TableCell>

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
          Print Tenant Report
        </Button>

        <Button variant="contained">
          Export Tenant Report
        </Button>

      </Box>

    </Layout>
  );
}

export default MultiTenantManagement;