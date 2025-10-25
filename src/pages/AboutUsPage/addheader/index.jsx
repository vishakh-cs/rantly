import React from "react";
import "./addheader.css";
import header_img from "../../../assets/images/header-round-img.svg";
const AddHeader = () => {
  return (
    <>
      <div className="addheader-wrapper mt-5">
        <div className="container">
          <div className="row align-items-center text-center text-lg-start">
            <div className="col-lg-8">
              <div className="addheader-heading">Why choose Us</div>
              <div className="addheader-content">
                At Rantly, we know life can get overwhelming. Whether it’s work
                stress, relationship issues, or just needing to vent, we’re here
                to listen. No judgment, just a space where you can express
                yourself freely and get the support you need when you're ready.
              </div>
            </div>
            <div className="col-lg-4 d-flex justify-content-center">
              <div className="addheader-img">
                <img src={header_img} alt="header_img" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddHeader;
