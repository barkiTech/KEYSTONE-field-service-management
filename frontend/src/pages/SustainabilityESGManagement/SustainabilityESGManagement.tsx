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

const sustainabilityStats = [
  {
    title: "Carbon Emissions",
    value: "125 T",
  },
  {
    title: "Energy Consumption",
    value: "18.6 MWh",
  },
  {
    title: "Water Usage",
    value: "52 KL",
  },
  {
    title: "ESG Score",
    value: "92%",
  },
];

const sustainabilityAnalytics = [
  {
    month: "Jan",
    score: 72,
  },
  {
    month: "Feb",
    score: 75,
  },
  {
    month: "Mar",
    score: 79,
  },
  {
    month: "Apr",
    score: 84,
  },
  {
    month: "May",
    score: 88,
  },
  {
    month: "Jun",
    score: 92,
  },
];

function SustainabilityESGManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Sustainability & ESG Management
      </Typography>

      <Grid container spacing={3}>

        {sustainabilityStats.map((item) => (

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
              label="Search Sustainability Record"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Category"
              defaultValue="All"
            >
              <MenuItem value="All">
                All Categories
              </MenuItem>
              <MenuItem value="Energy">
                Energy
              </MenuItem>
              <MenuItem value="Water">
                Water
              </MenuItem>
              <MenuItem value="Waste">
                Waste
              </MenuItem>
              <MenuItem value="Carbon">
                Carbon
              </MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Reporting Period"
              defaultValue="Monthly"
            >
              <MenuItem value="Monthly">
                Monthly
              </MenuItem>
              <MenuItem value="Quarterly">
                Quarterly
              </MenuItem>
              <MenuItem value="Yearly">
                Yearly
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
              Add Record
            </Button>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Sustainability Records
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
          Sustainability Records
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Record ID</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Metric</strong></TableCell>
                <TableCell><strong>Reporting Period</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>ESG-001</TableCell>
                <TableCell>Energy</TableCell>
                <TableCell>18.6 MWh</TableCell>
                <TableCell>June 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Submitted"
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
                      Audit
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

                <TableCell>ESG-002</TableCell>
                <TableCell>Water</TableCell>
                <TableCell>52 KL</TableCell>
                <TableCell>June 2026</TableCell>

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
                      color="info"
                      size="small"
                    >
                      Audit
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

                <TableCell>ESG-003</TableCell>
                <TableCell>Carbon</TableCell>
                <TableCell>125 T</TableCell>
                <TableCell>June 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Verified"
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
                      color="info"
                      size="small"
                    >
                      Audit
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
              ESG Compliance Tracking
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
              ESG Compliance Tracking
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Standard</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Compliance</strong></TableCell>
                    <TableCell><strong>Last Audit</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                    <TableCell><strong>Actions</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>ISO 14001</TableCell>
                    <TableCell>Environment</TableCell>
                    <TableCell>98%</TableCell>
                    <TableCell>18 Jun 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="Compliant"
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
                          color="success"
                          size="small"
                        >
                          Review
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Archive
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>GRI</TableCell>
                    <TableCell>Governance</TableCell>
                    <TableCell>94%</TableCell>
                    <TableCell>15 Jun 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="Review"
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
                          Review
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Archive
                        </Button>

                      </Box>

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>BRSR</TableCell>
                    <TableCell>Social</TableCell>
                    <TableCell>96%</TableCell>
                    <TableCell>12 Jun 2026</TableCell>

                    <TableCell>

                      <Chip
                        label="Compliant"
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
                          Review
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                        >
                          Archive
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
              Carbon Emission Analytics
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
              Carbon Emission Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={sustainabilityAnalytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#2e7d32"
                  fill="#a5d6a7"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Energy & Water Consumption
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
              Energy & Water Consumption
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
                    Energy Usage
                  </Typography>

                  <Typography variant="h5">
                    18.6 MWh
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Water Usage
                  </Typography>

                  <Typography variant="h5">
                    52 KL
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Renewable Energy
                  </Typography>

                  <Typography variant="h5">
                    41%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Energy Saving
                  </Typography>

                  <Typography variant="h5">
                    14%
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Waste Management Overview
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
              Waste Management Overview
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Waste Type</strong></TableCell>
                    <TableCell><strong>Generated</strong></TableCell>
                    <TableCell><strong>Recycled</strong></TableCell>
                    <TableCell><strong>Disposed</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Paper Waste</TableCell>
                    <TableCell>420 kg</TableCell>
                    <TableCell>390 kg</TableCell>
                    <TableCell>30 kg</TableCell>

                    <TableCell>

                      <Chip
                        label="Excellent"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Plastic Waste</TableCell>
                    <TableCell>180 kg</TableCell>
                    <TableCell>145 kg</TableCell>
                    <TableCell>35 kg</TableCell>

                    <TableCell>

                      <Chip
                        label="Good"
                        color="primary"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>E-Waste</TableCell>
                    <TableCell>62 kg</TableCell>
                    <TableCell>54 kg</TableCell>
                    <TableCell>8 kg</TableCell>

                    <TableCell>

                      <Chip
                        label="Compliant"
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
              Sustainability Activity Logs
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
              Sustainability Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Energy</TableCell>
                    <TableCell>Monthly Energy Audit</TableCell>
                    <TableCell>ESG Team</TableCell>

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
                    <TableCell>Water</TableCell>
                    <TableCell>Water Usage Review</TableCell>
                    <TableCell>Operations</TableCell>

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
                    <TableCell>Carbon</TableCell>
                    <TableCell>Carbon Emission Assessment</TableCell>
                    <TableCell>Compliance Team</TableCell>

                    <TableCell>

                      <Chip
                        label="Verified"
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
              ESG Summary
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
              ESG Summary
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
                    ESG Score
                  </Typography>

                  <Typography variant="h5">
                    92%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Carbon Emissions
                  </Typography>

                  <Typography variant="h5">
                    125 T
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Renewable Energy
                  </Typography>

                  <Typography variant="h5">
                    41%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Compliance Rate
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
              Recent Sustainability Activities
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
          Recent Sustainability Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Activity</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Energy Audit Completed</TableCell>
                <TableCell>Energy</TableCell>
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

                <TableCell>Water Consumption Review</TableCell>
                <TableCell>Water</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Reviewed"
                    color="primary"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Waste Recycling Report</TableCell>
                <TableCell>Waste</TableCell>
                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Submitted"
                    color="info"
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
          Print ESG Report
        </Button>

        <Button variant="contained">
          Export ESG Report
        </Button>

      </Box>

    </Layout>
  );
}

export default SustainabilityESGManagement;