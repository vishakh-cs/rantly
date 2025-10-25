import { Navigate } from "react-router-dom";

const AdminRoute = ({ user, children }) => {
  // Fetch admin user IDs from .env
  const adminUserIds = import.meta.env.VITE_ADMIN_USER_IDS?.split(",") || [];

  // If no user or user is not an admin, redirect to login
  if (!user || !adminUserIds.includes(user.uid)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;
