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

const communicationStats = [
  {
    title: "Emails Sent",
    value: "18,452",
  },
  {
    title: "SMS Sent",
    value: "9,386",
  },
  {
    title: "Delivery Rate",
    value: "98.7%",
  },
  {
    title: "Failed Messages",
    value: "73",
  },
];

const monthlyMessages = [
  { month: "Jan", emails: 2200 },
  { month: "Feb", emails: 2450 },
  { month: "Mar", emails: 2700 },
  { month: "Apr", emails: 2950 },
  { month: "May", emails: 3180 },
  { month: "Jun", emails: 3400 },
];

const messageDistribution = [
  {
    name: "Email",
    value: 65,
  },
  {
    name: "SMS",
    value: 35,
  },
];

const COLORS = [
  "#1976d2",
  "#2e7d32",
];

function EmailSMSCenter() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Email & SMS Center
      </Typography>

      <Grid container spacing={3}>

        {communicationStats.map((item) => (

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
              label="Search Campaign"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Communication Type"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Email">Email</MenuItem>
              <MenuItem value="SMS">SMS</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Delivery Status"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Delivered">Delivered</MenuItem>
              <MenuItem value="NEW">NEW</MenuItem>
              <MenuItem value="Failed">Failed</MenuItem>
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
              New Campaign
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Email & SMS Templates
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
          Email & SMS Templates
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Template Name</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Last Updated</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Welcome Email</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Customer</TableCell>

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
                      Send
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

                <TableCell>Appointment Reminder</TableCell>
                <TableCell>SMS</TableCell>
                <TableCell>Service</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>23 Jul 2026</TableCell>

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
                      Send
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

                <TableCell>Invoice Notification</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Billing</TableCell>

                <TableCell>

                  <Chip
                    label="Draft"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>22 Jul 2026</TableCell>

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
                      Send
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

                <TableCell>Maintenance Alert</TableCell>
                <TableCell>SMS</TableCell>
                <TableCell>Maintenance</TableCell>

                <TableCell>

                  <Chip
                    label="Active"
                    color="success"
                    size="small"
                  />

                </TableCell>

                <TableCell>21 Jul 2026</TableCell>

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
                      Send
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
              Recipient Management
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
              Recipient Management
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Recipient Group</strong></TableCell>
                    <TableCell><strong>Type</strong></TableCell>
                    <TableCell><strong>Members</strong></TableCell>
                    <TableCell><strong>Last Campaign</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Premium Customers</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>1,245</TableCell>
                    <TableCell>Welcome Campaign</TableCell>
                    <TableCell>
                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Field Technicians</TableCell>
                    <TableCell>SMS</TableCell>
                    <TableCell>128</TableCell>
                    <TableCell>Shift Reminder</TableCell>
                    <TableCell>
                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Vendors</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>82</TableCell>
                    <TableCell>Purchase Update</TableCell>
                    <TableCell>
                      <Chip
                        label="Inactive"
                        color="default"
                        size="small"
                      />
                    </TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>New Customers</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>436</TableCell>
                    <TableCell>Onboarding Mail</TableCell>
                    <TableCell>
                      <Chip
                        label="Active"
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
              Delivery Analytics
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
              Delivery Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyMessages}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="emails"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Communication Distribution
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
              Communication Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={messageDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {messageDistribution.map((_, index) => (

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
              Message History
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
              Message History
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Message ID</strong></TableCell>
                    <TableCell><strong>Campaign</strong></TableCell>
                    <TableCell><strong>Type</strong></TableCell>
                    <TableCell><strong>Recipient</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                    <TableCell><strong>Sent On</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>MSG-1001</TableCell>
                    <TableCell>Welcome Campaign</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>john@example.com</TableCell>

                    <TableCell>

                      <Chip
                        label="Delivered"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 09:10 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>MSG-1002</TableCell>
                    <TableCell>Appointment Reminder</TableCell>
                    <TableCell>SMS</TableCell>
                    <TableCell>+91 9876543210</TableCell>

                    <TableCell>

                      <Chip
                        label="Delivered"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 10:25 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>MSG-1003</TableCell>
                    <TableCell>Invoice Notification</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>emma@example.com</TableCell>

                    <TableCell>

                      <Chip
                        label="NEW"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 11:00 AM</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>MSG-1004</TableCell>
                    <TableCell>Maintenance Alert</TableCell>
                    <TableCell>SMS</TableCell>
                    <TableCell>+91 9988776655</TableCell>

                    <TableCell>

                      <Chip
                        label="Failed"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                    <TableCell>24 Jul 2026 11:35 AM</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Campaign Performance Dashboard
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Delivery Rate
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                98.7%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Open Rate
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                76%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Click Rate
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                42%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Failed Messages
              </Typography>

              <Typography
                variant="h4"
                sx={{
                  fontWeight: "bold",
                }}
              >
                73
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Communication Activities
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
              Recent Communication Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Channel</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Welcome Email Campaign Sent</TableCell>
                    <TableCell>Email</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Appointment Reminder Delivered</TableCell>
                    <TableCell>SMS</TableCell>

                    <TableCell>

                      <Chip
                        label="Delivered"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Invoice Email Queued</TableCell>
                    <TableCell>Email</TableCell>

                    <TableCell>

                      <Chip
                        label="NEW"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>Maintenance SMS Failed</TableCell>
                    <TableCell>SMS</TableCell>

                    <TableCell>

                      <Chip
                        label="Failed"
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
              Communication Summary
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
              Communication Summary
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
                    Overall Delivery
                  </Typography>

                  <Typography variant="h5">
                    Excellent
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Delivery Success
                  </Typography>

                  <Typography variant="h5">
                    98.7%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Campaigns
                  </Typography>

                  <Typography variant="h5">
                    24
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
          Print Communication Report
        </Button>

        <Button variant="contained">
          Export Communication Report
        </Button>

      </Box>

    </Layout>
  );
}

export default EmailSMSCenter;