import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import type { ReactNode } from "react";

export type KpiCardVariant = "default" | "compact";

interface KpiCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  color: string;
  variant?: KpiCardVariant;
}

function KpiCard({
  title,
  value,
  icon,
  color,
  variant = "default",
}: KpiCardProps) {
  if (variant === "compact") {
    return (
      <Card
        sx={{
          height: "100%",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: 2,
          },
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                {title}
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: 700, mt: 1 }}
              >
                {value}
              </Typography>
            </Box>

            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                bgcolor: color,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "common.white",
                flexShrink: 0,
              }}
            >
              {icon}
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      sx={{
        height: "100%",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 2,
        },
      }}
    >
      <CardContent>
        <Box sx={{ color, mb: 2 }}>{icon}</Box>

        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {value}
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          {title}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default KpiCard;
