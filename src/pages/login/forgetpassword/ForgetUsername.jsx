import React, { useState } from "react";
import login_background from "../../../assets/images/login_background.svg";
import "../login.css";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { postApi } from "../../../services/axioscall";
import { forgetCredentialsApi } from "../../../services/apiCall";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
const ForgetUsername = () => {
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
  });
  const [showField, setShowField] = useState("email");
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const navigate = useNavigate();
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
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      // Allow only digits and max 10 characters
      if (!/^\d*$/.test(value) || value.length > 10) return;

      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value,
      }));

      // Show error only if user has typed something but not 10 digits yet
      if (value && value.length !== 10) {
        setFormErrors((prev) => ({
          ...prev,
          phone: "Phone Number must be exactly 10 digits.",
        }));
      } else {
        setFormErrors((prev) => ({
          ...prev,
          phone: "",
        }));
      }

      return;
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
    setFormErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };
  const securityQuestions = [
    { name: "What is your pet’s name?", code: "pet_name" },
    { name: "What is your favorite color?", code: "favorite_color" },
    { name: "What is your birthplace?", code: "birthplace" },
  ];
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
      const payload =
        showField === "email"
          ? { email: formData.email }
          : { phone: formData.phone };
      const response = await postApi(
        forgetCredentialsApi.forgetUsername,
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
              <div className="login-text-content">FORGET USERNAME</div>
              {/* <div className="div">
                Recover using{" "}
                <Link
                  onClick={() => setShowField("email")}
                  className={`text-primary text-decoration-none ${
                    showField === "email" ? "active" : ""
                  }`}
                >
                  Email{" "}
                </Link>
                or{" "}
                <Link
                  onClick={() => setShowField("phone")}
                  className={`text-primary text-decoration-none ${
                    showField === "phone" ? "active" : ""
                  }`}
                >
                  Phone
                </Link>
              </div> */}
              <div className="d-flex gap-2 mt-2 mb-2">
                <div style={{ color: "black" ,fontSize:"15px"}}>Recover Using</div>
                
                <div className="recovery-wrapper d-inline-flex ">
                  <Link
                    onClick={() => setShowField("email")}
                    className={`recovery-option ${
                      showField === "email" ? "active" : ""
                    }`}
                  >
                    Email
                  </Link>
                  <Link
                    onClick={() => setShowField("phone")}
                    className={`recovery-option ${
                      showField === "phone" ? "active" : ""
                    }`}
                  >
                    Phone
                  </Link>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="w-100">
                {/* <div className="input-form w-100 mb-4">
                  <FloatLabel>
                    <InputText
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      className={`w-100 ${formErrors.email ? "p-invalid" : ""}`}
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
                        marginLeft: "-278px",
                        display: "block",
                      }}
                    >
                      {formErrors.email}
                    </small>
                  )}
                </div> */}
                {showField === "email" && (
                  <div className="input-form w-100 mb-4">
                    <FloatLabel>
                      <InputText
                        id="email"
                        type="email"
                        name="email"
                        value={formData?.email}
                        className={`w-100 ${
                          formErrors.email ? "p-invalid" : ""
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
                        className={`w-100 ${
                          formErrors.phone ? "p-invalid" : ""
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
                          marginLeft: "-166px",
                          display: "block",
                        }}
                      >
                        {formErrors.phone}
                      </small>
                    )}
                  </div>
                )}
                <button
                  className="btn send-btn w-100 mt-1"
                  type="submit"
                  // onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Recover Username"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetUsername;
