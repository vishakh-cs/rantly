import React from "react";
import Header from "../../components/header";
import AboutPage from "../about";
import BannerSection from "../banner";
import HumancardPage from "../humanpage";
import TextDemoImage from "../textdemoimagepage";
import CardRating from "../cardrating";
import Footer from "../footer";
import "./home.css";

const Home = () => {
  return (
    <>
      {/* <div className="home-background"> */}
      <Header />

      <BannerSection />
      <AboutPage />

      <HumancardPage />
      <TextDemoImage />
      {/* <CardRating /> */}

      <Footer />
      {/* </div> */}
    </>
  );
};

export default Home;
