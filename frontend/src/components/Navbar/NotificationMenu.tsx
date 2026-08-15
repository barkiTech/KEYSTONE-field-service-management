import { useState } from "react";

import {
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Typography,
  Divider,
  Box,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
}

const notifications: Notification[] = [
  {
    id: 1,
    title: "Work Order Assigned",
    message: "WO-1005 assigned to Rahul",
    time: "2 min ago",
  },
  {
    id: 2,
    title: "New Customer",
    message: "ABC Pvt Ltd added",
    time: "10 min ago",
  },
  {
    id: 3,
    title: "Site Inspection",
    message: "Inspection due tomorrow",
    time: "1 hour ago",
  },
  {
    id: 4,
    title: "Engineer Registered",
    message: "Anita joined the team",
    time: "Today",
  },
];

function NotificationMenu() {
  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleOpen = (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton
        color="inherit"
        onClick={handleOpen}
      >
        <Badge
          badgeContent={notifications.length}
          color="error"
        >
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            sx: {
              width: 340,
              borderRadius: 3,
            },
          },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            px: 2,
            py: 1,
            fontWeight: "bold",
          }}
        >
          Notifications
        </Typography>

        <Divider />

        {notifications.map((item) => (
          <MenuItem
            key={item.id}
            onClick={handleClose}
            sx={{
              display: "block",
              py: 1.5,
            }}
          >
            <Typography
              sx={{
                fontWeight: "bold",
              }}
            >
              {item.title}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {item.message}
            </Typography>

            <Typography
              variant="caption"
              color="primary"
            >
              {item.time}
            </Typography>
          </MenuItem>
        ))}

        <Divider />

        <Box
          sx={{
            py: 1,
            textAlign: "center",
          }}
        >
          <Typography
            color="primary"
            sx={{
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            View All Notifications
          </Typography>
        </Box>
      </Menu>
    </>
  );
}

export default NotificationMenu;