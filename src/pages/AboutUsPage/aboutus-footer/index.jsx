


import React from "react";
import "./footeraboutus.css";
import footer_icon from "../../../assets/images/footer-icon.png";
import rantly_logo from "../../../assets/images/rantly_logo.png";

const AboutUsFooter = () => {
  return (
    <div className="footer-wrapper d-flex flex-column align-items-center justify-content-around my-5">
      <div className="text1">Get Started!</div>
      <div className="text2">One Liner</div>
      <div className="address-dark">
        <div className="text-white">Rantly Health Tech Pvt. Ltd.</div>
        <div className="text-white">A9 804 Elita Promenade,</div>
        <div className="text-white">Bengaluru, Karnataka,560078, India</div>
        <div className="text-white">dhiraj@rantly.ai</div>
      </div>
      <div className="footer-icon">
        <img src={footer_icon} alt="footer-icons" />
      </div>
      <div className="background-blur">
        <div className="rantly-image d-flex align-items-center justify-content-around w-100">
          <img src={rantly_logo} alt="rantly_logo" />
          <div className="background-icons text-dark d-flex align-items-center justify-content-between">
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

export default AboutUsFooter;
