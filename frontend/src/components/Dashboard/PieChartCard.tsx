import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import SectionCard from "../Common/SectionCard";

export interface PieChartDatum {
  name: string;
  value: number;
}

interface PieChartCardProps {
  title?: string;
  data: PieChartDatum[];
  emptyMessage?: string;
}

function PieChartCard({
  title = "Work Orders by Status",
  data,
  emptyMessage = "No data available.",
}: PieChartCardProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const colors = [
    theme.palette.info.main,
    theme.palette.primary.main,
    theme.palette.warning.main,
    theme.palette.secondary.main,
    theme.palette.success.main,
    theme.palette.error.main,
  ];

  const hasData = data.some((item) => item.value > 0);

  return (
    <SectionCard title={title} sx={{ height: "100%" }}>
      {hasData ? (
        <>
          <Box
            role="img"
            aria-label={`${title} pie chart`}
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
                  outerRadius={isMobile ? 80 : 100}
                  innerRadius={isMobile ? 40 : 50}
                >
                  {data.map((_, index) => (
                    <Cell key={index} fill={colors[index % colors.length]} />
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
            px: 2,
            textAlign: "center",
          }}
        >
          <Typography color="text.secondary">{emptyMessage}</Typography>
        </Box>
      )}
    </SectionCard>
  );
}

export default PieChartCard;
