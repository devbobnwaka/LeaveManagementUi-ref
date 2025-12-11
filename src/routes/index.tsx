import { Routes, Route } from "react-router";
import AuthLayout from "@/layouts/AuthLayout";
import MainLayout from "@/layouts/MainLayout";
import LoginPage from "@/pages/auth/login";
import RegisterPage from "@/pages/auth/register";
import HomePage from "@/pages/home";
import AdminDashboardPage from "@/pages/dashboard/dashboard";
import EmployeeLeavePage from "@/pages/leave/employee/leave";
import LeaveRequestPage from "@/pages/leave/admin/leave-requests";
import LeaveBalance from "@/pages/leave/admin/leave-balance";
import PortalPage from "@/pages/leave/employee/portal";
import NotFoundPage from "@/pages/not-found";
import ProtectedRoute from "./ProtectedRoutes";
import PublicRoute from "./PublicRoute";

import EmployeePage from "@/pages/leave/admin/organization/employee";

const AppRoutes = () => (
  <Routes>
    {/* Public Auth Routes */}
    <Route element={<AuthLayout />}>
      <Route
        path="/auth/login"
        element={
          <PublicRoute restricted>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/auth/register"
        element={
          <PublicRoute restricted>
            <RegisterPage />
          </PublicRoute>
        }
      />
    </Route>

    {/* Protected Main Routes */}
    <Route
      element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<AdminDashboardPage />} />
      <Route path="/leave" element={<LeaveRequestPage />} />
      <Route path="/leave-balance" element={<LeaveBalance />} />
      <Route path="/portal" element={<PortalPage />} />
      <Route path="/employee-leave" element={<EmployeeLeavePage />} />
      <Route path="/organization/employees" element={<EmployeePage />} />
    </Route>

    {/* Catch-all */}
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default AppRoutes;
