import React from "react";
import "./ourservices.css";
import ourservices_img from "../../../assets/images/ourservices_img.svg";

const OurServices = () => {
  return (
    <div className="service-wrapper mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 d-flex flex-column">
            <div className="service-heading">Our Services</div>
            <div className="d-flex flex-column mt-5">
              <div className="servive-content">Service1</div>
              <div className="servive-content">Service2</div>
              <div className="servive-content">Service3</div>
              <div className="servive-content">Service4</div>
              <div className="servive-content">Service5</div>
              <div className="servive-content">Service6</div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="service-img">
              <img src={ourservices_img} alt="service" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
