import React from "react";
import "./meetourteam.css";
import team_img from "../../../assets/images/team_img.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Mousewheel, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const MeetOurTeam = () => {
  return (
    <div className="meetourteam-wrapper">
      <div className="meetourteam-header">
        <div className="meetourteam-heading">Meet Our Team</div>
        <div className="meetourteam-subheading">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ullam beatae
          similique magni asperiores dicta consectetur mollitia excepturi
          perferendis deserunt reprehenderit aliquid quidem, nobis ducimus.
          Explicabo quam repellat molestiae in optio?
        </div>
      </div>
      <div className="team-swiper-container mt-5">
        <Swiper
          slidesPerView={3} 
          spaceBetween={30} 
          slidesPerGroup={1} 
          pagination={{ clickable: true }}
          mousewheel={true}
          keyboard={true}
          modules={[Pagination, Mousewheel, Keyboard]}
          className="team-swiper"
        >
          {/* Team Members */}
          {[...Array(9)].map((_, index) => (
            <SwiperSlide key={index}>
              <div className="team-card">
                <div className="team-image">
                  <img src={team_img} alt="Team Member" />
                </div>
                <div className="team-details">
                  <div className="team-name">John Doe</div>
                  <div className="team-designation">CEO</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default MeetOurTeam;
