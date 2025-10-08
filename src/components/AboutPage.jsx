import React from "react";
import discussImg from "/img/discussion.jpg";
import stickNoteImg from "/img/stick-note.jpg";
import imgVision1 from "/img/hand-toss.jpg";
import imgVision2 from "/img/two-people.jpg";
import { ImBullhorn } from "react-icons/im";
import { FaFlag } from "react-icons/fa";
import Card from "./Card";
import rig from "/img/rig.jpg";

function AboutPage() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      job: "Senior Frontend Developer",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      email: "sarah.j@example.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      name: "Michael Chen",
      job: "UX/UI Designer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      email: "michael.c@example.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  ];
  return (
    <div className="flex justify-center flex-col items-center">
      <div className="grid grid-cols-1 md:grid-cols-7 grid-rows-1 gap-4 text-primary px-4 md:px-6 lg:px-8 py-[50px] max-w-[1280px]">
        <div className="md:col-span-4">
          <h1 className="text-6xl font-medium gradient-text">About Us</h1>
          <p className="pt-2 text-lg text-black  font-normal mt-4 text-justify md:pr-6">
            We are an independent consulting and education group in the energy
            and oil & gas sector, combining technical expertise with data
            science and machine learning (ML) to deliver practial and innovative
            solutions.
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

      {/* Story */}
      <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-1 gap-4 px-4 md:px-6 lg:px-8 py-12 bg-primary">
        <div className="relative rounded-xl overflow-hidden">
          <img src={stickNoteImg} className="w-full h-full " />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 to-secondary/50" />
        </div>
        <div>
          <h2 className="text-5xl text-white font-medium border-b-2 border-white pb-4">
            Our Story
          </h2>
          <p className="mt-4 pb-2">
            As am hastily invited settled at limited civilly fortune me. Really
            spring in extent an by. Judge but built gay party world. Of so am he
            remember although required. Bachelor unpacked be advanced at.
            Confined in declared marianne is vicinity.
          </p>
          <p>
            Conveying or northward offending admitting perfectly my. Colonel
            gravity get thought fat smiling add but. Wonder twenty hunted and
            put income set desire expect. Am cottage calling my is mistake
            cousins talking up. Interested especially do impression he
            unpleasant travelling excellence. All few our knew time done draw
            ask.
          </p>
        </div>
      </div>

      {/* Vision Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_2fr_1fr] lg:grid-rows-2 gap-4 lg:gap-4 py-12 px-4">
        <div className="lg:col-start-2 bg-primary flex flex-col items-center justify-center py-4 px-3 rounded-xl order-1">
          <ImBullhorn className="w-12 h-12 mb-4" />
          <h2 className="font-bold text-3xl mb-2">Our Mission </h2>
          <p className="text-md font-medium text-left">
            To bridge the gap between industry and education: solving real
            challenges for energy companies while empowering the next generation
            of engineers, scientists, and decision-makers through practical and
            high quality learning.
          </p>
        </div>
        <div className="lg:col-start-3 relative rounded-xl overflow-hidden order-2">
          <img
            src={imgVision1}
            className="w-full h-full md:max-h-[300px] lg:max-h-none"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 to-secondary/50" />
        </div>
        <div className="lg:col-start-2 lg:row-start-2 relative rounded-xl overflow-hidden order-4 lg:order-3">
          <img
            src={imgVision2}
            className="w-full h-full md:max-h-[300px] lg:max-h-none"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 to-secondary/50" />
        </div>
        <div className="lg:col-start-3 lg:row-start-2 bg-secondary text-gray-800 flex flex-col items-center justify-center px-3 py-4 rounded-xl order-3 lg:order-4">
          <FaFlag className="w-12 h-12 mb-4" />
          <h2 className="font-bold text-3xl mb-2">Our Vision </h2>
          <p className="text-md font-medium text-left">
            To be recognised as a trusted partner for energy consulting and a
            leading hub for knowledge sharing, innovation, and education in the
            global energy landscape.
          </p>
        </div>
      </div>

      {/* Team */}
      <div className="px-4 md:px-6 lg:px-8 py-12 text-primary relative">
        {/* <div className="absolute inset-0 bg-gray-800/50 z-" /> */}
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-5xl font-medium text-center gradient-text">
            Meet Our Expert
          </h2>
          <div className="py-6 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                name={member.name}
                job={member.job}
                image={member.image}
                email={member.email}
                linkedin={member.linkedin}
                github={member.github}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
