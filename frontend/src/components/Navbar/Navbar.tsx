import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import {
  ChevronLeft,
  ChevronRight,
  DarkMode,
  LightMode,
  Logout,
  Menu as MenuIcon,
  Notifications,
  Person,
  Settings,
} from "@mui/icons-material";

import { useThemeContext } from "../../context/ThemeContext";
import { useSidebar } from "../../context/SidebarContext";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const theme = useTheme();
  const { darkMode, toggleTheme } = useThemeContext();
  const { logout, firstName, lastName, email } = useAuth();
  const {
    collapsed,
    drawerWidth,
    isMobile,
    openMobile,
    toggleCollapsed,
  } = useSidebar();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const avatarInitials =
    ((firstName?.[0] || "") + (lastName?.[0] || "")).toUpperCase() ||
    (email?.[0] || "?").toUpperCase();

  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const closeMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    closeMenu();
    logout();
  };

  return (
    <AppBar
      position="fixed"
      color="default"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
        transition: theme.transitions.create(["width", "margin"], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
        bgcolor: "background.paper",
        color: "text.primary",
      }}
    >
      <Toolbar sx={{ gap: 1, minHeight: { xs: 56, sm: 64 } }}>
        {isMobile ? (
          <IconButton
            color="inherit"
            edge="start"
            onClick={openMobile}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        ) : (
          <IconButton
            color="inherit"
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            sx={{ mr: 0.5 }}
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </IconButton>
        )}

        <Box
          onClick={() => navigate("/dashboard")}
          sx={{
            cursor: "pointer",
            userSelect: "none",
            display: "flex",
            flexDirection: "column",
            mr: 1,
          }}
        >
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "1rem", sm: "1.125rem" },
              lineHeight: 1.2,
              color: "primary.main",
            }}
          >
            KEYSTONE
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            Field Service Management
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton
          color="inherit"
          onClick={toggleTheme}
          aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
        >
          {darkMode ? <LightMode /> : <DarkMode />}
        </IconButton>

        <IconButton
          color="inherit"
          onClick={() => navigate("/notifications")}
          aria-label="Notifications"
        >
          <Notifications />
        </IconButton>

        <IconButton
          color="inherit"
          onClick={openMenu}
          aria-label="Open account menu"
          sx={{ ml: 0.5 }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              fontSize: "0.875rem",
              fontWeight: 700,
            }}
          >
            {avatarInitials}
          </Avatar>
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={closeMenu}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            paper: {
              elevation: 2,
              sx: {
                mt: 1,
                minWidth: 200,
                borderRadius: 2,
              },
            },
          }}
        >
          <MenuItem
            onClick={() => {
              navigate("/profile");
              closeMenu();
            }}
          >
            <ListItemIcon>
              <Person fontSize="small" />
            </ListItemIcon>
            My Profile
          </MenuItem>

          <MenuItem
            onClick={() => {
              navigate("/settings");
              closeMenu();
            }}
          >
            <ListItemIcon>
              <Settings fontSize="small" />
            </ListItemIcon>
            Settings
          </MenuItem>

          <Divider />

          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <Logout fontSize="small" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;