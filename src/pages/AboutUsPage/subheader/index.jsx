import React from "react";
import "./subheader.css";

const SubHeading = () => {
  return (
    <div className="subheading-wrapper">
      {/* <div className="subheading-text">Add 6 things as sub headers</div> */}
      <div className="subheading-img">
        <div className="row">
          <div className="img1">Free Your Mind</div>
          <div className="img2">Vent It Out</div>
          <div className="img3">Your safe Space</div>
        </div>
        <div className="row">
          <div className="img4">No Judgement</div>
          <div className="img5">Stay Anonymous </div>
          <div className="img6">Feel Heard </div>
        </div>
      </div>
    </div>
  );
};

export default SubHeading;
