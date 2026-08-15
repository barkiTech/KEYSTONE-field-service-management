import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Box, Typography, useTheme } from "@mui/material";

import SectionCard from "../Common/SectionCard";

export interface EngineerChartDatum {
  engineer: string;
  count: number;
}

interface EngineerChartProps {
  data: EngineerChartDatum[];
}

function EngineerChart({ data }: EngineerChartProps) {
  const theme = useTheme();

  return (
    <SectionCard title="Engineer Performance" sx={{ height: "100%" }}>
      {data.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: { xs: 220, sm: 260 },
          }}
        >
          <Typography color="text.secondary">
            No engineer assignment data available for the current
            filters.
          </Typography>
        </Box>
      ) : (
        <Box
          role="img"
          aria-label="Bar chart showing work order counts by engineer"
          sx={{
            width: "100%",
            minWidth: 0,
            height: { xs: 220, sm: 260 },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={theme.palette.divider}
              />

              <XAxis
                dataKey="engineer"
                tick={{
                  fill: theme.palette.text.secondary,
                  fontSize: 12,
                }}
                axisLine={{ stroke: theme.palette.divider }}
                tickLine={{ stroke: theme.palette.divider }}
              />

              <YAxis
                allowDecimals={false}
                tick={{
                  fill: theme.palette.text.secondary,
                  fontSize: 12,
                }}
                axisLine={{ stroke: theme.palette.divider }}
                tickLine={{ stroke: theme.palette.divider }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 8,
                }}
              />

              <Bar
                dataKey="count"
                name="Work Orders"
                fill={theme.palette.primary.main}
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      )}
    </SectionCard>
  );
}

export default EngineerChart;
