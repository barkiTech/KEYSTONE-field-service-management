import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

interface CalendarToolbarProps {
  onAddEvent: () => void;
}

function CalendarToolbar({
  onAddEvent,
}: CalendarToolbarProps) {
  return (
    <Box
      sx={{
        mb: 3,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 2,
      }}
    >
      <Typography
  variant="h4"
  sx={{ fontWeight: "bold" }}
>
        Calendar
      </Typography>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onAddEvent}
      >
        Add Schedule
      </Button>
    </Box>
  );
}

export default CalendarToolbar;