import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number;
  color: string;
  icon: ReactNode;
}

function StatCard({
  title,
  value,
  color,
  icon,
}: StatCardProps) {
  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 4,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
        },
      }}
    >
      <CardContent>
        <Box
          sx={{
            color,
            mb: 2,
          }}
        >
          {icon}
        </Box>

        <Typography variant="h4">
          {value}
        </Typography>

        <Typography color="text.secondary">
          {title}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default StatCard;