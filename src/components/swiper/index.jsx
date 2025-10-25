import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Mousewheel, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./swiper.css";

const SwiperComponent = () => {
  const swiperRef = useRef(null);

  const handlePrevClick = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const handleNextClick = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-5">
          <Swiper
            cssMode={true}
            pagination={{ clickable: true }}
            mousewheel={true}
            keyboard={true}
            modules={[Pagination, Mousewheel, Keyboard]}
            className="mySwiper"
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
          >
            <SwiperSlide>Slide 1</SwiperSlide>
            <SwiperSlide>Slide 2</SwiperSlide>
            <SwiperSlide>Slide 3</SwiperSlide>
            <SwiperSlide>Slide 4</SwiperSlide>
            <SwiperSlide>Slide 5</SwiperSlide>
            <SwiperSlide>Slide 6</SwiperSlide>
            <SwiperSlide>Slide 7</SwiperSlide>
            <SwiperSlide>Slide 8</SwiperSlide>
            <SwiperSlide>Slide 9</SwiperSlide>
          </Swiper>
        </div>
        <div className="col-lg-7">
          <div className="client-content-wrapper">
            <div className="client-content">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quisquam
              dolor fugit nostrum maxime sit aspernatur magni impedit veniam
              optio sed, a consequuntur recusandae, voluptate maiores ipsa modi
              sequi dicta vitae.
            </div>
            <div className="d-flex flex-column gap-2">
              <div className="client-name">username</div>
              <div className="div">username</div>
            </div>
            <div className="d-flex">
              <span
                className="prev-button"
                style={{ cursor: "pointer", color: "white" }}
                onClick={handlePrevClick}
              >
                prev
              </span>{" "}
              <div className="horizontal-line"></div>
              <span
                className="next-button"
                style={{ cursor: "pointer", color: "white" }}
                onClick={handleNextClick}
              >
                next
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwiperComponent;
