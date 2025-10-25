import React, { useEffect, useState } from "react";
import login_background from "../../../assets/images/login_background.svg";
import "../login.css";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { getApi, postApi } from "../../../services/axioscall";
import { forgetCredentialsApi, loginApi } from "../../../services/apiCall";
import { toast } from "react-toastify";
import { Dropdown } from "primereact/dropdown";
import { useNavigate } from "react-router";

const ForgetPassword = () => {
  const [formData, setFormData] = useState({
    username: "",
    security_question: "",
    security_answer: "",
  });
  const [securityQuestions, setSecurityQuestions] = useState();

  const [username, setusername] = useState("");
  const [status, setStatuss] = useState("");
  const navigate = useNavigate();
  const [formErrors, setFormErrors] = useState({});

  const [loading, setLoading] = useState(false);

  const getSecurityQuestions = async () => {
    try {
      const response = await getApi(loginApi.securityQuestions);
      if (response && response.questions) {
        const formattedQuestions = response.questions.map((q) => ({
          name: q, // used by optionLabel="name"
          code: q, // used by value
        }));
        setSecurityQuestions(formattedQuestions);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getSecurityQuestions();
  }, []);
  const validateForm = () => {
    const errors = {};

    if (!formData.username.trim()) {
      errors.username = "Username is required.";
    }
    if (!formData.security_question.trim()) {
      errors.security_question = "Security Question is required.";
    }
    if (!formData.security_answer.trim()) {
      errors.security_answer = "Security Answer is required.";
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
  // const securityQuestions = [
  //   { name: "What is your pet’s name?", code: "pet_name" },
  //   { name: "What is your favorite color?", code: "favorite_color" },
  //   { name: "What is your birthplace?", code: "birthplace" },
  // ];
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
        security_question: formData?.security_question,
        security_answer: formData?.security_answer,
      };
      const response = await postApi(
        forgetCredentialsApi.forgetPassword,
        payload
      );

      if (response.status === true) {
        toast.success(response?.message);
        navigate("/changepassword", { state: { username: response.username } });
        setusername(response.username);
        setStatuss(response.status);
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
              <div className="login-text-content">FORGET PASSWORD</div>
              <div className="text-left">Recover using</div>
              <form onSubmit={handleSubmit} className="w-100">
                <div className="input-form w-100 mb-4">
                  <FloatLabel>
                    <InputText
                      id="username"
                      name="username"
                      type="username"
                      value={formData.username}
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
                <div className="input-form w-100 mb-4">
                  <FloatLabel>
                    <Dropdown
                      id="security_question"
                      name="security_question"
                      value={formData.security_question}
                      options={securityQuestions}
                      className={`w-100 ${formErrors.security_question ? "p-invalid" : ""
                        }`}
                      optionLabel="name"
                      optionValue="name"
                      onChange={handleChange}
                    />
                    <label htmlFor="security_question">
                      Security Question<span style={{ color: "red" }}> *</span>
                    </label>
                  </FloatLabel>
                  {formErrors.security_question && (
                    <small
                      className="p-error"
                      style={{
                        fontSize: "0.75rem",
                        marginLeft: "-201px",
                        display: "block",
                      }}
                    >
                      {formErrors.security_question}
                    </small>
                  )}
                </div>

                <div className="input-form w-100 mb-4">
                  <FloatLabel>
                    <InputText
                      id="security_answer"
                      name="security_answer"
                      type="text"
                      value={formData.security_answer}
                      className={`w-100 ${formErrors.security_answer ? "p-invalid" : ""
                        }`}
                      onChange={handleChange}
                    />
                    <label htmlFor="security_answer">
                      Security Answer<span style={{ color: "red" }}> *</span>
                    </label>
                  </FloatLabel>
                  {formErrors.security_answer && (
                    <small
                      className="p-error"
                      style={{
                        fontSize: "0.75rem",
                        marginLeft: "-201px",
                        display: "block",
                      }}
                    >
                      {formErrors.security_answer}
                    </small>
                  )}
                </div>
                <button
                  className="btn send-btn w-100 mt-1"
                  type="submit"
                  // onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Recover Password"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* {status === true ? 
      <ChangePassword 
      username={username} 
      /> : null} */}
    </div>
  );
};

export default ForgetPassword;
