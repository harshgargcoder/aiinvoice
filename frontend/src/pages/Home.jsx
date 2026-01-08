import React from "react";
import NavBar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <NavBar />
      <main className="">
        <Hero />
        <div className="">
          <Features />
        </div>
        <div className="">
          <Pricing />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
