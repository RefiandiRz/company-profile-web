import React from "react";
import stickNoteImg from "/img/stick-note.jpg";
function Story() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-1 gap-4 px-4 md:px-6 lg:px-8 py-12 bg-primary max-w-[1280px] lg:rounded-xl">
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
          remember although required. Bachelor unpacked be advanced at. Confined
          in declared marianne is vicinity.
        </p>
        <p>
          Conveying or northward offending admitting perfectly my. Colonel
          gravity get thought fat smiling add but. Wonder twenty hunted and put
          income set desire expect. Am cottage calling my is mistake cousins
          talking up. Interested especially do impression he unpleasant
          travelling excellence. All few our knew time done draw ask.
        </p>
      </div>
    </div>
  );
}

export default Story;
