import { Box, Typography } from "@mui/material";

import SectionCard from "../Common/SectionCard";

/**
 * No in-app activity-feed API exists. Do not fabricate activity rows.
 */
function ActivityCard() {
  return (
    <SectionCard title="Recent Activity">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 120,
          px: 2,
          textAlign: "center",
        }}
      >
        <Typography color="text.secondary">
          No data available. An in-app activity feed is not provided by the
          current backend API. SLA breach alerts are delivered by email to
          Manager/Admin recipients.
        </Typography>
      </Box>
    </SectionCard>
  );
}

export default ActivityCard;
