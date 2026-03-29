import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth, AuthProvider } from "./context/AuthContext";
import ProtectedRoute    from "./routes/ProtectedRoute";
import Login             from "./pages/auth/Login";
import Dashboard         from "./pages/dashboard/Dashboard";
import Clients           from "./pages/clients/Clients";
import Projects          from "./pages/projects/Projects";
import ProjectDetail     from "./pages/projects/ProjectDetail";
import Tasks             from "./pages/tasks/Tasks";
import Users             from "./pages/users/Users";
import Costing           from "./pages/costing/Costing";
import Invoices          from "./pages/invoices/Invoices";
import Reports           from "./pages/reports/Reports";
import Files             from "./pages/files/Files";
import ActivityLogs      from "./pages/activity/ActivityLogs";
import Profile  from "./pages/profile/Profile";
import Roles    from "./pages/roles/Roles";
import Settings from "./pages/settings/Settings";

const HomeRedirect = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  const role = (user.role_name || "").trim();
  if (role === 'Super Admin') return <Navigate to="/admin-dashboard" replace />;
  if (role === 'Project Lead') return <Navigate to="/lead-dashboard" replace />;
  if (role === 'Project Head') return <Navigate to="/dashboard" replace />;
  return <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login"        element={<Login />} />
          <Route path="/admin-dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/lead-dashboard"  element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/dashboard"    element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/clients"      element={<ProtectedRoute><Clients /></ProtectedRoute>} />
          <Route path="/projects"     element={<ProtectedRoute><Projects /></ProtectedRoute>} />
          <Route path="/projects/:id" element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
          <Route path="/tasks"        element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
          <Route path="/users"        element={<ProtectedRoute><Users /></ProtectedRoute>} />
          <Route path="/costing"      element={<ProtectedRoute><Costing /></ProtectedRoute>} />
          <Route path="/invoices"     element={<ProtectedRoute><Invoices /></ProtectedRoute>} />
          <Route path="/reports"      element={<ProtectedRoute><Reports /></ProtectedRoute>} />
          <Route path="/files"        element={<ProtectedRoute><Files /></ProtectedRoute>} />
          <Route path="/activity" element={<Navigate to="/activity-logs" replace />} />
          <Route path="/activity-logs" element={<ProtectedRoute><ActivityLogs /></ProtectedRoute>} />
          <Route path="/roles"        element={<ProtectedRoute><Roles /></ProtectedRoute>} />
          <Route path="/settings"     element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/profile"      element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/"             element={<HomeRedirect />} />
          <Route path="*"             element={<HomeRedirect />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;