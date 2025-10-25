import React from "react";
import "./humanpage.css";
import humanbrainimage from "../../assets/images/humanbrainimage.png";
// import human_darkmode from "../../assets/images/human_darkmode.svg";
import brain_img_dark_new from "../../assets/images/brain_img_dark_new.png";
import brain_img_dark_mode from "../../assets/images/brain_img_dark_mode.png";
import cardimg1 from "../../assets/images/cardimg1.png";
import cardimg2 from "../../assets/images/cardimg2.png";
import cardimg3 from "../../assets/images/cardimg3.png";
import dark_cardimg1 from "../../assets/images/dark_cardimg1.png";
import dark_cardimg2 from "../../assets/images/dark_cardimg2.png";
import dark_cardimg3 from "../../assets/images/dark_cardimg3.png";

const HumancardPage = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-12" style={{background:"#faebd754", borderRadius:"1rem", padding:"1.5rem"}}>
          <div className="card-wrapper--human">
            <div className="card-image--human">
              <div className="row">
                <div className="col-lg-10 mx-auto">
                  <div className="row">
                    <div className="col-lg-4 mb-3">
                      <div
                        className="card"
                        style={{ backgroundColor: "orange" }}
                      >
                        <img
                          // src={brain_img_dark_new}
                          src={dark_cardimg1}
                          className="dark-mode-brainimg"
                          alt="brainimage_dark"
                        />
                        <img
                          // src={humanbrainimage}
                          src={cardimg1}
                          className="light-mode-brainimg"
                          alt="brainimage_light"
                        />
                        <div className="card-text">Safe Space</div>
                      </div>
                    </div>
                    <div className="col-lg-4 mb-3">
                      <div
                        className="card"
                        style={{ backgroundColor: "#00c1a1" }}
                      >
                        <img
                          // src={brain_img_dark_mode}
                          src={dark_cardimg2}
                          className="dark-mode-brainimg"
                          alt="brainimage_dark"
                        />
                        <img
                          // src={humanbrainimage}
                          src={cardimg2}
                          className="light-mode-brainimg"
                          alt="brainimage_light"
                        />
                        <div className="card-text">Stay Anonymous</div>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div
                        className="card"
                        style={{ backgroundColor: "orange" }}
                      >
                        <img
                          // src={brain_img_dark_mode}
                          src={dark_cardimg3}
                          className="dark-mode-brainimg"
                          alt="brainimage_dark"
                        />
                        <img
                          // src={humanbrainimage}
                          src={cardimg3}
                          className="light-mode-brainimg"
                          alt="brainimage_light"
                        />
                        <div className="card-text">Find Clarity</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HumancardPage;
