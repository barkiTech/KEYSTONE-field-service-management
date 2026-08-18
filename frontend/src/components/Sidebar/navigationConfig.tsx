import type { ReactElement } from "react";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import EngineeringIcon from "@mui/icons-material/Engineering";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import GppGoodIcon from "@mui/icons-material/GppGood";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ViewKanbanIcon from "@mui/icons-material/ViewKanban";
import {
  Assignment,
  Assessment,
  Business,
  Dashboard,
  LocationOn,
  Notifications,
  People,
} from "@mui/icons-material";

export interface NavItem {
  text: string;
  path: string;
  icon: ReactElement;
  roles?: string[];
}

const ALL_OPS = ["ADMIN", "MANAGER", "DISPATCHER", "TECHNICIAN", "CUSTOMER"];

export const operationsNav: NavItem[] = [
  {
    text: "Work Orders",
    icon: <Assignment />,
    path: "/workorders",
    roles: ["ADMIN", "MANAGER", "DISPATCHER", "TECHNICIAN"],
  },
  {
    text: "Kanban",
    icon: <ViewKanbanIcon />,
    path: "/kanban",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Dispatch",
    icon: <DashboardCustomizeIcon />,
    path: "/dispatcher-dashboard",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Technician Field View",
    icon: <EngineeringIcon />,
    path: "/technician-dashboard",
    roles: ["ADMIN", "MANAGER", "TECHNICIAN"],
  },
  {
    text: "Customer Portal",
    icon: <SupportAgentIcon />,
    path: "/customer-self-service-portal",
    roles: ["CUSTOMER", "ADMIN", "MANAGER"],
  },
];

export const masterDataNav: NavItem[] = [
  {
    text: "Customers",
    icon: <Business />,
    path: "/customers",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Sites",
    icon: <LocationOn />,
    path: "/sites",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Parts Inventory",
    icon: <Inventory2Icon />,
    path: "/inventory",
    roles: ["ADMIN", "MANAGER"],
  },
  {
    text: "Users",
    icon: <People />,
    path: "/users",
    roles: ["ADMIN", "MANAGER"],
  },
  {
    text: "Role & Permissions",
    icon: <AdminPanelSettingsIcon />,
    path: "/role-permission-management",
    roles: ["ADMIN", "MANAGER"],
  },
];

export const reportingNav: NavItem[] = [
  {
    text: "Dashboard",
    icon: <Dashboard />,
    path: "/dashboard",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Reports",
    icon: <Assessment />,
    path: "/reports",
    roles: ["ADMIN", "MANAGER"],
  },
  {
    text: "Advanced SLA",
    icon: <GppGoodIcon />,
    path: "/advanced-sla",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Notifications",
    icon: <Notifications />,
    path: "/notifications",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
];

export function filterNavByRole(items: NavItem[], role: string | null | undefined): NavItem[] {
  if (!role) return items;
  return items.filter((item) => {
    if (!item.roles || item.roles.length === 0) {
      // Out-of-scope enterprise UI placeholders: managers/admins only
      return role === "ADMIN" || role === "MANAGER";
    }
    return item.roles.includes(role);
  });
}

export { ALL_OPS };
