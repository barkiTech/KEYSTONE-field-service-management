import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  minHeight?: number | string;
}

function EmptyState({
  title = "No data found",
  description,
  icon,
  action,
  minHeight = 200,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: 1.5,
        px: 2,
        minHeight,
      }}
    >
      <Box
        sx={{
          color: "text.secondary",
          display: "flex",
        }}
      >
        {icon ?? (
          <InboxOutlinedIcon
            sx={{ fontSize: 40 }}
            aria-hidden
          />
        )}
      </Box>

      <Typography variant="subtitle1">{title}</Typography>

      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: 360 }}
        >
          {description}
        </Typography>
      )}

      {action}
    </Box>
  );
}

export default EmptyState;
