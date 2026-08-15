import { Chip, type ChipProps } from "@mui/material";

interface PriorityChipProps {
  priority: string;
  size?: ChipProps["size"];
}

function getPriorityColor(
  priority: string
): ChipProps["color"] {
  if (priority === "High") {
    return "error";
  }

  if (priority === "Medium") {
    return "warning";
  }

  if (priority === "Low") {
    return "success";
  }

  return "default";
}

function PriorityChip({
  priority,
  size = "small",
}: PriorityChipProps) {
  return (
    <Chip
      label={priority}
      color={getPriorityColor(priority)}
      size={size}
      aria-label={`Priority: ${priority}`}
    />
  );
}

export default PriorityChip;
