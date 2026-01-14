import React from "react";
import stickNoteImg from "/img/stick-note.jpg";
import SlideInLeft from "@/components/motion/SlideInLeft";
import SlideInRight from "@/components/motion/SlideInRight";
import FadeIn from "../motion/FadeIn";

function Story() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-1 gap-4 px-4 md:px-6 lg:px-8 py-12 bg-primary max-w-[1280px] xl:rounded-xl">
      <FadeIn className="relative rounded-xl overflow-hidden">
        <img src={stickNoteImg} className="w-full h-full " />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 to-secondary/50" />
      </FadeIn>
      <SlideInRight>
        <h2 className="text-[28px] md:text-[34px] lg:text-[40px] text-white font-bold pb-0 ">
          Our Story
        </h2>
        <p className=" md:pb-2 text-justify">
          As am hastily invited settled at limited civilly fortune me. Really
          spring in extent an by. Judge but built gay party world. Of so am he
          remember although required. Bachelor unpacked be advanced at. Confined
          in declared marianne is vicinity.
        </p>
        <p className="md:pb-2 text-justify">
          Conveying or northward offending admitting perfectly my. Colonel
          gravity get thought fat smiling add but. Wonder twenty hunted and put
          income set desire expect. Am cottage calling my is mistake cousins
          talking up. Interested especially do impression he unpleasant
          travelling excellence. All few our knew time done draw ask.
        </p>
      </SlideInRight>
    </div>
  );
}

export default Story;
