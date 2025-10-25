import React from "react";
import hero_image from "../../../assets/images/hero_image.svg";
import "./herosection.css";

const HeroSection = () => {
  return (
    <div className="hero-wrapper mt-5">
      <div className="row m-0 align-items-center">
        <div className="col-lg-6 d-flex justify-content-center align-items-center">
          <div className="hero-title">
            The safe, non-judgmental space where your story matters, your
            feelings are valid, and your path to relief begins.
          </div>
        </div>
        <div className="col-lg-6">
          <div className="hero-img mt-5">
            <img src={hero_image} alt="hero" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
