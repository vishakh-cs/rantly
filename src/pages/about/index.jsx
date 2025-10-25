import React from "react";
import "./aboutpage.css";
const AboutPage = () => {
  return (

      <div className="main-wrapper container section-gap">
        <div className="row">
          <div className="col-lg-4">
            <div className="about-rantly">
              About <br />
              Rantly
            </div>
          </div>
          <div className="col-lg-8">
            <div className="about-content">
              <p>
                At Rantly, we believe that everyone deserves to be heard.
                Whether you’re dealing with work stress, personal struggles, or
                simply need someone to listen, we’re here for you, 24/7,
                anonymous, and always empathetic.
              </p>
              <p>
                Rantly is more than just a platform; it’s a friend who listens,
                understands, and supports you. We’re on a mission to prioritize
                emotional well-being and make it easier for you to express
                yourself freely. So go ahead, let it out. Because here at
                Rantly, your voice matters.
              </p>
            </div>
          </div>
        </div>
      </div>

  );
};

export default AboutPage;
