import React, { useState } from "react";
import login_background from "../../../assets/images/login_background.svg";
import "../login.css";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { postApi } from "../../../services/axioscall";
import { forgetCredentialsApi } from "../../../services/apiCall";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router";
const ChangePassword = () => {
  const [formData, setFormData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { username } = location.state || {};
  const [formErrors, setFormErrors] = useState({});
  const validateForm = () => {
    const errors = {};

    if (!formData.current_password.trim()) {
      errors.current_password = "Temporary Password is required.";
    }
    if (!formData.new_password.trim()) {
      errors.new_password = "New Password is required.";
    }
    if (!formData.confirm_password.trim()) {
      errors.confirm_password = "Confirm Password is required.";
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
    if (formData.new_password !== formData.confirm_password) {
      toast.error("Passwords do not match.");
      setFormErrors((prev) => ({
        ...prev,
        confirm_password: "Passwords do not match.",
      }));
      setLoading(false); // Stop the loading spinner
      return;
    }

    try {
      const payload = {
        username: username,
        current_password: formData?.current_password,
        new_password: formData?.new_password,
      };
      const response = await postApi(
        forgetCredentialsApi.changePassword,
        payload
      );

      if (response.status === true) {
        toast.success(response?.message);
        navigate("/login");
      } else {
        // toast.error(response?.error);
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.error);
    }
    setLoading(false);
  };
  return (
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
            <div className="form-wrapper">
              <div className="login-text-content">RESET PASSWORD</div>
              <form onSubmit={handleSubmit} className="w-100">
                <div className="input-form w-100 mb-4">
                  <FloatLabel>
                    <InputText
                      id="current_password"
                      name="current_password"
                      type={showPassword ? "text" : "password"}
                      value={formData.current_password}
                      className={`w-100 ${
                        formErrors.current_password ? "p-invalid" : ""
                      }`}
                      onChange={handleChange}
                    />
                    <label htmlFor="current_password">
                      Temporary Password<span style={{ color: "red" }}> *</span>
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
                  {formErrors.current_password && (
                    <small
                      className="p-error"
                      style={{
                        fontSize: "0.75rem",
                        marginLeft: "-187px",
                        display: "block",
                      }}
                    >
                      {formErrors.current_password}
                    </small>
                  )}
                </div>
                <div className="input-form w-100 mb-4">
                  <FloatLabel>
                    <InputText
                      id="new_password"
                      name="new_password"
                      type={showPassword ? "text" : "password"}
                      value={formData.new_password}
                      className={`w-100 ${
                        formErrors.new_password ? "p-invalid" : ""
                      }`}
                      onChange={handleChange}
                    />
                    <label htmlFor="new_password">
                      New Password<span style={{ color: "red" }}> *</span>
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
                  {formErrors.new_password && (
                    <small
                      className="p-error"
                      style={{
                        fontSize: "0.75rem",
                        marginLeft: "-223px",
                        display: "block",
                      }}
                    >
                      {formErrors.new_password}
                    </small>
                  )}
                </div>
                <div className="input-form w-100 mb-4">
                  <FloatLabel>
                    <InputText
                      id="confirm_password"
                      name="confirm_password"
                      type={showPassword ? "text" : "password"}
                      value={formData.confirm_password}
                      className={`w-100 ${
                        formErrors.confirm_password ? "p-invalid" : ""
                      }`}
                      onChange={handleChange}
                    />
                    <label htmlFor="confirm_password">
                      Confirm Password<span style={{ color: "red" }}> *</span>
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
                  {formErrors.confirm_password && (
                    <small
                      className="p-error"
                      style={{
                        fontSize: "0.75rem",
                        marginLeft: "-206px",
                        display: "block",
                      }}
                    >
                      {formErrors.confirm_password}
                    </small>
                  )}
                </div>

                <button
                  className="btn send-btn w-100 mt-1"
                  type="submit"
                  // onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Reset Password"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
