import React from "react";
import "./howwework.css";

const HowweWork = () => {
  return (
    <div className="howwework-wrapper mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 d-flex flex-column">
            <div className="howwework-heading">How we work</div>
            <div className="text-content">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
              quam velit, vulputate eu pharetra nec, mattis ac neque. Duis
              vulputate commodo vulputate eu pharetra nec, mattis ac neque. Duis
              vulputate commodo.
            </div>
          </div>

          {[...Array(3)].map((_, colIndex) => (
            <div key={colIndex} className="col-lg-3 d-flex flex-column">
              <div className="d-flex flex-column gap-4">
                {[...Array(2)].map((_, index) => (
                  <div key={index} className="d-flex flex-column gap-2">
                    <div className="d-flex gap-2">
                      <div className="number-header">0{index + 1}</div>
                      <div className="text-header">Header</div>
                    </div>
                    <div className="text-content">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Nulla quam velit, vulputate eu pharetra nec, mattis ac
                      neque. Duis vulputate commodo.
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowweWork;
