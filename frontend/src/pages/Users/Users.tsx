import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

import Layout from "../../components/Layout/Layout";
import {
  ErrorState,
  FilterToolbar,
  LoadingState,
  PageHeader,
  SectionCard,
} from "../../components/Common";
import { dataGridSx } from "../../components/Common/dataGridSx";
import api, { apiErrorMessage } from "../../services/api";

interface UserRow {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  enabled: boolean;
  customerId?: number | null;
  engineerId?: number | null;
  phone?: string;
}

const ROLES = ["ADMIN", "MANAGER", "DISPATCHER", "TECHNICIAN", "CUSTOMER"];

function Users() {
  const [rows, setRows] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<UserRow | null>(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    role: "TECHNICIAN",
    customerId: "",
    engineerId: "",
    enabled: true,
  });

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get("/users");
      setRows(data);
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to load users."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const filteredRows = useMemo(() => {
    return rows.filter((user) => {
      const name = `${user.firstName} ${user.lastName}`.toLowerCase();
      const matchesSearch =
        name.includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.role.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === "All" || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [rows, search, roleFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phone: "",
      role: "TECHNICIAN",
      customerId: "",
      engineerId: "",
      enabled: true,
    });
    setOpen(true);
  };

  const openEdit = (user: UserRow) => {
    setEditing(user);
    setForm({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      password: "",
      phone: user.phone || "",
      role: user.role,
      customerId: user.customerId != null ? String(user.customerId) : "",
      engineerId: user.engineerId != null ? String(user.engineerId) : "",
      enabled: user.enabled,
    });
    setOpen(true);
  };

  const save = async () => {
    try {
      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password || undefined,
        phone: form.phone,
        role: form.role,
        customerId: form.customerId ? Number(form.customerId) : null,
        engineerId: form.engineerId ? Number(form.engineerId) : null,
        enabled: form.enabled,
      };
      if (editing) {
        await api.put(`/users/${editing.id}`, payload);
      } else {
        await api.post("/users", payload);
      }
      setOpen(false);
      await load();
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to save user."));
    }
  };

  const toggleEnabled = async (user: UserRow) => {
    try {
      await api.put(`/users/${user.id}/enabled`, { enabled: !user.enabled });
      await load();
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to update user status."));
    }
  };

  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      valueGetter: (_v, row) => `${row.firstName} ${row.lastName}`,
    },
    { field: "email", headerName: "Email", flex: 1.2 },
    { field: "role", headerName: "Role", width: 140 },
    {
      field: "enabled",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <Chip
          size="small"
          label={params.row.enabled ? "Active" : "Disabled"}
          color={params.row.enabled ? "success" : "default"}
        />
      ),
    },
    {
      field: "links",
      headerName: "Links",
      flex: 1,
      valueGetter: (_v, row) =>
        [
          row.customerId != null ? `Customer #${row.customerId}` : null,
          row.engineerId != null ? `Engineer #${row.engineerId}` : null,
        ]
          .filter(Boolean)
          .join(" · ") || "—",
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button size="small" startIcon={<EditIcon />} onClick={() => openEdit(params.row)}>
            Edit
          </Button>
          <Button size="small" onClick={() => void toggleEnabled(params.row)}>
            {params.row.enabled ? "Disable" : "Enable"}
          </Button>
        </Box>
      ),
    },
  ];

  return (
    <Layout>
      <PageHeader
        title="Users"
        subtitle="Manager/Admin user management — roles, links, enable/disable"
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
            Add user
          </Button>
        }
      />

      {error && <ErrorState message={error} />}

      <SectionCard>
        <FilterToolbar>
          <TextField
            size="small"
            placeholder="Search users"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Role</InputLabel>
            <Select
              label="Role"
              value={roleFilter}
              onChange={(e: SelectChangeEvent) => setRoleFilter(e.target.value)}
            >
              <MenuItem value="All">All</MenuItem>
              {ROLES.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </FilterToolbar>

        {loading ? (
          <LoadingState />
        ) : (
          <Box sx={{ height: 520 }}>
            <DataGrid
              rows={filteredRows}
              columns={columns}
              disableRowSelectionOnClick
              pageSizeOptions={[10, 25, 50]}
              initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
              sx={dataGridSx}
            />
          </Box>
        )}
      </SectionCard>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editing ? "Edit user" : "Add user"}</DialogTitle>
        <DialogContent sx={{ display: "grid", gap: 2, pt: 2 }}>
          <TextField
            label="First name"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
          <TextField
            label="Last name"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
          <TextField
            label="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <TextField
            label={editing ? "Password (leave blank to keep)" : "Password"}
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <TextField
            select
            label="Role"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            {ROLES.map((r) => (
              <MenuItem key={r} value={r}>
                {r}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Customer ID (optional)"
            value={form.customerId}
            onChange={(e) => setForm({ ...form, customerId: e.target.value })}
          />
          <TextField
            label="Engineer ID (optional)"
            value={form.engineerId}
            onChange={(e) => setForm({ ...form, engineerId: e.target.value })}
          />
          <FormControlLabel
            control={
              <Switch
                checked={form.enabled}
                onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
              />
            }
            label="Enabled"
          />
          <Typography variant="caption" color="text.secondary">
            Public registration cannot escalate privileges. Only Manager/Admin assign roles here.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => void save()}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
}

export default Users;
