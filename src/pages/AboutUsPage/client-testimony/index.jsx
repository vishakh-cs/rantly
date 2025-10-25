import React from "react";
import "./clienttestimony.css";
import SwiperComponent from "../../../components/swiper";
const ClientTestimony = () => {
  return (
    <>
      <div className="testimony-wrapper mt-5">
        <div className="testimony-heading">Our Clients speak</div>
        <div className="testimony-subheading">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et veritatis
          minus, tempore magni quidem magnam amet dolorum maiores, quo nulla
          eaque rerum, distinctio veniam blanditiis! Assumenda enim nam dicta
          eum?
        </div>
        <div className="mb-5">
          <SwiperComponent />
        </div>
      </div>
    </>
  );
};

export default ClientTestimony;
