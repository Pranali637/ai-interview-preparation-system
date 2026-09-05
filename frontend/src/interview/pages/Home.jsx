import React from "react";
import Hero from "../../components/Hero";
import ProblemSolution from "../../components/ProblemSolution";
import HowItWorks from "../../components/HowItWorks";
import Navbar from "../../components/Navbar";

const Home = () => {
  return (
    <>
    <Navbar/>
      <Hero />
      <ProblemSolution />
      <HowItWorks />
    </>
  );
};

export default Home;