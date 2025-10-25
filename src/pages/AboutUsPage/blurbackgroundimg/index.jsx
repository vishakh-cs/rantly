import React from "react";
import blurbackgroundimg from "../../../assets/images/aboutus_blurbackground.svg";
import "./blurbackground.css";
const Blurbackgroundimg = () => {
  return (
    <>
      <div className="img-wrapper">
        <img src={blurbackgroundimg} alt="background" className="imgblur1"/>
        <img
          src={blurbackgroundimg}
          alt="background"
          className="imgblur"
          
        />
        <img src={blurbackgroundimg} alt="background" className="imgblur1"/>
        <img
          src={blurbackgroundimg}
          alt="background"
          className="imgblur"
          
        />
      </div>
    </>
  );
};

export default Blurbackgroundimg;
