import React, { useEffect, useRef, useState } from "react";
import "./login.css";
import { Link, useLocation, useNavigate } from "react-router";
import login_background from "../../assets/images/login_background.svg";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { postApi } from "../../services/axioscall";
import { loginApi } from "../../services/apiCall";
import { toast } from "react-toastify";
import { Divider } from 'primereact/divider';

const adminUserIds = window.env?.VITE_ADMIN_USER_IDS?.split(",") || [];
console.log("Admin User IDs:", adminUserIds);

const Login = () => {
  const navigate = useNavigate();
  // const { pathname } = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  // const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toggleForm, setToggleForm] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};

    if (!formData.username.trim()) {
      errors.username = "Username is required.";
    }
    if (!formData.password.trim()) {
      errors.password = "Password is required.";
    }

    return errors;
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      setLoading(false);
      return;
    }

    try {
      const payload = {
        username: formData?.username,
        password: formData?.password,
      };

      const response = await postApi(loginApi.login, payload);

      if (response?.status === true) {
        sessionStorage.setItem("userData", JSON.stringify(response));

        const roleRoutes = {
          psychiatrist: "/psychiatrist/dashboard",
          // admin: "/admin/dashboard",
          patient: "/dashboard",
        };

        const redirectPath = roleRoutes[response?.role] || "/dashboard";
        navigate(
          redirectPath,
          { state: { username: response.username } },
          { replace: true }
        );

        // toast.success(response?.message);
      } else {
        toast.error(response?.error);
      }
    } catch (error) {
      console.error("Login error:", error?.response?.data?.error || error);
      toast.error(error?.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setFormData({
      username: "",
      password: "",
    });
  };


  return (
    <>
      <div className="login-wrapper container-fluid min-vh-100 d-flex align-items-center">
        <div className="row m-0 w-100">
          <div className="col-lg-6 p-0">
            <div className="login-left">
              <div className="left-image">
                <img src={login_background} alt="login_image" />
              </div>
            </div>
          </div>

          <div className="login-right-part col-lg-6 d-flex align-items-center justify-content-center">
            <div className="login-right text-center">

              <div className="form-wrapper flex flex-col  text-left">
                <div className="text-primary-text text-2xl font-semibold ml-1">LOGIN</div>

                <form onSubmit={handleSubmit} className="w-100">
                  <div className="text-lg w-100 mb-4 mt-2">
                    <FloatLabel>
                      <InputText
                        id="username"
                        name="username"
                        type="text"
                        size="small"
                        value={formData?.username}
                        className={`w-100 ${formErrors.username ? "p-invalid" : ""
                          }`}
                        onChange={handleChange}
                      />
                      <label htmlFor="username">
                        Username<span style={{ color: "red" }}> *</span>
                      </label>
                    </FloatLabel>
                    {formErrors.username && (
                      <small
                        className="p-error"
                        style={{
                          fontSize: "0.75rem",
                          marginLeft: "-252px",
                          display: "block",
                        }}
                      >
                        {formErrors.username}
                      </small>
                    )}
                  </div>

                  <div className="input-form mt-0 w-100 mt-3 mb-4">
                    <FloatLabel>
                      <InputText
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData?.password}
                        className={`w-100 ${formErrors.password ? "p-invalid" : ""
                          }`}
                        onChange={handleChange}
                        style={{ paddingRight: "30px" }}
                      />
                      <label htmlFor="password">
                        Password<span style={{ color: "red" }}> *</span>
                      </label>
                      <span
                        onClick={() => setShowPassword((prev) => !prev)}
                        style={{
                          position: "absolute",
                          top: "50%",
                          right: "10px",
                          transform: "translateY(-50%)",
                          cursor: "pointer",
                          color: "#6c757d",
                          zIndex: 2,
                        }}
                      >
                        {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                      </span>
                    </FloatLabel>
                    {formErrors.password && (
                      <small
                        className="p-error"
                        style={{
                          fontSize: "0.75rem",
                          marginLeft: "-252px",
                          display: "block",
                        }}
                      >
                        {formErrors.password}
                      </small>
                    )}
                  </div>
                  <button
                    className="btn send-btn w-100 mt-1 "
                    type="submit"
                    // onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading ? "Loading..." : "Login"}
                  </button>
                </form>

                <div className="otp-text small">
                  Forget your password?{" "}
                  <Link
                    to="/forgetpassword"
                    className="text-primary text-underline"
                  >
                    Forget Password
                  </Link>
                </div>
                <div className="otp-text small">
                  Forget your username?{" "}
                  <Link
                    to="/forgetusername"
                    className="text-primary text-underline"
                  >
                    Forget Username
                  </Link>
                </div>
                <Divider align="center" type="solid">
                  <span >OR</span>
                </Divider>
                <div className="text-center">
                  <>
                    Don't have an account yet?{" "}
                    <Link
                      to="/register"
                      className="text-primary text-decoration-none"
                    >
                      Sign Up
                    </Link>
                  </>
                </div>


              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Login;
