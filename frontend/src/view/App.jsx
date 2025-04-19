import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import NotFound from "../pages/NotFound";
import Dashboard from "../pages/admin/Dashboard";
import { AdminLayout } from "../components/layout/AdminLayout";
import UserLayout from "../components/layout/UserLayout";
import UserHome from "../pages/user/UserHome";
import ColorPage from "../pages/Color";
import CustomerList from "../pages/admin/CustomerList";
import EmployeeList from "../pages/admin/EmployeeList";
import AppointmentList from "../pages/admin/AppointmentList";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import ResetPassword from "../pages/ResetPassword";
import RequireAdmin from "../components/RequireAdmin";
import ServiceList from "../pages/admin/ServiceList";
import DeviceTemplateList from "../pages/admin/deviceTemplateList";
import EmployeeWorkList from "../pages/admin/EmployeeWorkList";
import RepairStatusList from "../pages/admin/RepairStatusList";
import UpdatingView from "../pages/UpdatingView";

const queryClient = new QueryClient();

// Placeholder component for admin sidebar menu items
const PlaceholderPage = ({ title }) => (
  <div className="p-4 border rounded-lg bg-white shadow-sm">
    <h1 className="text-2xl font-bold mb-4">{title} Page</h1>
    <p className="text-gray-500">This is a placeholder for the {title} page.</p>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Default route redirects to user home */}
          <Route path="/" element={<Navigate to="/user" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminLayout>
                  <Outlet />
                </AdminLayout>
              </RequireAdmin>
            }
          >
            <Route path="signup" element={<SignUp />} />
            <Route index element={<Dashboard />} />
            {/* Authentication routes */}
            <Route path="customer" element={<CustomerList />} />
            <Route path="employee" element={<EmployeeList />} />
            <Route path="appointment-list" element={<AppointmentList />} />
            <Route path="employee-work" element={<EmployeeWorkList />} />
            <Route path="repair-status-device" element={<RepairStatusList />} />
            <Route path="device-template" element={<DeviceTemplateList />} />
            <Route path="service" element={<ServiceList />} />

            {/*Update In Future*/}
            <Route path="role" element={<UpdatingView />} />
            <Route path="equipment-list" element={<UpdatingView />} />
            <Route path="invoice" element={<UpdatingView />} />
            <Route path="payment" element={<UpdatingView />} />

            {/* Profile routes */}
            <Route
              path="profile/edit"
              element={<PlaceholderPage title="Edit Profile" />}
            />
            <Route
              path="profile/view"
              element={<PlaceholderPage title="View Profile" />}
            />
            <Route
              path="profile/social"
              element={<PlaceholderPage title="Social Profile" />}
            />
            <Route
              path="billing"
              element={<PlaceholderPage title="Billing" />}
            />
            {/* Utilities routes */}
            <Route
              path="typography"
              element={<PlaceholderPage title="Typography" />}
            />
            <Route path="color" element={<ColorPage />} />
            <Route path="shadow" element={<PlaceholderPage title="Shadow" />} />
            {/* Support routes */}
            <Route
              path="sample"
              element={<PlaceholderPage title="Sample Page" />}
            />
            <Route
              path="documentation"
              element={<PlaceholderPage title="Documentation" />}
            />
            <Route path="review" element={<PlaceholderPage title="Review" />} />
          </Route>

          {/* User Routes */}
          <Route path="/user" element={<UserLayout />}>
            <Route path="" element={<UserHome />} />
            {/* Add more user routes here */}
          </Route>

          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
