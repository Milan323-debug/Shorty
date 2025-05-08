import { Button } from "@/components/ui/button";
import React from "react";
import { Authentication } from "./Authentication";

const Hero = () => {
  return (
    <div className="p-10 flex flex-col items-center justify-center mt-10 md:px-20 lg:px-36 xl:px-48">
      <div className="relative float-animation">
        <h2 className="gradient-text font-bold text-7xl text-center leading-tight">
          AI Youtube Short
          <br />
          Video Generator
          <div className="absolute -z-10 blur-[120px] opacity-40 w-full h-full bg-[#03e37e] rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </h2>
      </div>
      <p className="text-[#3091f1] text-center max-w-2xl text-2xl mt-10 font-medium animate-slide-up leading-relaxed tracking-wide">
        Transform your ideas into engaging Youtube Shorts with AI-powered
        <span className="text-[#e302f8] font-bold border-b-2 border-[#ADEFD1]">
          {" "}
          scripts
        </span>
        ,
        <span className="text-[#ff882d] font-bold border-b-2 border-[#ADEFD1]">
          {" "}
          images
        </span>
        , and
        <span className="text-[#17e8f3] font-bold border-b-2 border-[#ADEFD1]">
          {" "}
          voice overs
        </span>
        .
      </p>
      <div className="mt-12 flex gap-8 animate-bounce-in">
        <Authentication>
          <Button
            size="lg"
            className="button-transition bg-[#00203F] text-[#1d8bf9] border-2 border-transparent hover:bg-[#03e37e] hover:text-[#00203F] hover:border-[#00203F] hover:scale-105 font-semibold px-8 py-6 rounded-xl shadow-lg"
          >
            <span className="relative z-10">Get Started</span>
          </Button>
        </Authentication>
        <Button
          size="lg"
          className="button-transition border-2 border-[#004f9d] bg-transparent text-[#1d8bf9] hover:bg-[#00203F] hover:text-[#7ad5ff] hover:scale-105 font-semibold px-8 py-6 rounded-xl shadow-lg"
        >
          <span className="relative z-10">Learn More</span>
        </Button>
      </div>
    </div>
  );
};

export default Hero;
