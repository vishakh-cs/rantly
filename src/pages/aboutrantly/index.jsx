import React from "react";
import Header from "../../components/header";
import "./aboutrantly.css";
import HeroSection from "../AboutUsPage/herosection";
import Blurbackgroundimg from "../AboutUsPage/blurbackgroundimg";
import AddHeader from "../AboutUsPage/addheader";
import SubHeading from "../AboutUsPage/subheader";
import WhatmakesDifferent from "../AboutUsPage/whatmakesdifferent";
import HowweWork from "../AboutUsPage/howwework";
import OurServices from "../AboutUsPage/ourservices";
import Blog from "../AboutUsPage/blog";
import ClientTestimony from "../AboutUsPage/client-testimony";
import MeetOurTeam from "../AboutUsPage/meetourteam";
import AboutUsFooter from "../AboutUsPage/aboutus-footer";
import ContactForm from "../AboutUsPage/form";
const AboutRantly = () => {
  return (
    <>
      <div className="aboutrantly-wrapper">
        <Header />

        <HeroSection />
        <Blurbackgroundimg />
        <AddHeader />
        <SubHeading />
        {/* <WhatmakesDifferent /> */}
        {/* <HowweWork /> */}
        {/* <OurServices /> */}
        {/* <Blog /> */}
        {/* <ClientTestimony /> */}
        {/* <MeetOurTeam /> */}
        {/* <ContactForm /> */}
        <AboutUsFooter />
      </div>
    </>
  );
};

export default AboutRantly;
