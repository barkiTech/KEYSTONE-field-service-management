import type { ReactElement } from "react";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import EngineeringIcon from "@mui/icons-material/Engineering";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import DescriptionIcon from "@mui/icons-material/Description";
import {
  Assignment,
  Assessment,
  Business,
  CalendarMonth,
  Dashboard,
  EventNote,
  LocationOn,
  Notifications,
  People,
} from "@mui/icons-material";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ViewKanbanIcon from "@mui/icons-material/ViewKanban";
import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BusinessIcon from "@mui/icons-material/Business";
import WarehouseIcon from "@mui/icons-material/Warehouse";
import PaymentsIcon from "@mui/icons-material/Payments";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import GppGoodIcon from "@mui/icons-material/GppGood";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ReviewsIcon from "@mui/icons-material/Reviews";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import MarkEmailUnreadIcon from "@mui/icons-material/MarkEmailUnread";
import ApiIcon from "@mui/icons-material/Api";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import AutoModeIcon from "@mui/icons-material/AutoMode";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import ApartmentIcon from "@mui/icons-material/Apartment";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import EnergySavingsLeafIcon from "@mui/icons-material/EnergySavingsLeaf";
import SensorsIcon from "@mui/icons-material/Sensors";
import HandshakeIcon from "@mui/icons-material/Handshake";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import GavelIcon from "@mui/icons-material/Gavel";
import BadgeIcon from "@mui/icons-material/Badge";
import AnalyticsIcon from "@mui/icons-material/Analytics";

export interface NavItem {
  text: string;
  path: string;
  icon: ReactElement;
  roles?: string[];
}

const ALL_OPS = ["ADMIN", "MANAGER", "DISPATCHER", "TECHNICIAN", "CUSTOMER"];

const STAFF_OPS = ["ADMIN", "MANAGER", "DISPATCHER", "TECHNICIAN"];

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

export const moreNav: NavItem[] = [
  {
    text: "Reports & Analytics Dashboard",
    icon: <AnalyticsIcon />,
    path: "/reports-analytics-dashboard",
  },
  { text: "Visitor Management", icon: <BadgeIcon />, path: "/visitor-management" },
  {
    text: "Compliance & Regulatory Management",
    icon: <GavelIcon />,
    path: "/compliance-regulatory-management",
  },
  {
    text: "Sustainability & Environmental Management",
    icon: <EnergySavingsLeafIcon />,
    path: "/sustainability-environmental-management",
  },
  {
    text: "Parking & Transportation Management",
    icon: <LocalParkingIcon />,
    path: "/parking-transportation-management",
  },
  {
    text: "Vendor & Contract Management",
    icon: <HandshakeIcon />,
    path: "/vendor-contract-management",
  },
  {
    text: "Smart Building IoT Management",
    icon: <SensorsIcon />,
    path: "/smart-building-iot-management",
  },
  {
    text: "Sustainability & ESG Management",
    icon: <EnergySavingsLeafIcon />,
    path: "/sustainability-esg-management",
  },
  {
    text: "Space & Occupancy Management",
    icon: <MeetingRoomIcon />,
    path: "/space-occupancy-management",
  },
  {
    text: "Asset Lifecycle Management",
    icon: <Inventory2Icon />,
    path: "/asset-lifecycle-management",
  },
  {
    text: "Mobile Workforce Management",
    icon: <EngineeringIcon />,
    path: "/mobile-workforce-management",
    roles: STAFF_OPS,
  },
  {
    text: "Multi-Tenant Management",
    icon: <ApartmentIcon />,
    path: "/multi-tenant-management",
  },
  {
    text: "AI Predictive Analytics",
    icon: <PsychologyAltIcon />,
    path: "/ai-predictive-analytics",
  },
  {
    text: "Workflow Automation",
    icon: <AutoModeIcon />,
    path: "/workflow-automation",
  },
  {
    text: "Email & SMS Center",
    icon: <MarkEmailUnreadIcon />,
    path: "/email-sms-center",
  },
  { text: "System Health", icon: <MonitorHeartIcon />, path: "/system-health" },
  { text: "API Monitoring", icon: <ApiIcon />, path: "/api-monitoring" },
  { text: "Audit Logs", icon: <FactCheckIcon />, path: "/audit-logs" },
  {
    text: "AI Assistant",
    icon: <SmartToyIcon />,
    path: "/ai-assistant",
    roles: STAFF_OPS,
  },
  {
    text: "Knowledge Base",
    icon: <MenuBookIcon />,
    path: "/knowledge-base",
    roles: STAFF_OPS,
  },
  {
    text: "Customer Feedback",
    icon: <ReviewsIcon />,
    path: "/customer-feedback",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Preventive Maintenance",
    icon: <BuildCircleIcon />,
    path: "/preventive-maintenance",
    roles: STAFF_OPS,
  },
  {
    text: "Quotations",
    icon: <RequestQuoteIcon />,
    path: "/quotations",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  {
    text: "Expenses",
    icon: <ReceiptLongIcon />,
    path: "/expenses",
    roles: ["ADMIN", "MANAGER", "TECHNICIAN"],
  },
  { text: "Payments", icon: <PaymentsIcon />, path: "/payments" },
  {
    text: "Stock Transfer",
    icon: <SwapHorizIcon />,
    path: "/stock-transfer",
    roles: ["ADMIN", "MANAGER"],
  },
  { text: "Goods Receipt (GRN)", icon: <Inventory2Icon />, path: "/grn" },
  { text: "Warehouse", icon: <WarehouseIcon />, path: "/warehouse" },
  {
    text: "Purchase Orders",
    icon: <ShoppingCartIcon />,
    path: "/purchase-orders",
  },
  {
    text: "Assets",
    icon: <PrecisionManufacturingIcon />,
    path: "/assets",
    roles: ["ADMIN", "MANAGER", "DISPATCHER"],
  },
  { text: "Vendors", icon: <BusinessIcon />, path: "/vendors" },
  { text: "Invoices", icon: <ReceiptLongIcon />, path: "/invoices" },
  { text: "Contracts", icon: <DescriptionIcon />, path: "/contracts" },
  {
    text: "Calendar",
    icon: <CalendarMonth />,
    path: "/calendar",
    roles: STAFF_OPS,
  },
  {
    text: "Schedule",
    icon: <EventNote />,
    path: "/schedule",
    roles: STAFF_OPS,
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

export const moreNavPaths = moreNav.map((item) => item.path);

export { ALL_OPS };
