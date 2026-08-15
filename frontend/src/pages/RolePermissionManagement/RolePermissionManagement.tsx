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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const roleStats = [
  {
    title: "Total Roles",
    value: "18",
  },
  {
    title: "Active Users",
    value: "524",
  },
  {
    title: "Permission Groups",
    value: "46",
  },
  {
    title: "Role Changes",
    value: "31",
  },
];

const monthlyRoleChanges = [
  { month: "Jan", changes: 12 },
  { month: "Feb", changes: 18 },
  { month: "Mar", changes: 15 },
  { month: "Apr", changes: 22 },
  { month: "May", changes: 27 },
  { month: "Jun", changes: 31 },
];

const roleDistribution = [
  {
    name: "Admin",
    value: 8,
  },
  {
    name: "Manager",
    value: 18,
  },
  {
    name: "Technician",
    value: 42,
  },
  {
    name: "Customer",
    value: 32,
  },
];

const COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function RolePermissionManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Role & Permission Management
      </Typography>

      <Grid container spacing={3}>

        {roleStats.map((item) => (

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
              label="Search Role"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Role Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="Manager">Manager</MenuItem>
              <MenuItem value="Technician">Technician</MenuItem>
              <MenuItem value="Customer">Customer</MenuItem>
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
              <MenuItem value="Inactive">Inactive</MenuItem>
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
              Add Role
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Role Management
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
          Role Management
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Role Name</strong></TableCell>
                <TableCell><strong>Description</strong></TableCell>
                <TableCell><strong>Users</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Updated On</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Administrator</TableCell>
                <TableCell>Complete system access</TableCell>
                <TableCell>8</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>24 Jul 2026</TableCell>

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
                      color="secondary"
                      size="small"
                    >
                      Assign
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

                <TableCell>Service Manager</TableCell>
                <TableCell>Manage work orders & teams</TableCell>
                <TableCell>22</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>23 Jul 2026</TableCell>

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
                      Assign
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

                <TableCell>Technician</TableCell>
                <TableCell>Execute assigned jobs</TableCell>
                <TableCell>154</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>22 Jul 2026</TableCell>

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
                      Assign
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

                <TableCell>Customer</TableCell>
                <TableCell>Portal access</TableCell>
                <TableCell>340</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>20 Jul 2026</TableCell>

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
                      Assign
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
              Permission Matrix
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
              Permission Matrix
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Permission</strong></TableCell>
                    <TableCell><strong>Admin</strong></TableCell>
                    <TableCell><strong>Manager</strong></TableCell>
                    <TableCell><strong>Technician</strong></TableCell>
                    <TableCell><strong>Customer</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Create Work Orders</TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Manage Users</TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Update Work Orders</TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>View Invoices</TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>System Settings</TableCell>
                    <TableCell><Chip label="Yes" color="success" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                    <TableCell><Chip label="No" color="error" size="small" /></TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              User Role Assignment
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
              User Role Assignment
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Email</strong></TableCell>
                    <TableCell><strong>Current Role</strong></TableCell>
                    <TableCell><strong>Department</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                    <TableCell><strong>Actions</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>John Carter</TableCell>
                    <TableCell>john@example.com</TableCell>
                    <TableCell>Administrator</TableCell>
                    <TableCell>IT</TableCell>

                    <TableCell>

                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>

                      <Button
                        variant="contained"
                        size="small"
                      >
                        Change Role
                      </Button>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Emma Wilson</TableCell>
                    <TableCell>emma@example.com</TableCell>
                    <TableCell>Manager</TableCell>
                    <TableCell>Operations</TableCell>

                    <TableCell>

                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>

                      <Button
                        variant="contained"
                        size="small"
                      >
                        Change Role
                      </Button>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>David Lee</TableCell>
                    <TableCell>david@example.com</TableCell>
                    <TableCell>Technician</TableCell>
                    <TableCell>Field Service</TableCell>

                    <TableCell>

                      <Chip
                        label="Inactive"
                        color="default"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>

                      <Button
                        variant="contained"
                        size="small"
                      >
                        Change Role
                      </Button>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Sophia Brown</TableCell>
                    <TableCell>sophia@example.com</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Client</TableCell>

                    <TableCell>

                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>

                      <Button
                        variant="contained"
                        size="small"
                      >
                        Change Role
                      </Button>

                    </TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Access Analytics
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
              Access Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyRoleChanges}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="changes"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Role Distribution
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
              Role Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={roleDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {roleDistribution.map((_, index) => (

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
              Permission Usage Dashboard
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Active Sessions
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                284
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Admin Access
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                18
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Permission Groups
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                46
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Failed Logins
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                9
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Permission Audit Logs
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
              Permission Audit Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>User</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Role</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>John Carter</TableCell>
                    <TableCell>Updated User Permissions</TableCell>
                    <TableCell>Administrator</TableCell>
                    <TableCell>
                      <Chip
                        label="Success"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Emma Wilson</TableCell>
                    <TableCell>Assigned Technician Role</TableCell>
                    <TableCell>Manager</TableCell>
                    <TableCell>
                      <Chip
                        label="Success"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>David Lee</TableCell>
                    <TableCell>Permission Update Failed</TableCell>
                    <TableCell>Technician</TableCell>
                    <TableCell>
                      <Chip
                        label="Failed"
                        color="error"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>Sophia Brown</TableCell>
                    <TableCell>Customer Access Granted</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>
                      <Chip
                        label="Success"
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

        {/* ==========================================
              Access Summary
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
              Access Summary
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
                    Active Roles
                  </Typography>

                  <Typography variant="h5">
                    18
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Permission Groups
                  </Typography>

                  <Typography variant="h5">
                    46
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Security Score
                  </Typography>

                  <Typography variant="h5">
                    96%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Role Changes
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
          Recent Role Changes
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Previous Role</strong></TableCell>
                <TableCell><strong>New Role</strong></TableCell>
                <TableCell><strong>Changed By</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>
                <TableCell>David Lee</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Technician</TableCell>
                <TableCell>Emma Wilson</TableCell>
                <TableCell>24 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>Olivia Smith</TableCell>
                <TableCell>Technician</TableCell>
                <TableCell>Manager</TableCell>
                <TableCell>John Carter</TableCell>
                <TableCell>23 Jul 2026</TableCell>
              </TableRow>

              <TableRow hover>
                <TableCell>James Clark</TableCell>
                <TableCell>Manager</TableCell>
                <TableCell>Administrator</TableCell>
                <TableCell>John Carter</TableCell>
                <TableCell>22 Jul 2026</TableCell>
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
          Print Access Report
        </Button>

        <Button variant="contained">
          Export Access Report
        </Button>

      </Box>

    </Layout>
  );
}

export default RolePermissionManagement;