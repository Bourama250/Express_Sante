import { Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";
import HomePage from "../features/home/pages/HomePage";
import ServicesPage from "../features/services/pages/ServicesPage";
import ClinicPage from "../features/clinic/pages/ClinicPage";
import BlogPage from "../features/content/pages/BlogPage";
import BookingPage from "../features/booking/pages/BookingPage";
import ServiceCard from "../features/services/components/ServiceCard";
import CalendarPage from "../features/scheduling/pages/CalendarPage";
import PublicNavbar from "../shared/ui/PublicNavbar";
import AddService from "../features/services/pages/AddServicePage";
import LoginPage from "../features/auth/pages/LoginPage";
import RequireAuth from "../features/auth/routing/RequireAuth";
import UserFormRoute from "../features/users/routing/UserFormRoute";
import PatientDashboardPage from "../features/dashboard/patient/pages/PatientDashboardPage";
import AgentDashboardPage from "../features/dashboard/agent/pages/AgentDashboardPage";
import SupervisorDashboardPage from "../features/dashboard/supervisor/pages/SupervisorDashboardPage";
import AdminDashboardPage from "../features/dashboard/admin/pages/AdminDashboardPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/agence" element={<ClinicPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/add" element={<UserFormRoute />} />
      </Route>

      <Route
        path="/addservice"
        element={
          <RequireAuth roles={["admin"]}>
            <AddService />
          </RequireAuth>
        }
      />
      <Route path="/service" element={<ServiceCard />} />
      <Route path="/reserver" element={<BookingPage />} />
      <Route
        path="/calendar"
        element={
          <RequireAuth roles={["admin", "superviseur", "agent"]}>
            <CalendarPage />
          </RequireAuth>
        }
      />
      <Route path="/header" element={<PublicNavbar />} />
      <Route
        path="/patient"
        element={
          <RequireAuth roles={["patient"]}>
            <PatientDashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path="/sup"
        element={
          <RequireAuth roles={["superviseur"]}>
            <SupervisorDashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path="/agentsante"
        element={
          <RequireAuth roles={["agent"]}>
            <AgentDashboardPage />
          </RequireAuth>
        }
      />
      <Route
        path="/admin"
        element={
          <RequireAuth roles={["admin"]}>
            <AdminDashboardPage />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
