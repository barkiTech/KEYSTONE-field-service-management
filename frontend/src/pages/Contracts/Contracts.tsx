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

import Layout from "../../components/Layout/Layout";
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

const stats = [
  {
    title: "Total Contracts",
    value: 185,
    color: "#1976d2",
  },
  {
    title: "Active Contracts",
    value: 162,
    color: "#2e7d32",
  },
  {
    title: "Expiring Soon",
    value: 15,
    color: "#ed6c02",
  },
  {
    title: "Expired",
    value: 8,
    color: "#d32f2f",
  },
];

const customers = [
  "All",
  "ABC Pvt Ltd",
  "Infosys",
  "Wipro",
  "TCS",
  "Accenture",
];

const renewalChartData = [
  { month: "Jan", renewals: 8 },
  { month: "Feb", renewals: 10 },
  { month: "Mar", renewals: 12 },
  { month: "Apr", renewals: 15 },
  { month: "May", renewals: 9 },
];

const contractStatusData = [
  {
    name: "Active",
    value: 162,
  },
  {
    name: "Expiring",
    value: 15,
  },
  {
    name: "Expired",
    value: 8,
  },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function Contracts() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Service Contracts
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
              label="Search Contract"
              placeholder="Search by Contract ID or Customer"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Customer"
              defaultValue="All"
            >

              {customers.map((customer) => (

                <MenuItem
                  key={customer}
                  value={customer}
                >
                  {customer}
                </MenuItem>

              ))}

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="SLA"
              defaultValue="All"
            >

              <MenuItem value="All">
                All
              </MenuItem>

              <MenuItem value="Gold">
                Gold
              </MenuItem>

              <MenuItem value="Silver">
                Silver
              </MenuItem>

              <MenuItem value="Bronze">
                Bronze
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
                Add Contract
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Contracts List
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
          Service Contracts
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Contract ID</strong></TableCell>

                <TableCell><strong>Customer</strong></TableCell>

                <TableCell><strong>Site</strong></TableCell>

                <TableCell><strong>Assets</strong></TableCell>

                <TableCell><strong>SLA</strong></TableCell>

                <TableCell><strong>Start Date</strong></TableCell>

                <TableCell><strong>End Date</strong></TableCell>

                <TableCell><strong>Value</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>CT-1001</TableCell>

                <TableCell>ABC Pvt Ltd</TableCell>

                <TableCell>Bangalore</TableCell>

                <TableCell>12 Assets</TableCell>

                <TableCell>

                  <Chip
                    label="Gold"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>01 Jan 2026</TableCell>

                <TableCell>31 Dec 2026</TableCell>

                <TableCell>₹12,50,000</TableCell>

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

                <TableCell>CT-1002</TableCell>

                <TableCell>Infosys</TableCell>

                <TableCell>Mysore</TableCell>

                <TableCell>8 Assets</TableCell>

                <TableCell>

                  <Chip
                    label="Silver"
                    color="primary"
                    size="small"
                  />

                </TableCell>

                <TableCell>15 Mar 2026</TableCell>

                <TableCell>14 Mar 2027</TableCell>

                <TableCell>₹8,40,000</TableCell>

                <TableCell>

                  <Chip
                    label="Expiring Soon"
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

                <TableCell>CT-1003</TableCell>

                <TableCell>Wipro</TableCell>

                <TableCell>Hyderabad</TableCell>

                <TableCell>15 Assets</TableCell>

                <TableCell>

                  <Chip
                    label="Gold"
                    color="warning"
                    size="small"
                  />

                </TableCell>

                <TableCell>01 Jun 2025</TableCell>

                <TableCell>31 May 2026</TableCell>

                <TableCell>₹15,20,000</TableCell>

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

                <TableCell>CT-1004</TableCell>

                <TableCell>TCS</TableCell>

                <TableCell>Pune</TableCell>

                <TableCell>10 Assets</TableCell>

                <TableCell>

                  <Chip
                    label="Bronze"
                    color="secondary"
                    size="small"
                  />

                </TableCell>

                <TableCell>10 Feb 2026</TableCell>

                <TableCell>09 Feb 2027</TableCell>

                <TableCell>₹5,75,000</TableCell>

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
              Contract Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Renewals */}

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
              Monthly Contract Renewals
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={renewalChartData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="renewals"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Contract Status */}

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
              Contract Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={contractStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {contractStatusData.map((_, index) => (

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
              Expiring Contracts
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
              Expiring Contracts
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Contract ID</strong></TableCell>

                    <TableCell><strong>Customer</strong></TableCell>

                    <TableCell><strong>End Date</strong></TableCell>

                    <TableCell><strong>Days Left</strong></TableCell>

                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>CT-1002</TableCell>

                    <TableCell>Infosys</TableCell>

                    <TableCell>14 Mar 2027</TableCell>

                    <TableCell>18</TableCell>

                    <TableCell>

                      <Chip
                        label="Renew Soon"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>CT-1005</TableCell>

                    <TableCell>Accenture</TableCell>

                    <TableCell>05 Aug 2026</TableCell>

                    <TableCell>7</TableCell>

                    <TableCell>

                      <Chip
                        label="Critical"
                        color="error"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>CT-1007</TableCell>

                    <TableCell>IBM</TableCell>

                    <TableCell>22 Sep 2026</TableCell>

                    <TableCell>45</TableCell>

                    <TableCell>

                      <Chip
                        label="Upcoming"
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

      </Grid>

      {/* ==========================================
              SLA Performance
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
              SLA Performance
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>SLA</strong></TableCell>

                    <TableCell><strong>Response Time</strong></TableCell>

                    <TableCell><strong>Resolution Time</strong></TableCell>

                    <TableCell><strong>Compliance</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Gold</TableCell>

                    <TableCell>2 Hours</TableCell>

                    <TableCell>8 Hours</TableCell>

                    <TableCell>
                      <Chip
                        label="99%"
                        color="success"
                        size="small"
                      />
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Silver</TableCell>

                    <TableCell>4 Hours</TableCell>

                    <TableCell>12 Hours</TableCell>

                    <TableCell>
                      <Chip
                        label="95%"
                        color="primary"
                        size="small"
                      />
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Bronze</TableCell>

                    <TableCell>8 Hours</TableCell>

                    <TableCell>24 Hours</TableCell>

                    <TableCell>
                      <Chip
                        label="90%"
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
              Recent Contract Activities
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
              Recent Contract Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>

                    <TableCell><strong>Contract</strong></TableCell>

                    <TableCell><strong>Activity</strong></TableCell>

                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>22 Jul 2026</TableCell>

                    <TableCell>CT-1001</TableCell>

                    <TableCell>Contract Renewed</TableCell>

                    <TableCell>Admin</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>21 Jul 2026</TableCell>

                    <TableCell>CT-1005</TableCell>

                    <TableCell>SLA Updated</TableCell>

                    <TableCell>Manager</TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>20 Jul 2026</TableCell>

                    <TableCell>CT-1003</TableCell>

                    <TableCell>Contract Expired</TableCell>

                    <TableCell>System</TableCell>

                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* Contract Summary */}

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
              Contract Summary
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
                    Total Contract Value
                  </Typography>

                  <Typography variant="h5">
                    ₹4,82,50,000
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Renewals This Month
                  </Typography>

                  <Typography variant="h5">
                    15
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    SLA Compliance
                  </Typography>

                  <Typography variant="h5">
                    97%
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
          Print Contracts
        </Button>

        <Button variant="contained">
          Export Contract Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Contracts;