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
  { title: "Carbon Emissions", value: "145 tCO₂" },
  { title: "Energy Consumption", value: "2.8 GWh" },
  { title: "Water Usage", value: "620 KL" },
  { title: "Waste Recycled", value: "78%" },
];

const sustainabilityAnalytics = [
  { month: "Jan", value: 62 },
  { month: "Feb", value: 66 },
  { month: "Mar", value: 70 },
  { month: "Apr", value: 73 },
  { month: "May", value: 76 },
  { month: "Jun", value: 78 },
];

function SustainabilityEnvironmentalManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Sustainability & Environmental Management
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
              label="Search Facility"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Category"
              defaultValue="All"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="Energy">Energy</MenuItem>
              <MenuItem value="Water">Water</MenuItem>
              <MenuItem value="Waste">Waste</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="Active"
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Monitoring">Monitoring</MenuItem>
              <MenuItem value="COMPLETED">COMPLETED</MenuItem>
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
              Environmental Records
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
          Environmental Records
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Record ID</strong></TableCell>
                <TableCell><strong>Facility</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Measurement</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>ENV-001</TableCell>
                <TableCell>Main Building</TableCell>
                <TableCell>Energy</TableCell>
                <TableCell>520 kWh</TableCell>

                <TableCell>

                  <Chip
                    label="Normal"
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
                      Monitor
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>ENV-002</TableCell>
                <TableCell>Warehouse</TableCell>
                <TableCell>Water</TableCell>
                <TableCell>220 KL</TableCell>

                <TableCell>

                  <Chip
                    label="Monitoring"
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
                      Monitor
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>ENV-003</TableCell>
                <TableCell>Production Unit</TableCell>
                <TableCell>Emissions</TableCell>
                <TableCell>145 tCO₂</TableCell>

                <TableCell>

                  <Chip
                    label="Critical"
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
                      color="success"
                      size="small"
                    >
                      Monitor
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Waste Management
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
              Waste Management
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Waste Type</strong></TableCell>
                    <TableCell><strong>Quantity</strong></TableCell>
                    <TableCell><strong>Recycled</strong></TableCell>
                    <TableCell><strong>Disposal Method</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>Plastic</TableCell>
                    <TableCell>2.5 Tons</TableCell>
                    <TableCell>85%</TableCell>
                    <TableCell>Recycling Plant</TableCell>

                    <TableCell>

                      <Chip
                        label="COMPLETED"
                        color="success"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Paper</TableCell>
                    <TableCell>1.8 Tons</TableCell>
                    <TableCell>92%</TableCell>
                    <TableCell>Recycling Plant</TableCell>

                    <TableCell>

                      <Chip
                        label="Processing"
                        color="warning"
                        size="small"
                      />

                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>Electronic Waste</TableCell>
                    <TableCell>450 kg</TableCell>
                    <TableCell>70%</TableCell>
                    <TableCell>Authorized Vendor</TableCell>

                    <TableCell>

                      <Chip
                        label="Scheduled"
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
              Sustainability Analytics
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
              Sustainability Analytics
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
                  dataKey="value"
                  stroke="#2e7d32"
                  fill="#a5d6a7"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Carbon Emission Dashboard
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
              Carbon Emission Dashboard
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
                    Current Emissions
                  </Typography>

                  <Typography variant="h5">
                    145 tCO₂
                  </Typography>

                </CardContent>
              </Card>

              <Card>
                <CardContent>

                  <Typography color="text.secondary">
                    Monthly Reduction
                  </Typography>

                  <Typography variant="h5">
                    8%
                  </Typography>

                </CardContent>
              </Card>

              <Card>
                <CardContent>

                  <Typography color="text.secondary">
                    Carbon Offset
                  </Typography>

                  <Typography variant="h5">
                    62 tCO₂
                  </Typography>

                </CardContent>
              </Card>

              <Card>
                <CardContent>

                  <Typography color="text.secondary">
                    Annual Target
                  </Typography>

                  <Typography variant="h5">
                    120 tCO₂
                  </Typography>

                </CardContent>
              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Water Consumption Overview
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
          Water Consumption Overview
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Facility</strong></TableCell>
                <TableCell><strong>Consumption (KL)</strong></TableCell>
                <TableCell><strong>Target</strong></TableCell>
                <TableCell><strong>Variance</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Main Building</TableCell>
                <TableCell>220</TableCell>
                <TableCell>250</TableCell>
                <TableCell>-30</TableCell>

                <TableCell>

                  <Chip
                    label="Efficient"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Warehouse</TableCell>
                <TableCell>180</TableCell>
                <TableCell>170</TableCell>
                <TableCell>+10</TableCell>

                <TableCell>

                  <Chip
                    label="High Usage"
                    color="warning"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Production Unit</TableCell>
                <TableCell>220</TableCell>
                <TableCell>200</TableCell>
                <TableCell>+20</TableCell>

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

      {/* ==========================================
              Recycling Performance Metrics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1, mb: 2 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Recycling Rate
              </Typography>

              <Typography variant="h5">
                78%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Waste Reused
              </Typography>

              <Typography variant="h5">
                64%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Compost Generated
              </Typography>

              <Typography variant="h5">
                18 Tons
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Green Score
              </Typography>

              <Typography variant="h5">
                92%
              </Typography>

            </CardContent>

          </Card>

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
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Location</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Energy Audit Completed</TableCell>
                    <TableCell>Main Building</TableCell>
                    <TableCell>Energy Team</TableCell>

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
                    <TableCell>Water Quality Inspection</TableCell>
                    <TableCell>Warehouse</TableCell>
                    <TableCell>Environment Team</TableCell>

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
                    <TableCell>Waste Collection</TableCell>
                    <TableCell>Production Unit</TableCell>
                    <TableCell>Operations</TableCell>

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
              Environmental Summary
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
              Environmental Summary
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
                    Carbon Emissions
                  </Typography>

                  <Typography variant="h5">
                    145 tCO₂
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Energy Usage
                  </Typography>

                  <Typography variant="h5">
                    2.8 GWh
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Water Usage
                  </Typography>

                  <Typography variant="h5">
                    620 KL
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Recycling Rate
                  </Typography>

                  <Typography variant="h5">
                    78%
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
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Tree Plantation Drive</TableCell>
                <TableCell>CSR</TableCell>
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

                <TableCell>Solar Panel Maintenance</TableCell>
                <TableCell>Maintenance</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Scheduled"
                    color="primary"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Waste Segregation Audit</TableCell>
                <TableCell>Operations</TableCell>
                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="IN_PROGRESS"
                    color="warning"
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
          Print Sustainability Report
        </Button>

        <Button variant="contained">
          Export Sustainability Report
        </Button>

      </Box>

    </Layout>
  );
}

export default SustainabilityEnvironmentalManagement;