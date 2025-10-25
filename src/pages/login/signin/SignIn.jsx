import React, { useCallback, useEffect, useState } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Dropdown } from "primereact/dropdown";
import "../login.css";
import { getApi, postApi } from "../../../services/axioscall";
import { loginApi } from "../../../services/apiCall";
import { Link, useNavigate, useLocation } from "react-router"; // ✅ Added useLocation
import { toast } from "react-toastify";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import login_background from "../../../assets/images/login_background.svg";
import { debounce } from "lodash";
import { Divider } from "primereact/divider";
import { BASE_URL } from "../../../services/api"  // ✅ Add this at top




const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isUsernameAvailable, setIsUsernameAvailable] = useState(null);
  const [loading, setLoading] = useState(false);
  const [securityQuestions, setSecurityQuestions] = useState();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    phone: "",
    security_question: "",
    security_answer: "",
  });

  const navigate = useNavigate();
  const location = useLocation(); // ✅ For reading physio_id from URL
  const [physioId, setPhysioId] = useState(null); // ✅ Store physio_id if present

  const getSecurityQuestions = async () => {
    try {
      const response = await getApi(loginApi.securityQuestions);
      if (response && response.questions) {
        const formattedQuestions = response.questions.map((q) => ({
          name: q,
          code: q,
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

  // ✅ Extract physio_id from query params
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const id = queryParams.get("physio_id");
    if (id) {
      setPhysioId(id);
    }
  }, [location]);

  const clearForm = () => {
    setFormData({
      username: "",
      password: "",
      email: "",
      phone: "",
      security_question: "",
      security_answer: "",
    });
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.username.trim()) {
      errors.username = "Username is required.";
    }
    if (!formData.password.trim()) {
      errors.password = "Password is required.";
    }
    if (!formData.security_question) {
      errors.security_question = "Security question is required.";
    }
    if (!formData.security_answer.trim()) {
      errors.security_answer = "Security answer is required.";
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "username") {
      debouncedCheckUsername(value);
    }
    if (name === "phone") {
      if (!/^\d*$/.test(value) || value.length > 10) return;
      setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
      if (value && value.length !== 10) {
        setFormErrors((prev) => ({
          ...prev,
          phone: "Phone Number must be exactly 10 digits.",
        }));
      } else {
        setFormErrors((prev) => ({ ...prev, phone: "" }));
      }
      return;
    }
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
    setFormErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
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
        email: formData?.email,
        phone: formData?.phone,
        security_question: formData?.security_question?.name,
        security_answer: formData?.security_answer,
        physio_id: physioId ? physioId : "rantly", // ✅ Add physio_id here
      };
      const response = await postApi(loginApi.register, payload);

      if (response.status === true) {
        toast.success(response?.message);

        // ✅ If physioId exists, call backend to link patient
        if (physioId) {
          try {
            const userId = response.data?.user_id;
            const addPatientPayload = {
              physio_id: physioId,
              patient_id: userId, // ✅ Ensure backend returns user_id
              patient_name: formData.email,
            };
            await postApi(`${BASE_URL}/physio/add_patient`, addPatientPayload);
            toast.success("Linked with Physio successfully!");
          } catch (err) {
            toast.error("Failed to link with Physio");
            console.error(err);
          }
        }

        clearForm();
        navigate("/login");
      } else {
        toast.error(response?.error);
      }
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.error);
    }
    setLoading(false);
  };

  const checkUsernameAvailability = async (username) => {
    try {
      const response = await postApi(loginApi.checkusername, { username });
      if (response?.exists) {
        setIsUsernameAvailable(true);
        setFormErrors((prev) => ({ ...prev, username: response?.message }));
      } else {
        setIsUsernameAvailable(false);
        setFormErrors((prev) => ({ ...prev, username: response?.message }));
      }
    } catch (error) {
      console.error("Username check failed:", error);
    }
  };

  const debouncedCheckUsername = useCallback(
    debounce(checkUsernameAvailability, 500),
    []
  );

  const formFields = [
    { id: "username", name: "username", type: "text", label: "Username", required: true, showValidation: true, isValid: isUsernameAvailable },
    { id: "password", name: "password", type: showPassword ? "text" : "password", label: "Password", required: true, isPassword: true },
    { id: "email", name: "email", type: "email", label: "Email" },
    { id: "phone", name: "phone", type: "text", label: "Phone" },
    { id: "security_question", name: "security_question", type: "dropdown", label: "Security Question", required: true, options: securityQuestions },
    { id: "security_answer", name: "security_answer", type: "text", label: "Security Answer", required: true },
  ];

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
              <div className="form-wrapper">
                <div className="text-primary-text text-2xl font-semibold ml-1 mb-4 text-left">REGISTER</div>

                <form onSubmit={handleSubmit} className="w-100">
                  {formFields.map((field) => (
                    <div key={field.id} className="input-form w-100 mb-4 relative">
                      <FloatLabel>
                        {field.type === "dropdown" ? (
                          <Dropdown
                            id={field.id}
                            name={field.name}
                            value={formData[field.name]}
                            options={field.options}
                            className={`w-100 ${formErrors[field.name] ? "p-invalid" : ""}`}
                            optionLabel="name"
                            onChange={handleChange}
                          />
                        ) : (
                          <>
                            <InputText
                              id={field.id}
                              name={field.name}
                              type={field.type}
                              value={formData[field.name]}
                              onChange={handleChange}
                              className={`w-100  ${
                                field.showValidation
                                  ? field.isValid
                                    ? "p-valid"
                                    : formErrors[field.name]
                                    ? "p-invalid"
                                    : ""
                                  : formErrors[field.name]
                                  ? "p-invalid"
                                  : ""
                              }`}
                              style={field.isPassword ? { paddingRight: "30px" } : {}}
                            />
                            {field.isPassword && (
                              <span
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer z-10"
                              >
                                {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                              </span>
                            )}
                          </>
                        )}
                        <label htmlFor={field.id}>
                          {field.label}
                          {field.required && <span className="text-red-500"> *</span>}
                        </label>
                      </FloatLabel>

                      {formErrors[field.name] && (
                        <small
                          className="p-error ml-1 block text-sm text-left mt-1"
                          style={{ color: field.isValid ? "green" : undefined }}
                        >
                          {formErrors[field.name]}
                        </small>
                      )}
                    </div>
                  ))}

                  <button className="btn send-btn w-100 mb-4" type="submit" disabled={loading}>
                    {loading ? "Loading..." : "Register"}
                  </button>
                </form>

                <div>
                  <Divider align="center" type="solid">
                    <span>OR</span>
                  </Divider>
                  <div className="otp-text small mb-2">
                    Already have an account?{" "}
                    <Link to="/loginotp" className="text-primary text-decoration-none">
                      Sign In With OTP
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;



// import React, { useCallback, useEffect, useState } from "react";
// import { InputText } from "primereact/inputtext";
// import { FloatLabel } from "primereact/floatlabel";
// import { Dropdown } from "primereact/dropdown"; // Import Dropdown
// import "../login.css";
// import { getApi, postApi } from "../../../services/axioscall";
// import { loginApi } from "../../../services/apiCall";
// import { Link, useNavigate } from "react-router";
// import { toast } from "react-toastify";
// import { FaRegEyeSlash } from "react-icons/fa";
// import { FaRegEye } from "react-icons/fa";
// import login_background from "../../../assets/images/login_background.svg";
// import { debounce } from "lodash";
// import { Divider } from "primereact/divider";

// const SignIn = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [formErrors, setFormErrors] = useState({});
//   const [isUsernameAvailable, setIsUsernameAvailable] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [securityQuestions, setSecurityQuestions] = useState();
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//     email: "",
//     phone: "",
//     security_question: "",
//     security_answer: "",
//   });
//   const navigate = useNavigate();
//   const getSecurityQuestions = async () => {
//     try {
//       const response = await getApi(loginApi.securityQuestions);
//       if (response && response.questions) {
//         const formattedQuestions = response.questions.map((q) => ({
//           name: q, // used by optionLabel="name"
//           code: q, // used by value
//         }));
//         setSecurityQuestions(formattedQuestions);
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     getSecurityQuestions();
//   }, []);
//   // const securityQuestions = [
//   //   { name: "What is your pet’s name?", code: "pet_name" },
//   //   { name: "What is your favorite color?", code: "favorite_color" },
//   //   { name: "What is your birthplace?", code: "birthplace" },
//   // ];
//   const clearForm = () => {
//     setFormData({
//       username: "",
//       password: "",
//       email: "",
//       phone: "",
//       security_question: "",
//       security_answer: "",
//     });
//   };
//   const validateForm = () => {
//     const errors = {};

//     if (!formData.username.trim()) {
//       errors.username = "Username is required.";
//     }
//     if (!formData.password.trim()) {
//       errors.password = "Password is required.";
//     }
//     // if (!formData.email.trim()) {
//     //   errors.email = "Email is required.";
//     // }
//     if (!formData.security_question) {
//       errors.security_question = "Security question is required.";
//     }
//     if (!formData.security_answer.trim()) {
//       errors.security_answer = "Security answer is required.";
//     }

//     return errors;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name === "username") {
//       debouncedCheckUsername(value);
//     }
//     if (name === "phone") {
//       // Allow only digits and max 10 characters
//       if (!/^\d*$/.test(value) || value.length > 10) return;

//       setFormData((prevFormData) => ({
//         ...prevFormData,
//         [name]: value,
//       }));

//       // Show error only if user has typed something but not 10 digits yet
//       if (value && value.length !== 10) {
//         setFormErrors((prev) => ({
//           ...prev,
//           phone: "Phone Number must be exactly 10 digits.",
//         }));
//       } else {
//         setFormErrors((prev) => ({
//           ...prev,
//           phone: "",
//         }));
//       }

//       return;
//     }
//     setFormData((prevFormData) => ({
//       ...prevFormData,
//       [name]: value,
//     }));
//     setFormErrors((prevErrors) => ({
//       ...prevErrors,
//       [name]: "",
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const errors = validateForm();
//     setFormErrors(errors);

//     if (Object.keys(errors).length > 0) {
//       setLoading(false);
//       return;
//     }
//     try {
//       const payload = {
//         username: formData?.username,
//         password: formData?.password,
//         email: formData?.email,
//         phone: formData?.phone,
//         security_question: formData?.security_question?.name,
//         security_answer: formData?.security_answer,
//       };
//       const response = await postApi(loginApi.register, payload);

//       if (response.status === true) {
//         toast.success(response?.message);
//         clearForm();
//         navigate("/login");
//       } else {
//         // toast.error(response?.error);
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error?.response?.data?.error);
//     }
//     setLoading(false);
//   };
//   const checkUsernameAvailability = async (username) => {
//     try {
//       const response = await postApi(loginApi.checkusername, { username });

