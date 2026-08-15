import { useState, useEffect } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
} from "@mui/material";

interface User {
  name: string;
  email: string;
  role: string;
}

interface UserDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (user: User) => void;
  initialData?: User;
}

function UserDialog({
  open,
  onClose,
  onSave,
  initialData,
}: UserDialogProps) {
  const [user, setUser] = useState<User>({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    if (initialData) {
      setUser(initialData);
    } else {
      setUser({
        name: "",
        email: "",
        role: "",
      });
    }
  }, [initialData, open]);

  const handleChange = (
    field: keyof User,
    value: string
  ) => {
    setUser((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave(user);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {initialData ? "Edit User" : "Add User"}
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Name"
              value={user.name}
              onChange={(e) =>
                handleChange("name", e.target.value)
              }
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Email"
              value={user.email}
              onChange={(e) =>
                handleChange("email", e.target.value)
              }
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Role"
              value={user.role}
              onChange={(e) =>
                handleChange("role", e.target.value)
              }
            />
          </Grid>
        </Grid>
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

export default UserDialog;