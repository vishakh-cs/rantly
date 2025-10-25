import { Navigate } from "react-router-dom";

const GuestRoute = ({ children }) => {
  const userData = JSON.parse(sessionStorage.getItem("userData"));

  if (userData?.access_token) {
    const roleRoutes = {
      psychiatrist: "/psychiatrist/dashboard",
      admin: "/admin-dashboard",
      patient: "/dashboard",
      user: "/dashboard",
    };

    const redirectPath = roleRoutes[userData?.role] || "/dashboard";
    return <Navigate to={redirectPath} replace />;
  }

  return children;
};

export default GuestRoute;
