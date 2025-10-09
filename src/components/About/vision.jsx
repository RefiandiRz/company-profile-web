import React from "react";
import { motion } from "motion/react";
import imgVision1 from "/img/hand-toss.jpg";
import imgVision2 from "/img/two-people.jpg";
import { ImBullhorn } from "react-icons/im";
import { FaFlag } from "react-icons/fa";

function vision() {
  const rightVariant = {
    visible: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.25 } },
    hidden: { x: 75, opacity: 0 },
  };

  const leftVariant = {
    visible: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.25 } },
    hidden: { x: -75, opacity: 0 },
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_2fr_1fr] lg:grid-rows-2 gap-4 lg:gap-4 py-12 px-4 overflow-x-hidden">
      <motion.div
        className="lg:col-start-2 bg-primary flex flex-col items-center justify-center py-4 px-3 rounded-xl order-1"
        variants={leftVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <ImBullhorn className="w-12 h-12 mb-4" />
        <h2 className="font-bold text-3xl mb-2">Our Mission </h2>
        <p className="text-md font-medium text-left">
          To bridge the gap between industry and education: solving real
          challenges for energy companies while empowering the next generation
          of engineers, scientists, and decision-makers through practical and
          high quality learning.
        </p>
      </motion.div>

      <motion.div
        className="lg:col-start-3 relative rounded-xl overflow-hidden order-2"
        variants={rightVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <img
          src={imgVision1}
          className="w-full h-full md:max-h-[300px] lg:max-h-none"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 to-secondary/50" />
      </motion.div>
      <motion.div
        className="lg:col-start-2 lg:row-start-2 relative rounded-xl overflow-hidden order-4 lg:order-3"
        variants={leftVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <img
          src={imgVision2}
          className="w-full h-full md:max-h-[300px] lg:max-h-none"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/50 to-secondary/50" />
      </motion.div>
      <motion.div
        className="lg:col-start-3 lg:row-start-2 bg-secondary text-gray-800 flex flex-col items-center justify-center px-3 py-4 rounded-xl order-3 lg:order-4"
        variants={rightVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <FaFlag className="w-12 h-12 mb-4" />
        <h2 className="font-bold text-3xl mb-2">Our Vision </h2>
        <p className="text-md font-medium text-left">
          To be recognised as a trusted partner for energy consulting and a
          leading hub for knowledge sharing, innovation, and education in the
          global energy landscape.
        </p>
      </motion.div>
    </div>
  );
}

export default vision;
