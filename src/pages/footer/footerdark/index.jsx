import React from "react";
import "./footerdarkmode.css";
import rantly_logo from "../../../assets/images/rantly_logo.png";

const FooterDarkMode = () => {
  return (
    <div className="footer-wrapper-dark d-flex flex-column align-items-center justify-content-around my-5">
      <div className="text1-dark">Get Started!</div>
      <div className="text2-dark">One Liner</div>
      <div className="address-dark">
        <div className="text-white">Rantly Health Tech Pvt. Ltd.</div>
        <div className="text-white">A9 804 Elita Promenade,</div>
        <div className="text-white">Bengaluru, Karnataka,560078, India</div>
        
      </div>
      <div className="background-blur-dark">
        <div className="rantly-image-dark d-flex align-items-center justify-content-around w-100">
          <img src={rantly_logo} alt="rantly_logo" />
          <div className="background-icons-dark text-dark d-flex align-items-center justify-content-between">
            <p>HOME</p>
            <p>ABOUT</p>
            <p>CAREERS</p>
            <p>BLOG</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterDarkMode;
