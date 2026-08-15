import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";

import SectionCard from "../Common/SectionCard";

export interface StatusChartDatum {
  name: string;
  value: number;
}

interface StatusChartProps {
  data: StatusChartDatum[];
}

const STATUS_COLOR_KEYS = ["warning", "info", "success"] as const;

function StatusChart({ data }: StatusChartProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const colors = STATUS_COLOR_KEYS.map(
    (key) => theme.palette[key].main
  );

  const hasData = data.some((item) => item.value > 0);

  return (
    <SectionCard title="Work Order Status" sx={{ height: "100%" }}>
      {hasData ? (
        <>
          <Box
            role="img"
            aria-label="Pie chart showing work order counts by status"
            sx={{
              width: "100%",
              minWidth: 0,
              height: { xs: 220, sm: 260 },
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={isMobile ? 80 : 90}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {data.map((_, index) => (
                    <Cell
                      key={index}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 8,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              mt: 2,
              justifyContent: "center",
            }}
          >
            {data.map((item, index) => (
              <Box
                key={item.name}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: colors[index % colors.length],
                    flexShrink: 0,
                  }}
                />

                <Typography variant="body2" color="text.secondary">
                  {item.name} ({item.value})
                </Typography>
              </Box>
            ))}
          </Box>
        </>
      ) : (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: { xs: 220, sm: 260 },
          }}
        >
          <Typography color="text.secondary">
            No work order data available for the current filters.
          </Typography>
        </Box>
      )}
    </SectionCard>
  );
}

export default StatusChart;
