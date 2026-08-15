import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

export interface ServiceRequestForm {
  title: string;
  description: string;
  customerId: number | "";
  siteId: number | "";
  engineerId: number | "";
  priority: string;
  status: string;
}

interface CustomerOption {
  id: number;
  companyName: string;
}

interface SiteOption {
  id: number;
  customerId: number;
  siteName: string;
}

interface EngineerOption {
  id: number;
  firstName: string;
  lastName: string;
}

interface WorkOrderDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (form: ServiceRequestForm) => Promise<void>;
  initialData?: ServiceRequestForm;
  customers: CustomerOption[];
  sites: SiteOption[];
  engineers: EngineerOption[];
  saving: boolean;
  formError: string;
}

const emptyForm: ServiceRequestForm = {
  title: "",
  description: "",
  customerId: "",
  siteId: "",
  engineerId: "",
  priority: "",
  status: "",
};

function WorkOrderDialog({
  open,
  onClose,
  onSave,
  initialData,
  customers,
  sites,
  engineers,
  saving,
  formError,
}: WorkOrderDialogProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [form, setForm] = useState<ServiceRequestForm>(emptyForm);

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    } else {
      setForm(emptyForm);
    }
  }, [initialData, open]);

  const filteredSites = sites.filter(
    (site) =>
      form.customerId !== "" &&
      site.customerId === form.customerId
  );

  const handleChange = (
    field: keyof ServiceRequestForm,
    value: string | number
  ) => {
    setForm((previous) => {
      const updated = {
        ...previous,
        [field]: value,
      };

      if (field === "customerId") {
        updated.siteId = "";
      }

      return updated;
    });
  };

  const handleSave = async () => {
    await onSave(form);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      fullScreen={isMobile}
      aria-labelledby="work-order-dialog-title"
    >
      <DialogTitle id="work-order-dialog-title" sx={{ pb: 1 }}>
        <Typography variant="h6" component="span" sx={{ display: "block" }}>
          {isEditing ? "Edit Work Order" : "Add Work Order"}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {isEditing
            ? "Update work order details"
            : "Create a new field service request"}
        </Typography>
      </DialogTitle>

      <DialogContent dividers>
        {formError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {formError}
          </Alert>
        )}

        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              required
              label="Title"
              value={form.title}
              onChange={(event) =>
                handleChange("title", event.target.value)
              }
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              minRows={3}
              label="Description"
              value={form.description}
              onChange={(event) =>
                handleChange(
                  "description",
                  event.target.value
                )
              }
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              required
              select
              label="Customer"
              value={form.customerId}
              onChange={(event) =>
                handleChange(
                  "customerId",
                  Number(event.target.value)
                )
              }
            >
              {customers.map((customer) => (
                <MenuItem
                  key={customer.id}
                  value={customer.id}
                >
                  {customer.companyName}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              required
              select
              label="Site"
              value={form.siteId}
              disabled={form.customerId === ""}
              helperText={
                form.customerId === ""
                  ? "Select a customer first"
                  : undefined
              }
              onChange={(event) =>
                handleChange(
                  "siteId",
                  Number(event.target.value)
                )
              }
            >
              {filteredSites.map((site) => (
                <MenuItem
                  key={site.id}
                  value={site.id}
                >
                  {site.siteName}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              select
              label="Engineer"
              value={form.engineerId}
              onChange={(event) =>
                handleChange(
                  "engineerId",
                  event.target.value === ""
                    ? ""
                    : Number(event.target.value)
                )
              }
            >
              <MenuItem value="">Unassigned</MenuItem>

              {engineers.map((engineer) => (
                <MenuItem
                  key={engineer.id}
                  value={engineer.id}
                >
                  {engineer.firstName} {engineer.lastName}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              fullWidth
              required
              label="Priority"
              value={form.priority}
              onChange={(event) =>
                handleChange(
                  "priority",
                  event.target.value
                )
              }
            >
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select
              fullWidth
              required
              label="Status"
              value={form.status}
              onChange={(event) =>
                handleChange(
                  "status",
                  event.target.value
                )
              }
            >
              <MenuItem value="NEW">NEW</MenuItem>
              <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
              <MenuItem value="COMPLETED">COMPLETED</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
        <Box sx={{ flexGrow: 1 }} />

        <Button onClick={onClose} disabled={saving}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={saving}
        >
          {saving
            ? isEditing
              ? "Updating..."
              : "Saving..."
            : isEditing
              ? "Update"
              : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default WorkOrderDialog;
