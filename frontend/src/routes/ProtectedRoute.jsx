import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null; // or loading spinner

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role-based access control
  const adminRoutes = ['/admin-dashboard', '/users', '/roles', '/costing', '/files', '/activity-logs', '/settings']; // routes only for Super Admin
  const isAdminRoute = adminRoutes.some(route => location.pathname === route || location.pathname.startsWith(route));

  if (isAdminRoute && user.role_name !== 'Super Admin') {
    if (user.role_name === 'Project Lead') {
      return <Navigate to="/lead-dashboard" replace />;
    }
    if (user.role_name === 'Project Head') {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  // If trying to access admin dashboard as project lead
  if (location.pathname === '/admin-dashboard' && user.role_name === 'Project Lead') {
    return <Navigate to="/lead-dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;