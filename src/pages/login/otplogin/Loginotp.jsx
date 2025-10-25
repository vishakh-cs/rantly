import React, { useEffect, useState } from "react";
import login_background from "../../../assets/images/login_background.svg";
import "../login.css";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { InputOtp } from "primereact/inputotp";
import { otpLoginApi } from "../../../services/apiCall";
import { postApi } from "../../../services/axioscall";
import { toast } from "react-toastify";
import { Link, useLocation, useNavigate } from "react-router";
import ForgetPassword from "../forgetpassword/ForgetPassword";
import SignIn from "../signin/SignIn";
import Login from "../Login";
import google_image from "../../../assets/images/google_image.svg";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { signInWithGoogle } from "../../../GoogleAuth";
import { Divider } from "primereact/divider";
const adminUserIds = window.env?.VITE_ADMIN_USER_IDS?.split(",") || [];
console.log("Admin User IDs:", adminUserIds);

const Loginotp = ({ user }) => {
  const [showField, setShowField] = useState("email");
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [openDialog, setOpenDialog] = useState(false);

  const [timeLeft, setTimeLeft] = useState(300);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    otp: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [token, setTokens] = useState();

  const validateForm = () => {
    const errors = {};

    if (showField === "email" && !formData.email.trim()) {
      errors.email = "Email is required.";
    }
    if (showField === "phone" && !formData.phone.trim()) {
      errors.phone = "Phone is required.";
    }

    return errors;
  };

  const [showOtp, setShowOtp] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
    setFormErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setLoading(false);
      return;
    }

    try {
      const payload =
        showField === "email"
          ? { email: formData.email }
          : { phone: formData.phone };
      const response = await postApi(otpLoginApi.otpLogin, payload);

      if (response.status === true) {
        setShowOtp(true);
        setTokens("");
      } else {
        setTokens("");
        toast.error(response?.error);
      }
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };
  const handleResendOtp = async () => {
    setTokens(""); // Clear the OTP input field
    setTimeLeft(300); // Reset timer to 5 minutes
    setLoading(true);
    try {
      const payload =
        showField === "email"
          ? { email: formData.email }
          : { phone: formData.phone };

      const response = await postApi(otpLoginApi.otpLogin, payload);

      if (response.status === true) {
        toast.success("OTP resent successfully");
      } else {
        toast.error(response?.error || "Failed to resend OTP");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error resending OTP");
    }
    setLoading(false);
  };
  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Google login failed:", error);
    }
  };
  const handleAdminLogin = () => {
    navigate("/admin-dashboard");
  };

  const handleUserLogin = () => {
    navigate("/dashboard");
  };
  useEffect(() => {
    if (user) {
      if (adminUserIds.includes(user.uid)) {
        setOpenDialog(true);
      } else {
        navigate("/dashboard");
        window.location.reload();
      }
    }
  }, [user, navigate]);
  const handleSubmitOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setLoading(false);
      return;
    }

    try {
      const payload =
        showField === "email"
          ? { email: formData.email, otp: token }
          : { phone: formData.phone, otp: token };

      const response = await postApi(otpLoginApi.verifyOtp, payload);
      sessionStorage.setItem("userData", JSON.stringify(response));

      if (response.status === true) {
        navigate("/dashboard", { state: { email: response.email } });
        toast.success(response?.message || "OTP verified successfully");
        window.location.reload();
      } else {
        setTokens(""); // Clear OTP field
        setTimeLeft(0);
        toast.error("Invalid OTP");
      }
    } catch (error) {
      console.error(error);
      setTokens(""); // Clear OTP field on error too
      toast.error("Something went wrong");
    }
    setLoading(false);
  };

  useEffect(() => {
    let interval;

    if (showOtp && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval); // clean up the interval
  }, [showOtp, timeLeft]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec
      .toString()
      .padStart(2, "0")}`;
  };
  return (
    <div className="login-wrapper container-fluid min-vh-100 d-flex align-items-center">
      <div className="row m-0 w-100">
        <div className="col-lg-6 p-0">
          <div className="login-left">
            <div className="left-image mt-5">
              <img src={login_background} alt="login_image" />
            </div>
          </div>
        </div>
        <div className="login-right-part col-lg-6 d-flex align-items-center justify-content-center">
          <div className="login-right text-center">
            <div className="form-wrapper">
              <div className="text-primary-text text-2xl font-semibold ml-1 text-left mb-4">OTP LOGIN</div>

              {!showOtp && (
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-full mb-6 flex justify-between h-8 items-center">
                    <p className="text-gray-800 text-center font-medium mb-0">Send OTP to</p>

                    <div className="flex items-center bg-primary text-white rounded-full p-1">
                      {['email', 'phone'].map((type) => (
                        <span
                          key={type}
                          onClick={() => setShowField(type)}
                          className={`px-4 py-1 rounded-full text-sm font-semibold mx-1 transition-all duration-200 cursor-pointer ${showField === type
                            ? 'bg-white text-primary shadow-sm'
                            : 'text-white hover:bg-primary/70'
                            }`}
                        >
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSendOtp} className="w-100">
                    {showField === "email" && (
                      <div className="input-form w-100 mb-4">
                        <FloatLabel>
                          <InputText
                            id="email"
                            type="email"
                            name="email"
                            value={formData?.email}
                            className={`w-100 ${formErrors.email ? "p-invalid" : ""
                              }`}
                            onChange={handleChange}
                          />
                          <label htmlFor="email">
                            Email<span style={{ color: "red" }}> *</span>
                          </label>
                        </FloatLabel>
                        {formErrors.email && (
                          <small
                            className="p-error"
                            style={{
                              fontSize: "0.75rem",
                              marginLeft: "-276px",
                              display: "block",
                            }}
                          >
                            {formErrors.email}
                          </small>
                        )}
                      </div>
                    )}

                    {showField === "phone" && (
                      <div className="input-form w-100 mb-4">
                        <FloatLabel>
                          <InputText
                            id="phone"
                            type="number"
                            name="phone"
                            value={formData?.phone}
                            className={`w-100 ${formErrors.phone ? "p-invalid" : ""
                              }`}
                            onChange={handleChange}
                          />
                          <label htmlFor="phone">
                            Phone<span style={{ color: "red" }}> *</span>
                          </label>
                        </FloatLabel>
                        {formErrors.phone && (
                          <small
                            className="p-error"
                            style={{
                              fontSize: "0.75rem",
                              marginLeft: "-276px",
                              display: "block",
                            }}
                          >
                            {formErrors.phone}
                          </small>
                        )}
                      </div>
                    )}

                    <div className="div mt-3">
                      <button
                        className="btn send-btn bg-teal-500! w-100"
                        type="submit"
                        // onClick={handleSendOtp}
                        disabled={loading}
                      >
                        {loading ? "Sending..." : "Send OTP"}
                      </button>
                    </div>
                  </form>

                  <div className="mt-0 w-full">
                    <Divider layout="horizontal">OR</Divider>

                    <div className="flex flex-col gap-3 justify-center items-center">
                      <button
                        type="button"
                        className="btn btn-outline-primary google-btn w-100 d-flex align-items-center justify-content-center gap-2"
                        onClick={handleGoogleLogin}
                      >
                        <img
                          src={google_image}
                          alt="google"
                          style={{ width: "20px", height: "20px" }}
                        />
                        Sign in with Google
                      </button>

                      <Link to="/login" className="w-100">
                        <button
                          type="button"
                          className="btn btn-outline-primary login-btn w-100"
                        >
                          Login with Credentials
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {showOtp && (
                <>
                  <div className="input-form my-3">
                    <InputOtp
                      value={token}
                      onChange={(e) => setTokens(e.value)}
                      length={6}
                    />
                  </div>
                  <div className="mt-2 mb-2 text-muted">
                    Time Remaining: {formatTime(timeLeft)}
                  </div>
                  <div className="div mt-3">
                    <button
                      className="btn btn-secondary me-2"
                      onClick={handleResendOtp}
                    >
                      Resend OTP
                    </button>
                    <button
                      className="btn btn-success"
                      onClick={handleSubmitOtp}
                      disabled={loading}
                    >
                      {loading ? "Sending..." : "Verify"}
                    </button>
                  </div>
                </>
              )}

              {pathname === "/register" && <SignIn />}
              {pathname === "/login" && <Login />}
              {pathname === "/forgetpassword" && <ForgetPassword />}
            </div>
          </div>
        </div>
        <Dialog open={openDialog} onClose={handleUserLogin}>
          <DialogTitle>Choose Login Role</DialogTitle>
          <DialogContent>
            <p>You have admin privileges. Choose how you want to log in:</p>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleAdminLogin}
              color="primary"
              variant="contained"
            >
              Admin
            </Button>
            <Button
              onClick={handleUserLogin}
              color="secondary"
              variant="contained"
            >
              User
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
};

export default Loginotp;
