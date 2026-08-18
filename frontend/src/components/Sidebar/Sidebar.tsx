import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Collapse,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
  alpha,
  useTheme,
} from "@mui/material";
import {
  ExpandLess,
  ExpandMore,
  Logout,
  Settings,
} from "@mui/icons-material";

import {
  DRAWER_WIDTH_COLLAPSED,
  DRAWER_WIDTH_EXPANDED,
  useSidebar,
} from "../../context/SidebarContext";
import {
  masterDataNav,
  moreNav,
  moreNavPaths,
  operationsNav,
  reportingNav,
  filterNavByRole,
  type NavItem,
} from "./navigationConfig";
import { useAuth } from "../../context/AuthContext";

interface SidebarContentProps {
  collapsed: boolean;
  onNavigate: (path: string) => void;
}

function NavSectionLabel({
  label,
  collapsed,
}: {
  label: string;
  collapsed: boolean;
}) {
  if (collapsed) {
    return <Box sx={{ height: 8 }} />;
  }

  return (
    <Typography
      variant="caption"
      component="p"
      sx={{
        px: 2.5,
        pt: 1.5,
        pb: 0.5,
        color: "text.secondary",
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      {label}
    </Typography>
  );
}

function SidebarNavItem({
  item,
  selected,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  selected: boolean;
  collapsed: boolean;
  onNavigate: (path: string) => void;
}) {
  const theme = useTheme();

  const button = (
    <ListItemButton
      selected={selected}
      onClick={() => onNavigate(item.path)}
      sx={{
        minHeight: 44,
        justifyContent: collapsed ? "center" : "flex-start",
        px: collapsed ? 1.5 : 2,
        mx: 1,
        mb: 0.5,
        borderRadius: 1,
        borderLeft: selected ? `3px solid` : "3px solid transparent",
        borderColor: selected ? "primary.main" : "transparent",
        bgcolor: selected
          ? alpha(theme.palette.primary.main, 0.12)
          : "transparent",
        color: selected ? "primary.main" : "text.primary",
        "& .MuiListItemIcon-root": {
          color: selected ? "primary.main" : "text.secondary",
          minWidth: collapsed ? 0 : 40,
          justifyContent: "center",
        },
        "&:hover": {
          bgcolor: selected
            ? alpha(theme.palette.primary.main, 0.16)
            : "action.hover",
        },
        "&.Mui-focusVisible": {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2,
        },
      }}
    >
      <ListItemIcon
        sx={{
          "& .MuiSvgIcon-root": {
            fontSize: 22,
          },
        }}
      >
        {item.icon}
      </ListItemIcon>
      {!collapsed && (
        <ListItemText
          primary={item.text}
          slotProps={{ primary: { sx: { fontSize: "0.875rem", fontWeight: selected ? 600 : 500 }, noWrap: true } }}
        />
      )}
    </ListItemButton>
  );

  if (collapsed) {
    return (
      <Tooltip title={item.text} placement="right" arrow>
        {button}
      </Tooltip>
    );
  }

  return button;
}

function SidebarContent({ collapsed, onNavigate }: SidebarContentProps) {
  const location = useLocation();
  const theme = useTheme();
  const { role, logout } = useAuth();
  const [moreOpen, setMoreOpen] = useState(false);

  const ops = filterNavByRole(operationsNav, role);
  const master = filterNavByRole(masterDataNav, role);
  const reporting = filterNavByRole(reportingNav, role);
  const more = filterNavByRole(moreNav, role);

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    if (moreNavPaths.includes(location.pathname)) {
      setMoreOpen(true);
    }
  }, [location.pathname]);

  const renderItems = (items: NavItem[]) =>
    items.map((item) => (
      <SidebarNavItem
        key={item.path}
        item={item}
        selected={isActive(item.path)}
        collapsed={collapsed}
        onNavigate={onNavigate}
      />
    ));

  const moreToggle = (
    <ListItemButton
      onClick={() => setMoreOpen((prev) => !prev)}
      sx={{
        minHeight: 44,
        justifyContent: collapsed ? "center" : "flex-start",
        px: collapsed ? 1.5 : 2,
        mx: 1,
        mb: 0.5,
        borderRadius: 1,
        color: "text.primary",
        "& .MuiListItemIcon-root": {
          color: "text.secondary",
          minWidth: collapsed ? 0 : 40,
          justifyContent: "center",
        },
        "&:hover": {
          bgcolor: "action.hover",
        },
        "&.Mui-focusVisible": {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2,
        },
      }}
      aria-expanded={moreOpen}
      aria-controls="sidebar-more-section"
    >
      <ListItemIcon>
        <ExpandMore
          sx={{
            transform: moreOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        />
      </ListItemIcon>
      {!collapsed && (
        <>
          <ListItemText
            primary="More"
            slotProps={{
              primary: { sx: { fontSize: "0.875rem", fontWeight: 600 } },
            }}
          />
          {moreOpen ? <ExpandLess /> : <ExpandMore />}
        </>
      )}
    </ListItemButton>
  );

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        bgcolor: "background.paper",
        color: "text.primary",
        borderRight: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 56, sm: 64 },
          px: collapsed ? 1 : 2,
          justifyContent: collapsed ? "center" : "flex-start",
        }}
      >
        {!collapsed ? (
          <Box>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 700, color: "primary.main", lineHeight: 1.2 }}
            >
              KEYSTONE
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Field Service
            </Typography>
          </Box>
        ) : (
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 700, color: "primary.main" }}
          >
            K
          </Typography>
        )}
      </Toolbar>

      <Divider />

      <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", overflowX: "hidden", py: 1 }}>
        {ops.length > 0 && (
          <>
            <NavSectionLabel label="Operations" collapsed={collapsed} />
            <List disablePadding>{renderItems(ops)}</List>
          </>
        )}

        {master.length > 0 && (
          <>
            <NavSectionLabel label="Master Data" collapsed={collapsed} />
            <List disablePadding>{renderItems(master)}</List>
          </>
        )}

        {reporting.length > 0 && (
          <>
            <NavSectionLabel label="Reporting" collapsed={collapsed} />
            <List disablePadding>{renderItems(reporting)}</List>
          </>
        )}

        {more.length > 0 && (
          <>
            <NavSectionLabel label="More" collapsed={collapsed} />
            <List disablePadding>
              {collapsed ? (
                renderItems(more)
              ) : (
                <>
                  {moreToggle}
                  <Collapse in={moreOpen} timeout="auto" unmountOnExit id="sidebar-more-section">
                    {renderItems(more)}
                  </Collapse>
                </>
              )}
            </List>
          </>
        )}
      </Box>

      <Divider />

      <List disablePadding sx={{ py: 1 }}>
        <SidebarNavItem
          item={{ text: "Settings", path: "/settings", icon: <Settings /> }}
          selected={isActive("/settings")}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
        <SidebarNavItem
          item={{ text: "Logout", path: "/login", icon: <Logout /> }}
          selected={false}
          collapsed={collapsed}
          onNavigate={() => logout()}
        />
      </List>
    </Box>
  );
}

function Sidebar() {
  const { collapsed, closeMobile, drawerWidth, isMobile, mobileOpen } =
    useSidebar();
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);

    if (isMobile) {
      closeMobile();
    }
  };

  const currentWidth = isMobile
    ? DRAWER_WIDTH_EXPANDED
    : collapsed
      ? DRAWER_WIDTH_COLLAPSED
      : DRAWER_WIDTH_EXPANDED;

  const drawerPaperSx = {
    width: currentWidth,
    boxSizing: "border-box",
    border: "none",
    overflowX: "hidden",
    height: "100vh",
    overflow: "hidden",
  };

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={closeMobile}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": drawerPaperSx,
        }}
      >
        <SidebarContent collapsed={false} onNavigate={handleNavigate} />
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: "none", md: "block" },
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": drawerPaperSx,
      }}
      open
    >
      <SidebarContent collapsed={collapsed} onNavigate={handleNavigate} />
    </Drawer>
  );
}

export default Sidebar;