//       if (response?.exists) {
//         setIsUsernameAvailable(true);
//         setFormErrors((prev) => ({
//           ...prev,
//           username: response?.message,
//         }));
//       } else {
//         setIsUsernameAvailable(false);
//         setFormErrors((prev) => ({
//           ...prev,
//           username: response?.message,
//         }));
//       }
//     } catch (error) {
//       console.error("Username check failed:", error);
//     }
//   };

//   const debouncedCheckUsername = useCallback(
//     debounce(checkUsernameAvailability, 500),
//     []
//   );


//   const formFields = [
//     {
//       id: 'username',
//       name: 'username',
//       type: 'text',
//       label: 'Username',
//       required: true,
//       showValidation: true,
//       isValid: isUsernameAvailable,
//     },
//     {
//       id: 'password',
//       name: 'password',
//       type: showPassword ? 'text' : 'password',
//       label: 'Password',
//       required: true,
//       isPassword: true,
//     },
//     {
//       id: 'email',
//       name: 'email',
//       type: 'email',
//       label: 'Email',
//     },
//     {
//       id: 'phone',
//       name: 'phone',
//       type: 'text',
//       label: 'Phone',
//     },
//     {
//       id: 'security_question',
//       name: 'security_question',
//       type: 'dropdown',
//       label: 'Security Question',
//       required: true,
//       options: securityQuestions,
//     },
//     {
//       id: 'security_answer',
//       name: 'security_answer',
//       type: 'text',
//       label: 'Security Answer',
//       required: true,
//     },
//   ];


