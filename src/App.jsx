import "primereact/resources/themes/lara-light-indigo/theme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "./Firebase";
import Home from "./pages/home";
import Login from "./pages/login/Login";
import Dashboard from "./dashboard/Dashboard";
import AboutRantly from "./pages/aboutrantly";
import WhyRantly from "./pages/whyrantly";
import Admin_Dashboard from "./components/admin-dashboard/admin-dashboard";
import TermsandPolicy from "./pages/footer/TermsandPolicy";
import Loginotp from "./pages/login/otplogin/Loginotp";
import SignIn from "./pages/login/signin/SignIn";
import ForgetPassword from "./pages/login/forgetpassword/ForgetPassword";
import ForgetUsername from "./pages/login/forgetpassword/ForgetUsername";
import ChangePassword from "./pages/login/forgetpassword/ChangePassword";
import PhycraticsLayout from "./pages/Phycratics/Layout";
import PsycraticsUsers from "./pages/Phycratics/Users";
import PhycraticsDashboard from "./pages/Phycratics/PsycraticsDashboard";
import PhycraticsOverview from "./pages/Phycratics/Overview";
import ProtectedRoute from "./routes/ProtectedRoutes";
import GuestRoute from "./routes/GestRoutes";
import Notification from "./pages/Phycratics/Notification";

// Admin Route Protection Component
const AdminRoute = ({ user, children }) => {
  const adminUserIds = window.env?.VITE_ADMIN_USER_IDS?.split(",") || [];
  console.log("Admin User IDs:", adminUserIds);

  // Redirect to login if the user is not authenticated or not an admin
  if (!user || !adminUserIds.includes(user.uid)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });

    return () => unsubscribe();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <SignIn />
            </GuestRoute>
          }
        />
        <Route
          path="/loginotp"
          element={
            <GuestRoute>
              <Loginotp user={user} />
            </GuestRoute>
          }
        />

        <Route path="/aboutus" element={<AboutRantly />} />
        <Route path="/whyrantly" element={<WhyRantly />} />
        <Route path="/termsandpolicy" element={<TermsandPolicy />} />
        <Route path="/forgetpassword" element={<ForgetPassword />} />
        <Route path="/forgetusername" element={<ForgetUsername />} />
        <Route path="/changepassword" element={<ChangePassword />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["patient", "user"]}>
              <Dashboard user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/psychiatrist"
          element={
            <ProtectedRoute allowedRoles={["psychiatrist"]}>
              <PhycraticsLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<PhycraticsDashboard />} />
          <Route path="overview/:userId" element={<PhycraticsOverview />} />
          <Route path="notifications" element={<Notification />} />
        </Route>

        {/* Protected Admin Route */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute user={user}>
              <Admin_Dashboard user={user} />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
