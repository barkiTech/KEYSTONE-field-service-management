import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

import type { CalendarEvent } from "./EventDialog";

interface EventCardProps {
  event: CalendarEvent;
}

function getColor(status: string) {
  switch (status) {
    case "COMPLETED":
      return "success";

    case "IN_PROGRESS":
      return "info";

    default:
      return "warning";
  }
}

function EventCard({
  event,
}: EventCardProps) {
  return (
    <Card
      sx={{
        borderRadius: 3,
      }}
    >
      <CardContent>
        <Stack spacing={1}>
          <Typography
  variant="h6"
  sx={{ fontWeight: "bold" }}
>
            {event.title}
          </Typography>

          <Typography color="text.secondary">
            {event.date}
          </Typography>

          <Chip
            label={event.status}
            color={getColor(event.status)}
            sx={{ width: "fit-content" }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}

export default EventCard;