import {
  Paper,
  Box,
  Typography,
  type PaperProps,
} from "@mui/material";
import type { ReactNode } from "react";

interface SectionCardProps extends PaperProps {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
}

function SectionCard({
  title,
  action,
  children,
  sx,
  ...paperProps
}: SectionCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        ...sx,
      }}
      {...paperProps}
    >
      {(title || action) && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            mb: 2,
            flexWrap: "wrap",
          }}
        >
          {title && (
            <Typography variant="h6" component="h2">
              {title}
            </Typography>
          )}

          {action}
        </Box>
      )}

      {children}
    </Paper>
  );
}

export default SectionCard;
