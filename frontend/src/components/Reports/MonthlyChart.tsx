import { Box, Typography } from "@mui/material";

import SectionCard from "../Common/SectionCard";

interface MonthlyChartProps {
  unavailable?: boolean;
}

function MonthlyChart({ unavailable = true }: MonthlyChartProps) {
  return (
    <SectionCard title="Monthly Work Orders">
      {unavailable ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: { xs: 220, sm: 260 },
            px: 2,
            textAlign: "center",
          }}
        >
          <Typography color="text.secondary">
            Monthly work order trends are not available. The current
            backend does not store service request dates.
          </Typography>
        </Box>
      ) : null}
    </SectionCard>
  );
}

export default MonthlyChart;
