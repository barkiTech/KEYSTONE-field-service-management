import { Box, Typography } from "@mui/material";

import SectionCard from "../Common/SectionCard";

/**
 * Monthly trends require historical timestamps the backend does not expose
 * for charting. Do not fabricate series data.
 */
function LineChartCard() {
  return (
    <SectionCard title="Monthly Work Orders" sx={{ height: "100%" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: { xs: 240, sm: 300 },
          px: 2,
          textAlign: "center",
        }}
      >
        <Typography color="text.secondary">
          No data available. Monthly work-order trends are not provided by the
          current backend API.
        </Typography>
      </Box>
    </SectionCard>
  );
}

export default LineChartCard;
