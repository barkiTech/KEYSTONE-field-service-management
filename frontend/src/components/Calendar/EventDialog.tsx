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

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  status: string;
}

interface EventDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
  event?: CalendarEvent | null;
}

function EventDialog({
  open,
  onClose,
  onSave,
  event,
}: EventDialogProps) {
  const [form, setForm] = useState<CalendarEvent>({
    id: "",
    title: "",
    date: "",
    status: "NEW",
  });

  useEffect(() => {
    if (event) {
      setForm(event);
    } else {
      setForm({
        id: "",
        title: "",
        date: "",
        status: "NEW",
      });
    }
  }, [event]);

  const handleSave = () => {
    onSave({
      ...form,
      id: form.id || Date.now().toString(),
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {event ? "Edit Schedule" : "Add Schedule"}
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
          fullWidth
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />

      <TextField
  label="Date"
  type="date"
  fullWidth
  value={form.date}
  onChange={(e) =>
    setForm({
      ...form,
      date: e.target.value,
    })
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
            setForm({
              ...form,
              status: e.target.value,
            })
          }
        >
          <MenuItem value="NEW">NEW</MenuItem>
          <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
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

export default EventDialog;