import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";

export interface Schedule {
  id: number;
  workOrder: string;
  engineer: string;
  date: string;
  time: string;
  status: string;
}

interface ScheduleDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (schedule: Schedule) => void;
  schedule?: Schedule | null;
}

function ScheduleDialog({
  open,
  onClose,
  onSave,
  schedule,
}: ScheduleDialogProps) {
  const [form, setForm] = useState<Schedule>({
    id: 0,
    workOrder: "",
    engineer: "",
    date: "",
    time: "",
    status: "NEW",
  });

  useEffect(() => {
    if (schedule) {
      setForm(schedule);
    } else {
      setForm({
        id: 0,
        workOrder: "",
        engineer: "",
        date: "",
        time: "",
        status: "NEW",
      });
    }
  }, [schedule]);

  const handleSave = () => {
    onSave({
      ...form,
      id: form.id || Date.now(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {schedule ? "Edit Schedule" : "Add Schedule"}
      </DialogTitle>

      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          mt: 1,
        }}
      >
        <TextField
          label="Work Order"
          value={form.workOrder}
          onChange={(e) =>
            setForm({ ...form, workOrder: e.target.value })
          }
        />

        <TextField
          label="Engineer"
          value={form.engineer}
          onChange={(e) =>
            setForm({ ...form, engineer: e.target.value })
          }
        />

        <TextField
          label="Date"
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />

        <TextField
          label="Time"
          type="time"
          value={form.time}
          onChange={(e) =>
            setForm({ ...form, time: e.target.value })
          }
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />

        <TextField
          select
          label="Status"
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <MenuItem value="NEW">NEW</MenuItem>
          <MenuItem value="Assigned">Assigned</MenuItem>
          <MenuItem value="COMPLETED">COMPLETED</MenuItem>
        </TextField>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ScheduleDialog;