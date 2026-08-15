import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from "@mui/material";

import { PriorityChip } from "../Common";

interface KanbanCardProps {
  title: string;
  code?: string;
  customer: string;
  site: string;
  technician: string;
  priority: string;
  slaDueAt?: string | null;
  slaBreached?: boolean;
  slaAtRisk?: boolean;
  overdue?: boolean;
  isDragging?: boolean;
}

function formatDue(iso?: string | null): string {
  if (!iso) return "No SLA due";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function KanbanCard({
  title,
  code,
  customer,
  site,
  technician,
  priority,
  slaDueAt,
  slaBreached = false,
  slaAtRisk = false,
  overdue = false,
  isDragging = false,
}: KanbanCardProps) {
  const isUnassigned = technician === "Unassigned";
  const showBreach = slaBreached || overdue;
  const showAtRisk = !showBreach && slaAtRisk;

  return (
    <Card
      aria-label={`Work order: ${title}`}
      elevation={0}
      sx={{
        mb: 1.5,
        cursor: "grab",
        border: 1,
        borderColor: showBreach
          ? "error.main"
          : showAtRisk
            ? "warning.main"
            : isDragging
              ? "primary.main"
              : "divider",
        bgcolor: "background.paper",
        borderRadius: 2,
        boxShadow: isDragging ? 2 : 0,
        opacity: isDragging ? 0.95 : 1,
        transition:
          "border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease",
        "&:hover": {
          bgcolor: "action.hover",
          boxShadow: 1,
        },
      }}
    >
      <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
        <Box
          sx={{
            mb: 1.5,
            display: "flex",
            flexWrap: "wrap",
            gap: 0.75,
            alignItems: "center",
          }}
        >
          <PriorityChip priority={priority} />
          {showBreach && (
            <Chip label="SLA BREACHED" size="small" color="error" />
          )}
          {showAtRisk && (
            <Chip label="SLA AT RISK" size="small" color="warning" />
          )}
        </Box>

        {code && (
          <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
            {code}
          </Typography>
        )}

        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            mb: 1,
            lineHeight: 1.4,
          }}
        >
          {title}
        </Typography>

        <Typography variant="body2" color="text.primary">
          {customer}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.25 }}
        >
          {site}
        </Typography>

        <Typography
          variant="caption"
          color={isUnassigned ? "text.secondary" : "text.secondary"}
          sx={{ display: "block", mt: 1 }}
        >
          Engineer: {technician}
        </Typography>

        <Typography
            variant="caption"
            color={showBreach ? "error.main" : showAtRisk ? "warning.main" : "text.secondary"}
            sx={{ display: "block", mt: 1, fontWeight: showBreach || showAtRisk ? 600 : 400 }}
          >
            Due: {formatDue(slaDueAt)}
          </Typography>
      </CardContent>
    </Card>
  );
}

export default KanbanCard;
