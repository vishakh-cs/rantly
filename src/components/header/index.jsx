import React, { useEffect, useState } from "react";
import rantly_logo1 from "../../assets/images/rantly_logo1.png";
import LogoWhite from "../../assets/images/logo_white.png";
import "./header.css";
import { useLocation, useNavigate } from "react-router";
import { Navbar, Nav, Container } from "react-bootstrap";
import { ToggleButton } from "primereact/togglebutton";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { getAuth } from "firebase/auth";
const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [checked, setChecked] = useState(() => {
    return localStorage.getItem("darkMode") !== "false";
  });
  const handleLogout = async () => {
    try {
      // Sign out from Firebase (covers Google and email/password logins)
      const auth = getAuth();
      await auth.signOut();

      // Clear all local/session storage data
      localStorage.clear();
      sessionStorage.clear();

      // Optionally remove cookies if OTP login uses them
      document.cookie = ""; // Clear all cookies (or target specific ones if needed)

      // Redirect to login page or homepage
      navigate("/");

      console.log("User signed out successfully from all methods");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  // const handleLogout = () => {
  //   auth
  //     .signOut()
  //     .then(() => {
  //       sessionStorage.clear();
  //       navigate("/");
  //       console.log("User signed out successfully");
  //     })
  //     .catch((error) => {
  //       console.error("Error signing out: ", error);
  //     });
  // };
  const accept = () => {
    handleLogout();
  };

  const reject = () => { };
  const confirmBox = () => {
    confirmDialog({
      message: "Are you sure you want to Logout?",
      header: "Confirmation",
      icon: "pi pi-exclamation-triangle",
      defaultFocus: "accept",
      acceptClassName: "p-button-danger",
      accept,
      reject,
    });
  };

  const handleDarkToggleMode = () => {
    setChecked((prev) => {
      const newMode = !prev;
      document.body.classList.toggle("dark-mode", newMode);
      localStorage.setItem("darkMode", newMode); // Save the mode to localStorage

      sessionStorage.setItem("darkMode", newMode);

      return newMode;
    });
  };

  useEffect(() => {
    // Initialize mode from localStorage
    const savedMode = localStorage.getItem("darkMode") === "true";
    document.body.classList.toggle("dark-mode", savedMode);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <Navbar
      bg=""
      expand="lg"
      className={`header ${checked ? "dark" : "light"}`}
    >
      <Container>
        <ConfirmDialog />
        <Navbar.Brand onClick={() => navigate("/")}>
          <img src={rantly_logo1} alt="logo" className="logo" />
          <img src={LogoWhite} alt="logo" className="white_logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto d-flex gap-3 nav-center align-items-center">
            {/* <Nav.Link
              href="#"
              className={`btn1 ${isActive("/aboutus") ? "active" : ""}`}
              onClick={() => navigate("/aboutus")}
            >
              About Rantly
            </Nav.Link> */}
            {/* <Nav.Link
              href="#"
              className={`btn1 ${isActive("/dashboard") ? "active" : ""}`}
              onClick={() => navigate("/login")}
            >
              Why Ranting
            </Nav.Link> */}
            {/* <Nav.Link
              href="#"
              className={`btn1 ${isActive("/whyrantly") ? "active" : ""}`}
              onClick={() => navigate("/whyrantly")}
            >
              Why Rantly
            </Nav.Link> */}
            {location.pathname.includes("dashboard") && (
              <Nav.Link className="btn1" onClick={confirmBox}>
                Logout
              </Nav.Link>
            )}

            <ToggleButton
              onLabel=""
              offLabel=""
              onIcon="pi pi-sun"
              offIcon="pi pi-moon"
              checked={checked}
              onChange={handleDarkToggleMode}
              className="w-8rem"
            />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