//   return (
//     <>
//       <div className="login-wrapper container-fluid min-vh-100 d-flex align-items-center">
//         <div className="row m-0 w-100">
//           <div className="col-lg-6 p-0">
//             <div className="login-left">
//               <div className="left-image">
//                 <img src={login_background} alt="login_image" />
//               </div>
//             </div>
//           </div>
//           <div className="login-right-part col-lg-6 d-flex align-items-center justify-content-center">
//             <div className="login-right text-center">
//               <div className="form-wrapper">
//                 <div className="text-primary-text text-2xl font-semibold ml-1 mb-4 text-left">REGISTER</div>

//                 <form onSubmit={handleSubmit} className="w-100">
//                   {formFields.map((field) => (
//                     <div key={field.id} className="input-form w-100 mb-4 relative">
//                       <FloatLabel >
//                         {field.type === 'dropdown' ? (
//                           <Dropdown
//                             id={field.id}
//                             name={field.name}
//                             value={formData[field.name]}
//                             options={field.options}
//                             className={`w-100 ${formErrors[field.name] ? 'p-invalid' : ''}`}
//                             optionLabel="name"
//                             onChange={handleChange}
//                           />
//                         ) : (
//                           <>
//                             <InputText
//                               id={field.id}
//                               name={field.name}
//                               type={field.type}
//                               value={formData[field.name]}
//                               onChange={handleChange}
//                               className={`w-100  ${field.showValidation
//                                 ? field.isValid
//                                   ? 'p-valid'
//                                   : formErrors[field.name]
//                                     ? 'p-invalid'
//                                     : ''
//                                 : formErrors[field.name]
//                                   ? 'p-invalid'
//                                   : ''
//                                 }`}
//                               style={field.isPassword ? { paddingRight: '30px' } : {}}
//                             />
//                             {field.isPassword && (
//                               <span
//                                 onClick={() => setShowPassword((prev) => !prev)}
//                                 className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 cursor-pointer z-10"
//                               >
//                                 {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
//                               </span>
//                             )}
//                           </>
//                         )}
//                         <label htmlFor={field.id}>
//                           {field.label}
//                           {field.required && <span className="text-red-500"> *</span>}
//                         </label>
//                       </FloatLabel>

//                       {formErrors[field.name] && (
//                         <small
//                           className="p-error ml-1 block text-sm text-left mt-1"
//                           style={{
//                             color: field.isValid ? 'green' : undefined,
//                           }}
//                         >
//                           {formErrors[field.name]}
//                         </small>
//                       )}
//                     </div>
//                   ))}

//                   <button
//                     className="btn send-btn w-100 mb-4"
//                     type="submit"
//                     disabled={loading}
//                   >
//                     {loading ? 'Loading...' : 'Register'}
//                   </button>
//                 </form>

//                 <div>
//                   <Divider align="center" type="solid">
//                     <span >OR</span>
//                   </Divider>
//                   <div className="otp-text small mb-2">
//                     Already have an account?{" "}
//                     <Link
//                       to="/loginotp"
//                       className="text-primary text-decoration-none"
//                     >
//                       Sign In With OTP
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default SignIn;
