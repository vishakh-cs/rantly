import React from "react";
import "./footer.css";
import rantly_logo1 from "../../assets/images/rantly_logo1.png";
import FooterDarkMode from "./footerdark";
import LogoWhite from "../../assets/images/logo_white.png";
import { useNavigate } from "react-router";
const Footer = () => {
  const navigate = useNavigate();
  const handleTermsandPolicy = () => {
    navigate("/termsandpolicy");
  };
  return (
    <div className="footer-image">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="footer-logo">
              <img
                className="logo-white"
                src={rantly_logo1}
                alt="Rantly Logo"
              />
              <img className="logo-black" src={LogoWhite} alt="Rantly Logo" />
            </div>
          </div>

          <div className="col-lg-2">
            {/* <h6>Lorem ipsum</h6> */}
            <ul className="list-unstyled">
              {/* <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li> */}
            </ul>
          </div>
          <div className="col-lg-2">
            {/* <h6>Lorem ipsum</h6> */}
            <ul className="list-unstyled">
              {/* <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li>
              <li>Lorem ipsum</li> */}
            </ul>
          </div>
          <div className="col-lg-4 address">
            <div>Rantly Health Tech Pvt. Ltd.</div>
            <div>A9 804 Elita Promenade,</div>
            <div>Bengaluru, Karnataka,560078, India</div>
            <div>dhiraj@rantly.ai</div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="d-flex align-items-center justify-content-end text-right mt-5 w-100">
          {/* <div
            onClick={handleTermsandPolicy}
            className="terms"
          >
            Terms & Policy
          </div> */}
          <div className="icons d-flex gap-3">
            <i className="ri-facebook-fill"></i>
            <i className="ri-instagram-line"></i>
            <i className="ri-google-fill"></i>
            <i className="ri-twitter-fill"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
