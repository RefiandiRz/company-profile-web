import React from "react";
import discussImg from "/img/discussion.jpg";
function Head() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-7 grid-rows-1 gap-4 text-primary px-4 md:px-6 lg:px-8 py-[50px] max-w-[1280px]">
      <div className="md:col-span-4">
        <h1 className="text-6xl font-medium gradient-text">About Us</h1>
        <p className="pt-2 text-lg text-black  font-normal mt-4 text-justify md:pr-6">
          We are an independent consulting and education group in the energy and
          oil & gas sector, combining technical expertise with data science and
          machine learning (ML) to deliver practial and innovative solutions.
        </p>

        <button className="bg-white border-2 border-primary  text-primary mt-4 rounded-md p-2 font-medium">
          Contact Us
        </button>
      </div>
      <div className="w-full h-full relative rounded-xl overflow-hidden md:col-span-3 md:col-start-5 mt-4 md:mt-0">
        <img className="w-full h-full " src={discussImg} />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 to-secondary/50" />
      </div>
    </div>
  );
}

export default Head;
