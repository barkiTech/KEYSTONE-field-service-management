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
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const complianceStats = [
  { title: "Compliance Score", value: "96%" },
  { title: "Active Regulations", value: "48" },
  { title: "Open Audits", value: "7" },
  { title: "Pending Actions", value: "12" },
];

const complianceAnalytics = [
  { month: "Jan", score: 88 },
  { month: "Feb", score: 90 },
  { month: "Mar", score: 91 },
  { month: "Apr", score: 93 },
  { month: "May", score: 95 },
  { month: "Jun", score: 96 },
];

function ComplianceRegulatoryManagement() {
  return (
    <Layout>

      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", mb: 3 }}
      >
        Compliance & Regulatory Management
      </Typography>

      <Grid container spacing={3}>

        {complianceStats.map((item) => (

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
                  sx={{ fontWeight: "bold", mt: 1 }}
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
              label="Search Compliance Record"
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
              <MenuItem value="Safety">Safety</MenuItem>
              <MenuItem value="Legal">Legal</MenuItem>
              <MenuItem value="Environmental">Environmental</MenuItem>
            </TextField>

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="Open"
            >
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="Closed">Closed</MenuItem>
              <MenuItem value="In Review">In Review</MenuItem>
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
              Compliance Records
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
          Compliance Records
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Record ID</strong></TableCell>
                <TableCell><strong>Regulation</strong></TableCell>
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Due Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>CMP-001</TableCell>
                <TableCell>Fire Safety</TableCell>
                <TableCell>Facilities</TableCell>
                <TableCell>30 Jul 2026</TableCell>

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
                      color="primary"
                      size="small"
                    >
                      Review
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>CMP-002</TableCell>
                <TableCell>Environmental Policy</TableCell>
                <TableCell>Operations</TableCell>
                <TableCell>05 Aug 2026</TableCell>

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
                      color="primary"
                      size="small"
                    >
                      Review
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>CMP-003</TableCell>
                <TableCell>Labour Regulation</TableCell>
                <TableCell>HR</TableCell>
                <TableCell>18 Aug 2026</TableCell>

                <TableCell>
                  <Chip
                    label="In Review"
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
                      color="primary"
                      size="small"
                    >
                      Review
                    </Button>

                  </Box>

                </TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </TableContainer>

      </Paper>

      {/* ==========================================
              Audit Management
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
              Audit Management
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Audit ID</strong></TableCell>
                    <TableCell><strong>Audit Type</strong></TableCell>
                    <TableCell><strong>Auditor</strong></TableCell>
                    <TableCell><strong>Schedule</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>AUD-001</TableCell>
                    <TableCell>Internal Audit</TableCell>
                    <TableCell>John Smith</TableCell>
                    <TableCell>28 Jul 2026</TableCell>

                    <TableCell>
                      <Chip
                        label="Scheduled"
                        color="primary"
                        size="small"
                      />
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>AUD-002</TableCell>
                    <TableCell>Safety Audit</TableCell>
                    <TableCell>Priya Sharma</TableCell>
                    <TableCell>02 Aug 2026</TableCell>

                    <TableCell>
                      <Chip
                        label="IN_PROGRESS"
                        color="warning"
                        size="small"
                      />
                    </TableCell>

                  </TableRow>

                  <TableRow hover>

                    <TableCell>AUD-003</TableCell>
                    <TableCell>External Audit</TableCell>
                    <TableCell>Michael Lee</TableCell>
                    <TableCell>10 Aug 2026</TableCell>

                    <TableCell>
                      <Chip
                        label="COMPLETED"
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
              Compliance Analytics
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
              Compliance Analytics
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={complianceAnalytics}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#1976d2"
                  fill="#90caf9"
                />

              </AreaChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Audit Dashboard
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
              Audit Dashboard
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
                    Total Audits
                  </Typography>

                  <Typography variant="h5">
                    48
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Completed
                  </Typography>

                  <Typography variant="h5">
                    39
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    In Progress
                  </Typography>

                  <Typography variant="h5">
                    7
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending
                  </Typography>

                  <Typography variant="h5">
                    2
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Regulatory Status Overview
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
          Regulatory Status Overview
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Regulation</strong></TableCell>
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Last Review</strong></TableCell>
                <TableCell><strong>Next Review</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Fire Safety</TableCell>
                <TableCell>Facilities</TableCell>
                <TableCell>15 Jul 2026</TableCell>
                <TableCell>15 Jan 2027</TableCell>

                <TableCell>

                  <Chip
                    label="Compliant"
                    color="success"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Environmental</TableCell>
                <TableCell>Operations</TableCell>
                <TableCell>01 Jul 2026</TableCell>
                <TableCell>01 Oct 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Review Due"
                    color="warning"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Labour Law</TableCell>
                <TableCell>HR</TableCell>
                <TableCell>20 Jun 2026</TableCell>
                <TableCell>20 Dec 2026</TableCell>

                <TableCell>

                  <Chip
                    label="In Review"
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
              Compliance Scorecards
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1, mb: 2 }}>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Compliance Score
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
                Audit Success
              </Typography>

              <Typography variant="h5">
                92%
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Regulations Met
              </Typography>

              <Typography variant="h5">
                48
              </Typography>

            </CardContent>

          </Card>

        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>

          <Card>

            <CardContent>

              <Typography color="text.secondary">
                Risk Level
              </Typography>

              <Typography variant="h5">
                Low
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      </Grid>
            {/* ==========================================
              Compliance Activity Logs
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
              Compliance Activity Logs
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Department</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>

                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>Internal Audit Completed</TableCell>
                    <TableCell>Facilities</TableCell>
                    <TableCell>Compliance Team</TableCell>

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
                    <TableCell>Policy Review</TableCell>
                    <TableCell>HR</TableCell>
                    <TableCell>Legal Team</TableCell>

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
                    <TableCell>Safety Inspection</TableCell>
                    <TableCell>Operations</TableCell>
                    <TableCell>Audit Team</TableCell>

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
              Compliance Summary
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
              Compliance Summary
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
                    Compliance Score
                  </Typography>

                  <Typography variant="h5">
                    96%
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Active Regulations
                  </Typography>

                  <Typography variant="h5">
                    48
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Open Audits
                  </Typography>

                  <Typography variant="h5">
                    7
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Pending Actions
                  </Typography>

                  <Typography variant="h5">
                    12
                  </Typography>

                </CardContent>

              </Card>

            </Box>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Recent Audit Activities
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
          Recent Audit Activities
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Audit</strong></TableCell>
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>Internal Audit</TableCell>
                <TableCell>Facilities</TableCell>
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

                <TableCell>Safety Audit</TableCell>
                <TableCell>Operations</TableCell>
                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="IN_PROGRESS"
                    color="warning"
                    size="small"
                  />

                </TableCell>

              </TableRow>

              <TableRow hover>

                <TableCell>Environmental Audit</TableCell>
                <TableCell>Environment</TableCell>
                <TableCell>22 Jul 2026</TableCell>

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
          Print Compliance Report
        </Button>

        <Button variant="contained">
          Export Compliance Report
        </Button>

      </Box>

    </Layout>
  );
}

export default ComplianceRegulatoryManagement;