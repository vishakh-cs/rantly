import React from "react";
import textimagenew from "../../assets/images/textimagenew.svg";
import textimagewhite from "../../assets/images/textimage_white.svg";
import "./textdemo.css";
const TextDemoImage = () => {
  return (
    <>
      <div className="image-wrapper mt-5">
        <img className="light-mode-img  mb-5 " src={textimagenew} alt="textdemoimage" />
        <img className="dark-mode-img " src={textimagewhite} alt="textdemoimage" />
      </div>
    </>
  );
};

export default TextDemoImage;
