import { Paper, Box } from "@mui/material";
import type { ReactNode } from "react";

interface FilterToolbarProps {
  children: ReactNode;
  actions?: ReactNode;
}

function FilterToolbar({
  children,
  actions,
}: FilterToolbarProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mb: 3,
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {children}

        {actions && (
          <Box
            sx={{
              ml: { sm: "auto" },
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {actions}
          </Box>
        )}
      </Box>
    </Paper>
  );
}

export default FilterToolbar;
