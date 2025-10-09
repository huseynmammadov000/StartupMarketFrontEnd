import AboutSectionOne from "../about/AboutSectionOne";
import AboutSectionTwo from "../about/AboutSectionTwo";
import Ecosystem from "../ecosystem/Ecosystem";
import Features from "../features/Features";
import SocialMedia from "../socialMedia/SocialMedia";
import HomeStartups from "../startup/HomeStartups";
import Hero from "./Hero";


const Home = () => {
  return (
    <>
        <Hero />
      <Features />
      <SocialMedia />
      <AboutSectionOne />
      <AboutSectionTwo />
      <Ecosystem />
      <HomeStartups />

    </>
  );
};

export default Home;
