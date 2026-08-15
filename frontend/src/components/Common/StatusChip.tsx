import { Chip, type ChipProps } from "@mui/material";

interface StatusChipProps {
  status: string;
  size?: ChipProps["size"];
}

function getStatusColor(status: string): ChipProps["color"] {
  const normalized = (status || "").toUpperCase().replace(/\s+/g, "_");

  switch (normalized) {
    case "COMPLETED":
    case "CLOSED":
      return "success";
    case "IN_PROGRESS":
    case "ON_HOLD":
      return "warning";
    case "NEW":
    case "ASSIGNED":
    case "PENDING":
      return "info";
    case "CANCELLED":
      return "error";
    default:
      return "default";
  }
}

function formatLabel(status: string): string {
  return (status || "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function StatusChip({ status, size = "small" }: StatusChipProps) {
  return (
    <Chip
      label={formatLabel(status)}
      color={getStatusColor(status)}
      size={size}
      aria-label={`Status: ${status}`}
    />
  );
}

export default StatusChip;
