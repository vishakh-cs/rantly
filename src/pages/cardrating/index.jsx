import React from "react";
import "./cardrating.css";
import { Rating } from "primereact/rating";
// import star from "../../assets/images/star.png";
const CardRating = () => {
  return (
    <>
      <div className="card-wrappers mt-5">
        <div className="card-images">
          <div className="row">
            <div className="col-sm-4 mb-3">
              <div className="card p-3">
                <div className="name-heading">Richard</div>
                <div className="name-content">
                  Text demo edmk hfv <br></br>demdkdv hvbv aasds<br></br> ftwbkn
                  ndbc b
                </div>
                <div className="d-flex gap-3">
                  <Rating
                    value={5}
                    readOnly
                    cancel={false}
                    className="star-color"
                  />
                  {/* <img className="star-image" src={star} alt="" /> */}
                  <div className="date">23/11/24</div>
                </div>
              </div>
            </div>
            <div className="col-sm-4 mb-3">
              <div className="card p-3">
                <div className="name-heading">Richard</div>
                <div className="name-content">
                  Text demo edmk hfv <br></br>demdkdv hvbv aasds<br></br> ftwbkn
                  ndbc b
                </div>
                <div className="d-flex gap-3">
                  <Rating
                    value={5}
                    readOnly
                    cancel={false}
                    className="star-color"
                    style={{ color: "black" }}
                  />
                  {/* <img className="star-image" src={star} alt="" /> */}
                  <div className="date">23/11/24</div>
                </div>
              </div>
            </div>

            <div className="col-sm-4 mb-3">
              <div className="card p-3">
                <div className="name-heading">Richard</div>
                <div className="name-content">
                  Text demo edmk hfv <br></br>demdkdv hvbv aasds<br></br> ftwbkn
                  ndbc b
                </div>
                <div className="d-flex gap-3">
                  <Rating
                    value={5}
                    readOnly
                    cancel={false}
                    className="star-color"
                    style={{ color: "black" }}
                  />
                  {/* <img className="star-image" src={star} alt="" /> */}
                  <div className="date">23/11/24</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardRating;
