import { useState } from "react";

import Layout from "../../components/Layout/Layout";
import CalendarToolbar from "../../components/Calendar/CalendarToolbar";
import EventDialog, {
  type CalendarEvent,
} from "../../components/Calendar/EventDialog";
import EventCard from "../../components/Calendar/EventCard";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

function Calendar() {
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: "1",
      title: "AC Installation",
      date: "2026-07-24",
      status: "NEW",
    },
    {
      id: "2",
      title: "Generator Maintenance",
      date: "2026-07-26",
      status: "COMPLETED",
    },
    {
      id: "3",
      title: "Network Inspection",
      date: "2026-07-29",
      status: "IN_PROGRESS",
    },
  ]);

  const [open, setOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] =
    useState<CalendarEvent | null>(null);

  const handleSave = (event: CalendarEvent) => {
    if (selectedEvent) {
      setEvents((prev) =>
        prev.map((e) =>
          e.id === event.id ? event : e
        )
      );
    } else {
      setEvents((prev) => [...prev, event]);
    }

    setSelectedEvent(null);
    setOpen(false);
  };

  return (
    <Layout>
      <CalendarToolbar
        onAddEvent={() => {
          setSelectedEvent(null);
          setOpen(true);
        }}
      />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper sx={{ p: 2 }}>
            <FullCalendar
              plugins={[
                dayGridPlugin,
                interactionPlugin,
              ]}
              initialView="dayGridMonth"
              editable
              selectable
              height="auto"
              events={events.map((event) => ({
                id: event.id,
                title: event.title,
                date: event.date,
              }))}
              eventClick={(info) => {
                const event = events.find(
                  (e) => e.id === info.event.id
                );

                if (event) {
                  setSelectedEvent(event);
                  setOpen(true);
                }
              }}
            />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Typography
            variant="h6"
            sx={{ mb: 2 }}
          >
            Upcoming Schedules
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
              />
            ))}
          </Box>
        </Grid>
      </Grid>

      <EventDialog
        open={open}
        onClose={() => {
          setOpen(false);
          setSelectedEvent(null);
        }}
        onSave={handleSave}
        event={selectedEvent}
      />
    </Layout>
  );
}

export default Calendar;