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
    title: "Total Articles",
    value: 486,
    color: "#1976d2",
  },
  {
    title: "Published",
    value: 438,
    color: "#2e7d32",
  },
  {
    title: "Drafts",
    value: 32,
    color: "#ed6c02",
  },
  {
    title: "Archived",
    value: 16,
    color: "#d32f2f",
  },
];

const categories = [
  "All",
  "Installation",
  "Maintenance",
  "Troubleshooting",
  "Safety",
  "Warranty",
];

const monthlyArticleData = [
  { month: "Jan", articles: 48 },
  { month: "Feb", articles: 56 },
  { month: "Mar", articles: 63 },
  { month: "Apr", articles: 58 },
  { month: "May", articles: 71 },
];

const articleStatusData = [
  { name: "Published", value: 438 },
  { name: "Drafts", value: 32 },
  { name: "Archived", value: 16 },
];

const COLORS = [
  "#2e7d32",
  "#ed6c02",
  "#d32f2f",
];

function KnowledgeBase() {

  return (

    <Layout>

      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        Knowledge Base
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
              label="Search Articles"
              placeholder="Title / Keyword / Author"
            />

          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>

            <TextField
              select
              fullWidth
              label="Category"
              defaultValue="All"
            >

              {categories.map((category) => (

                <MenuItem
                  key={category}
                  value={category}
                >
                  {category}
                </MenuItem>

              ))}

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
              <MenuItem value="Published">Published</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
              <MenuItem value="Archived">Archived</MenuItem>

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
                New Article
              </Button>

            </Box>

          </Grid>

        </Grid>

      </Paper>
            {/* ==========================================
              Articles Repository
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
          Articles Repository
        </Typography>

        <TableContainer>

          <Table>

            <TableHead>

              <TableRow>

                <TableCell><strong>Article ID</strong></TableCell>

                <TableCell><strong>Article Title</strong></TableCell>

                <TableCell><strong>Category</strong></TableCell>

                <TableCell><strong>Author</strong></TableCell>

                <TableCell><strong>Last Updated</strong></TableCell>

                <TableCell><strong>Status</strong></TableCell>

                <TableCell><strong>Actions</strong></TableCell>

              </TableRow>

            </TableHead>

            <TableBody>

              <TableRow hover>

                <TableCell>KB-1001</TableCell>

                <TableCell>Installing Smart Energy Meter</TableCell>

                <TableCell>Installation</TableCell>

                <TableCell>Rahul Sharma</TableCell>

                <TableCell>24 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Published"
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
                      color="success"
                      size="small"
                    >
                      Publish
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

                <TableCell>KB-1002</TableCell>

                <TableCell>Routine HVAC Maintenance Guide</TableCell>

                <TableCell>Maintenance</TableCell>

                <TableCell>Anita Rao</TableCell>

                <TableCell>23 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Draft"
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
                      Publish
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

                <TableCell>KB-1003</TableCell>

                <TableCell>Troubleshooting Network Gateway</TableCell>

                <TableCell>Troubleshooting</TableCell>

                <TableCell>Suresh Kumar</TableCell>

                <TableCell>22 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Published"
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
                      Publish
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

                <TableCell>KB-1004</TableCell>

                <TableCell>Electrical Safety Checklist</TableCell>

                <TableCell>Safety</TableCell>

                <TableCell>Priya Nair</TableCell>

                <TableCell>21 Jul 2026</TableCell>

                <TableCell>

                  <Chip
                    label="Archived"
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
                      color="success"
                      size="small"
                    >
                      Publish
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
              Article Usage Analytics
      ========================================== */}

      <Grid container spacing={3} sx={{ mt: 1 }}>

        {/* Article Usage Analytics */}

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
              Monthly Article Usage
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart data={monthlyArticleData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="articles"
                  fill="#1976d2"
                  radius={[8, 8, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </Paper>

        </Grid>

        {/* Article Status Distribution */}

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
              Article Status Distribution
            </Typography>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <PieChart>

                <Pie
                  data={articleStatusData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >

                  {articleStatusData.map((_, index) => (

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
              Popular Articles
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
              Popular Articles
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Article</strong></TableCell>
                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Views</strong></TableCell>
                    <TableCell><strong>Helpful Votes</strong></TableCell>
                    <TableCell><strong>Rating</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Installing Smart Energy Meter</TableCell>
                    <TableCell>Installation</TableCell>
                    <TableCell>4,520</TableCell>
                    <TableCell>1,248</TableCell>
                    <TableCell>4.9 / 5</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Routine HVAC Maintenance Guide</TableCell>
                    <TableCell>Maintenance</TableCell>
                    <TableCell>3,984</TableCell>
                    <TableCell>1,087</TableCell>
                    <TableCell>4.8 / 5</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Troubleshooting Network Gateway</TableCell>
                    <TableCell>Troubleshooting</TableCell>
                    <TableCell>3,456</TableCell>
                    <TableCell>956</TableCell>
                    <TableCell>4.7 / 5</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Electrical Safety Checklist</TableCell>
                    <TableCell>Safety</TableCell>
                    <TableCell>2,945</TableCell>
                    <TableCell>812</TableCell>
                    <TableCell>4.8 / 5</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>

      {/* ==========================================
              Category-wise Knowledge Summary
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
              Category-wise Knowledge Summary
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Category</strong></TableCell>
                    <TableCell><strong>Total Articles</strong></TableCell>
                    <TableCell><strong>Published</strong></TableCell>
                    <TableCell><strong>Drafts</strong></TableCell>
                    <TableCell><strong>Total Views</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>Installation</TableCell>
                    <TableCell>102</TableCell>
                    <TableCell>95</TableCell>
                    <TableCell>7</TableCell>
                    <TableCell>25,460</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Maintenance</TableCell>
                    <TableCell>118</TableCell>
                    <TableCell>109</TableCell>
                    <TableCell>9</TableCell>
                    <TableCell>29,874</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Troubleshooting</TableCell>
                    <TableCell>96</TableCell>
                    <TableCell>88</TableCell>
                    <TableCell>8</TableCell>
                    <TableCell>21,930</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Safety</TableCell>
                    <TableCell>82</TableCell>
                    <TableCell>75</TableCell>
                    <TableCell>7</TableCell>
                    <TableCell>18,642</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>Warranty</TableCell>
                    <TableCell>88</TableCell>
                    <TableCell>71</TableCell>
                    <TableCell>17</TableCell>
                    <TableCell>16,780</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

      </Grid>
            {/* ==========================================
              Recent Knowledge Base Activities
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
              Recent Knowledge Base Activities
            </Typography>

            <TableContainer>

              <Table>

                <TableHead>

                  <TableRow>

                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Article ID</strong></TableCell>
                    <TableCell><strong>Activity</strong></TableCell>
                    <TableCell><strong>Performed By</strong></TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  <TableRow hover>
                    <TableCell>24 Jul 2026</TableCell>
                    <TableCell>KB-1001</TableCell>
                    <TableCell>New installation guide published</TableCell>
                    <TableCell>Rahul Sharma</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>23 Jul 2026</TableCell>
                    <TableCell>KB-1002</TableCell>
                    <TableCell>Maintenance article updated</TableCell>
                    <TableCell>Anita Rao</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>22 Jul 2026</TableCell>
                    <TableCell>KB-1003</TableCell>
                    <TableCell>Troubleshooting guide reviewed</TableCell>
                    <TableCell>Suresh Kumar</TableCell>
                  </TableRow>

                  <TableRow hover>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>KB-1004</TableCell>
                    <TableCell>Safety checklist archived</TableCell>
                    <TableCell>Priya Nair</TableCell>
                  </TableRow>

                </TableBody>

              </Table>

            </TableContainer>

          </Paper>

        </Grid>

        {/* ==========================================
              Knowledge Base Summary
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
              Knowledge Base Summary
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
                    Total Article Views
                  </Typography>

                  <Typography variant="h5">
                    1,24,860
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Average Article Rating
                  </Typography>

                  <Typography variant="h5">
                    4.8 / 5
                  </Typography>

                </CardContent>

              </Card>

              <Card>

                <CardContent>

                  <Typography color="text.secondary">
                    Knowledge Base Utilization
                  </Typography>

                  <Typography variant="h5">
                    91%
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
          Print Knowledge Base Report
        </Button>

        <Button variant="contained">
          Export Knowledge Base Report
        </Button>

      </Box>

    </Layout>
  );
}

export default KnowledgeBase;