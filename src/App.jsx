import { useEffect, useRef, useState } from "react";
import ParallaxBanner from "./components/ParallaxBanner";
("/vite.svg");
import "./App.css";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Task from "./components/Task";
import Member from "./components/Member";
import { gsap } from "gsap";
import _ScrollTrigger from "gsap/ScrollTrigger";
import AboutPage from "./components/AboutPage";
import { FaHeart } from "react-icons/fa";
import WeDoPage from "./components/WeDoPage";
import ResourcePage from "./components/ResourcePage";
import ContactPage from "./components/ContactPage";

gsap.registerPlugin(_ScrollTrigger);
function App() {
  return (
    <div className="w-screen ">
      <Navbar />
      <AboutPage />
      <WeDoPage />
      <ResourcePage />
      <ContactPage />
      {/* footer */}
      <div className="bg-primary text-white h-[50px] text-center flex flex-row items-center justify-center ">
        <p
          className="flex items-center justify-center
        "
        >
          Created w/ <span className="px-2">{<FaHeart />}</span> By Refiandi
        </p>
      </div>
    </div>
  );
}

export default App;
