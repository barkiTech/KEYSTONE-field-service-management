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
    title: "Total Quotations",
    value: 248,
    color: "#1976d2",
  },
  {
    title: "Approved",
    value: 162,
    color: "#2e7d32",
  },
  {
    title: "NEW",
    value: 58,
    color: "#ed6c02",
  },
  {
    title: "Rejected",
    value: 28,
    color: "#d32f2f",
  },
];

const quotationStatus = [
  "All",
  "Approved",
  "NEW",
  "Rejected",
  "Expired",
];

const monthlyQuotationData = [
  { month: "Jan", quotations: 28 },
  { month: "Feb", quotations: 34 },
  { month: "Mar", quotations: 42 },
  { month: "Apr", quotations: 38 },
  { month: "May", quotations: 45 },
];

const quotationStatusData = [
  { name: "Approved", value: 162 },
  { name: "NEW", value: 58 },
  { name: "Rejected", value: 28 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function Quotations() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Quotations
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
              label="Search Quotation"
              placeholder="Quotation ID / Customer"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="All"
            >

              {quotationStatus.map((status) => (

                <MenuItem
                  key={status}
                  value={status}
                >
                  {status}
                </MenuItem>

              ))}

            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Validity"
              defaultValue="All"
            >

              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Valid">Valid</MenuItem>
              <MenuItem value="Expired">Expired</MenuItem>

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
                New Quotation
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Quotation Register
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
          Quotation Register
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Quotation ID</strong></TableCell>

                <TableCell><strong>Customer</strong></TableCell>

                <TableCell><strong>Sales Executive</strong></TableCell>

                <TableCell><strong>Amount</strong></TableCell>

                <TableCell><strong>Valid Till</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>QT-1001</TableCell>

                <TableCell>ABC Industries</TableCell>

                <TableCell>Rahul Sharma</TableCell>

                <TableCell>₹2,45,000</TableCell>

                <TableCell>30 Jul 2026</TableCell>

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
                      color="info"
                      size="small"
                    >
                      PDF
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

                <TableCell>QT-1002</TableCell>

                <TableCell>Global Telecom</TableCell>

                <TableCell>Anita Rao</TableCell>

                <TableCell>₹1,18,500</TableCell>

                <TableCell>28 Jul 2026</TableCell>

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
                      color="info"
                      size="small"
                    >
                      PDF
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

                <TableCell>QT-1003</TableCell>

                <TableCell>Prime Solutions</TableCell>

                <TableCell>Suresh Kumar</TableCell>

                <TableCell>₹3,62,000</TableCell>

                <TableCell>25 Jul 2026</TableCell>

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
                      color="info"
                      size="small"
                    >
                      PDF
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

                <TableCell>QT-1004</TableCell>

                <TableCell>Tech Components Ltd</TableCell>

                <TableCell>Priya Nair</TableCell>

                <TableCell>₹86,750</TableCell>

                <TableCell>20 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Expired"
                    color="default"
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
                      PDF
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
              Quotation Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Monthly Quotation Analytics */}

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
              Monthly Quotation Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyQuotationData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="quotations"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Quotation Status Distribution */}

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
              Quotation Status
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={quotationStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {quotationStatusData.map((_, index) => (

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
              Customer-wise Quotation Summary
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
              Customer-wise Quotation Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Customer</strong></TableCell>
                    <TableCell><strong>Quotations</strong></TableCell>
                    <TableCell><strong>Total Value</strong></TableCell>
                    <TableCell><strong>Approved</strong></TableCell>
                    <TableCell><strong>NEW</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>ABC Industries</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>₹18.45 L</TableCell>
                    <TableCell>15</TableCell>
                    <TableCell>3</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Global Telecom</TableCell>
                    <TableCell>12</TableCell>
                    <TableCell>₹11.82 L</TableCell>
                    <TableCell>9</TableCell>
                    <TableCell>3</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Prime Solutions</TableCell>
                    <TableCell>15</TableCell>
                    <TableCell>₹15.68 L</TableCell>
                    <TableCell>11</TableCell>
                    <TableCell>4</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Tech Components Ltd</TableCell>
                    <TableCell>10</TableCell>
                    <TableCell>₹8.74 L</TableCell>
                    <TableCell>7</TableCell>
                    <TableCell>3</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Quotation Conversion Rate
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
              Quotation Conversion Rate
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Month</strong></TableCell>
                    <TableCell><strong>Quotations Sent</strong></TableCell>
                    <TableCell><strong>Approved</strong></TableCell>
                    <TableCell><strong>Rejected</strong></TableCell>
                    <TableCell><strong>Conversion Rate</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>January</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>10</TableCell>
                    <TableCell>64.3%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>February</TableCell>
                    <TableCell>34</TableCell>
                    <TableCell>23</TableCell>
                    <TableCell>11</TableCell>
                    <TableCell>67.6%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>March</TableCell>
                    <TableCell>42</TableCell>
                    <TableCell>29</TableCell>
                    <TableCell>13</TableCell>
                    <TableCell>69.0%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>April</TableCell>
                    <TableCell>38</TableCell>
                    <TableCell>26</TableCell>
                    <TableCell>12</TableCell>
                    <TableCell>68.4%</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>May</TableCell>
                    <TableCell>45</TableCell>
                    <TableCell>33</TableCell>
                    <TableCell>12</TableCell>
                    <TableCell>73.3%</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Quotation Activities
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
              Recent Quotation Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Quotation ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>QT-1001</TableCell>
                    <TableCell>Quotation approved by customer</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>QT-1002</TableCell>
                    <TableCell>Quotation emailed to customer</TableCell>
                    <TableCell>Anita Rao</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>QT-1003</TableCell>
                    <TableCell>Quotation revised with discount</TableCell>
                    <TableCell>Suresh Kumar</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>QT-1004</TableCell>
                    <TableCell>Quotation expired automatically</TableCell>
                    <TableCell>System</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Quotation Summary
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
              Quotation Summary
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
                    Total Quotation Value
                  </Typography>

                  <Typography variant="h5">
                    ₹54.69 L
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Conversion Rate
                  </Typography>

                  <Typography variant="h5">
                    68.9%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Quotations
                  </Typography>

                  <Typography variant="h5">
                    58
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
          Print Quotation Report
        </Button>

        <Button variant="contained">
          Export Quotation Report
        </Button>

      </Box>

    </Layout>
  );
}

export default Quotations;