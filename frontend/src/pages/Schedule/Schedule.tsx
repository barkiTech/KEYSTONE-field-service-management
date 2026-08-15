import { useState } from "react";

import Layout from "../../components/Layout/Layout";
import ScheduleDialog, {
  type Schedule,
} from "../../components/Schedule/ScheduleDialog";
import ConfirmDialog from "../../components/Common/ConfirmDialog";

import {
  
  Button,
  Chip,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import Grid from "@mui/material/Grid";
import {
  DataGrid,
  type GridColDef,
} from "@mui/x-data-grid";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function SchedulePage() {
  const [rows, setRows] = useState<Schedule[]>([
    {
      id: 1,
      workOrder: "AC Installation",
      engineer: "Rahul",
      date: "2026-07-24",
      time: "10:00",
      status: "Assigned",
    },
    {
      id: 2,
      workOrder: "Generator Service",
      engineer: "Anjali",
      date: "2026-07-25",
      time: "02:00",
      status: "NEW",
    },
    {
      id: 3,
      workOrder: "Network Inspection",
      engineer: "Kiran",
      date: "2026-07-26",
      time: "11:30",
      status: "COMPLETED",
    },
  ]);

  const [search, setSearch] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedSchedule, setSelectedSchedule] =
    useState<Schedule | null>(null);

  const [deleteId, setDeleteId] =
    useState<number | null>(null);

  const handleSave = (schedule: Schedule) => {
    if (selectedSchedule) {
      setRows((prev) =>
        prev.map((row) =>
          row.id === schedule.id ? schedule : row
        )
      );
    } else {
      setRows((prev) => [...prev, schedule]);
    }

    setOpenDialog(false);
    setSelectedSchedule(null);
  };

  const filteredRows = rows.filter(
    (row) =>
      row.workOrder
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      row.engineer
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const columns: GridColDef[] = [
    {
      field: "workOrder",
      headerName: "Work Order",
      flex: 1.4,
    },
    {
      field: "engineer",
      headerName: "Engineer",
      flex: 1,
    },
    {
      field: "date",
      headerName: "Date",
      flex: 1,
    },
    {
      field: "time",
      headerName: "Time",
      flex: 1,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === "COMPLETED"
              ? "success"
              : params.value === "Assigned"
              ? "info"
              : "warning"
          }
        />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <>
          <IconButton
            color="primary"
            onClick={() => {
              setSelectedSchedule(params.row);
              setOpenDialog(true);
            }}
          >
            <EditIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => setDeleteId(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <Layout>
      <Typography
        variant="h4"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        Schedule Management
      </Typography>

      <Grid
        container
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            label="Search"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </Grid>

        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setSelectedSchedule(null);
              setOpenDialog(true);
            }}
          >
            Add Schedule
          </Button>
        </Grid>
      </Grid>

      <Paper sx={{ height: 520 }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10]}
        />
      </Paper>

      <ScheduleDialog
        open={openDialog}
        onClose={() => {
          setOpenDialog(false);
          setSelectedSchedule(null);
        }}
        onSave={handleSave}
        schedule={selectedSchedule}
      />

      <ConfirmDialog
  open={deleteId !== null}
  title="Delete Schedule"
  message="Are you sure you want to delete this schedule?"
  onCancel={() => setDeleteId(null)}
  onConfirm={() => {
    setRows((prev) =>
      prev.filter((row) => row.id !== deleteId)
    );
    setDeleteId(null);
  }}
/>
    </Layout>
  );
}

export default SchedulePage;