import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import { useTheme } from "@mui/material";

import Layout from "../../components/Layout/Layout";
import {
  ErrorState,
  LoadingState,
  PageHeader,
  SectionCard,
  KpiCard,
} from "../../components/Common";
import { dataGridSx } from "../../components/Common/dataGridSx";
import api, { apiErrorMessage } from "../../services/api";

interface Part {
  id: number;
  sku: string;
  name: string;
  quantityOnHand: number;
  unitCost: number;
}

function Inventory() {
  const theme = useTheme();
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    sku: "",
    name: "",
    quantityOnHand: "0",
    unitCost: "0",
  });

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/parts");
      setParts(data);
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to load parts inventory."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const kpis = useMemo(() => {
    const total = parts.length;
    const qty = parts.reduce((s, p) => s + (p.quantityOnHand || 0), 0);
    const low = parts.filter((p) => p.quantityOnHand > 0 && p.quantityOnHand < 10).length;
    const out = parts.filter((p) => p.quantityOnHand <= 0).length;
    return { total, qty, low, out };
  }, [parts]);

  const save = async () => {
    try {
      await api.post("/parts", {
        sku: form.sku,
        name: form.name,
        quantityOnHand: Number(form.quantityOnHand),
        unitCost: Number(form.unitCost),
      });
      setOpen(false);
      await load();
    } catch (e) {
      setError(apiErrorMessage(e, "Failed to create part."));
    }
  };

  const columns: GridColDef[] = [
    { field: "sku", headerName: "SKU", width: 140 },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "quantityOnHand", headerName: "On hand", width: 120 },
    { field: "unitCost", headerName: "Unit cost", width: 120 },
  ];

  return (
    <Layout>
      <PageHeader
        title="Parts Inventory"
        subtitle="Manager/Admin inventory — technicians consume parts on assigned work orders"
        actions={
          <Button startIcon={<AddIcon />} variant="contained" onClick={() => setOpen(true)}>
            Add part
          </Button>
        }
      />
      {error && <ErrorState message={error} />}

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" },
          mb: 3,
        }}
      >
        <KpiCard title="SKUs" value={kpis.total} icon={<Inventory2Icon />} color={theme.palette.primary.main} />
        <KpiCard title="Units on hand" value={kpis.qty} icon={<CheckCircleIcon />} color={theme.palette.success.main} />
        <KpiCard title="Low stock" value={kpis.low} icon={<WarningAmberIcon />} color={theme.palette.warning.main} />
        <KpiCard title="Out of stock" value={kpis.out} icon={<ErrorIcon />} color={theme.palette.error.main} />
      </Box>

      <SectionCard>
        {loading ? (
          <LoadingState />
        ) : (
          <Box sx={{ height: 480 }}>
            <DataGrid rows={parts} columns={columns} sx={dataGridSx} pageSizeOptions={[25, 50]} />
          </Box>
        )}
      </SectionCard>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add part</DialogTitle>
        <DialogContent sx={{ display: "grid", gap: 2, pt: 2 }}>
          <TextField label="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          <TextField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <TextField
            label="Quantity on hand"
            value={form.quantityOnHand}
            onChange={(e) => setForm({ ...form, quantityOnHand: e.target.value })}
          />
          <TextField
            label="Unit cost"
            value={form.unitCost}
            onChange={(e) => setForm({ ...form, unitCost: e.target.value })}
          />
          <Typography variant="caption" color="text.secondary">
            Consumption is transactional via POST /api/work-orders/{"{id}"}/parts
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

export default Inventory;
