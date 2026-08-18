import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { ThemeContextProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { AppShell } from "./components/Layout/Layout";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import Kanban from "./pages/Kanban/Kanban";
import DispatcherDashboard from "./pages/DispatcherDashboard/DispatcherDashboard";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import TechnicianDashboard from "./pages/TechnicianDashboard/TechnicianDashboard";
import Users from "./pages/Users/Users";
import Customers from "./pages/Customers/Customers";
import Sites from "./pages/Sites/Sites";
import WorkOrders from "./pages/WorkOrders/WorkOrders";
import Reports from "./pages/Reports/Reports";
import Calendar from "./pages/Calendar/Calendar";
import Schedule from "./pages/Schedule/Schedule";
import Notifications from "./pages/Notifications/Notifications";
import Settings from "./pages/Settings/Settings";
import Profile from "./pages/Profile/Profile";
import Inventory from "./pages/Inventory/Inventory";
import Assets from "./pages/Assets/Assets";
import Contracts from "./pages/Contracts/Contracts";
import Invoices from "./pages/Invoices/Invoices";
import PurchaseOrders from "./pages/PurchaseOrders/PurchaseOrders";
import Vendors from "./pages/Vendors/Vendors";
import Warehouse from "./pages/Warehouse/Warehouse";
import GRN from "./pages/GRN/GRN";
import StockTransfer from "./pages/StockTransfer/StockTransfer";
import Payments from "./pages/Payments/Payments";
import Expenses from "./pages/Expenses/Expenses";
import Quotations from "./pages/Quotations/Quotations";
import PreventiveMaintenance from "./pages/PreventiveMaintenance/PreventiveMaintenance";
import AdvancedSLA from "./pages/AdvancedSLA/AdvancedSLA";
import KnowledgeBase from "./pages/KnowledgeBase/KnowledgeBase";
import CustomerFeedback from "./pages/CustomerFeedback/CustomerFeedback";
import AIAssistant from "./pages/AIAssistant/AIAssistant";
import AuditLogs from "./pages/AuditLogs/AuditLogs";
import SystemHealth from "./pages/SystemHealth/SystemHealth";
import APIMonitoring from "./pages/APIMonitoring/APIMonitoring";
import EmailSMSCenter from "./pages/EmailSMSCenter/EmailSMSCenter";
import RolePermissionManagement from "./pages/RolePermissionManagement/RolePermissionManagement";
import WorkflowAutomation from "./pages/WorkflowAutomation/WorkflowAutomation";
import AIPredictiveAnalytics from "./pages/AIPredictiveAnalytics/AIPredictiveAnalytics";
import MultiTenantManagement from "./pages/MultiTenantManagement/MultiTenantManagement";
import CustomerSelfServicePortal from "./pages/CustomerSelfServicePortal/CustomerSelfServicePortal";
import MobileWorkforceManagement from "./pages/MobileWorkforceManagement/MobileWorkforceManagement";
import AssetLifecycleManagement from "./pages/AssetLifecycleManagement/AssetLifecycleManagement";
import SpaceOccupancyManagement from "./pages/SpaceOccupancyManagement/SpaceOccupancyManagement";
import SustainabilityESGManagement from "./pages/SustainabilityESGManagement/SustainabilityESGManagement";
import SmartBuildingIoTManagement from "./pages/SmartBuildingIoTManagement/SmartBuildingIoTManagement";
import VendorContractManagement from "./pages/VendorContractManagement/VendorContractManagement";
import ParkingTransportationManagement from "./pages/ParkingTransportationManagement/ParkingTransportationManagement";
import SustainabilityEnvironmentalManagement from "./pages/SustainabilityEnvironmentalManagement/SustainabilityEnvironmentalManagement";
import ComplianceRegulatoryManagement from "./pages/ComplianceRegulatoryManagement/ComplianceRegulatoryManagement";
import VisitorManagement from "./pages/VisitorManagement/VisitorManagement";
import ReportsAnalyticsDashboard from "./pages/ReportsAnalyticsDashboard/ReportsAnalyticsDashboard";
import Engineers from "./pages/Engineers/Engineers";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route element={<ProtectedRoute roles={["ADMIN", "MANAGER", "DISPATCHER"]} />}>
            <Route path="/dispatcher-dashboard" element={<DispatcherDashboard />} />
            <Route path="/kanban" element={<Kanban />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/sites" element={<Sites />} />
          </Route>
          <Route path="/users" element={<Users />} />
          <Route path="/engineers" element={<Engineers />} />
          <Route path="/stock-transfer" element={<StockTransfer />} />
          <Route path="/reports-analytics-dashboard" element={<ReportsAnalyticsDashboard />} />
          <Route path="/visitor-management" element={<VisitorManagement />} />
          <Route path="/sustainability-environmental-management" element={<SustainabilityEnvironmentalManagement />} />
          <Route path="/compliance-regulatory-management" element={<ComplianceRegulatoryManagement />} />
          <Route path="/sustainability-esg-management" element={<SustainabilityESGManagement />} />
          <Route path="/parking-transportation-management" element={<ParkingTransportationManagement />} />
          <Route path="/vendor-contract-management" element={<VendorContractManagement />} />
          <Route path="/smart-building-iot-management" element={<SmartBuildingIoTManagement />} />
          <Route path="/space-occupancy-management" element={<SpaceOccupancyManagement />} />
          <Route path="/asset-lifecycle-management" element={<AssetLifecycleManagement />} />
          <Route path="/mobile-workforce-management" element={<MobileWorkforceManagement />} />
          <Route element={<ProtectedRoute roles={["CUSTOMER", "ADMIN", "MANAGER"]} />}>
            <Route path="/customer-self-service-portal" element={<CustomerSelfServicePortal />} />
          </Route>
          <Route path="/multi-tenant-management" element={<MultiTenantManagement />} />
          <Route path="/ai-predictive-analytics" element={<AIPredictiveAnalytics />} />
          <Route path="/role-permission-management" element={<RolePermissionManagement />} />
          <Route path="/workflow-automation" element={<WorkflowAutomation />} />
          <Route path="/email-sms-center" element={<EmailSMSCenter />} />
          <Route path="/preventive-maintenance" element={<PreventiveMaintenance />} />
          <Route path="/api-monitoring" element={<APIMonitoring />} />
          <Route path="/system-health" element={<SystemHealth />} />
          <Route path="/audit-logs" element={<AuditLogs />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/customer-feedback" element={<CustomerFeedback />} />
          <Route path="/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/advanced-sla" element={<AdvancedSLA />} />
          <Route path="/quotations" element={<Quotations />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/payments" element={<Payments />} />
          <Route element={<ProtectedRoute roles={["ADMIN", "MANAGER", "DISPATCHER", "TECHNICIAN"]} />}>
            <Route path="/workorders" element={<WorkOrders />} />
          </Route>
          <Route path="/grn" element={<GRN />} />
          <Route element={<ProtectedRoute roles={["ADMIN", "MANAGER"]} />}>
            <Route path="/reports" element={<Reports />} />
            <Route path="/inventory" element={<Inventory />} />
          </Route>
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/warehouse" element={<Warehouse />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/vendors" element={<Vendors />} />
          <Route path="/purchase-orders" element={<PurchaseOrders />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/contracts" element={<Contracts />} />
          <Route path="/assets" element={<Assets />} />
          <Route element={<ProtectedRoute roles={["ADMIN", "MANAGER", "TECHNICIAN"]} />}>
            <Route path="/technician-dashboard" element={<TechnicianDashboard />} />
          </Route>
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ThemeContextProvider>
  );
}

export default App;
