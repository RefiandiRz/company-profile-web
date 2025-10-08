import React from "react";
import rig from "/img/rig.jpg";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import machineImg from "/img/machine-learning.jpg";
import { BiSolidCategory } from "react-icons/bi";
import robotImg from "/img/robot.jpg";
import sampleImg from "/img/artificial.jpg";
function WeDoPage() {
  return (
    <div className="px-4 md:px-6 lg:px-8 max-w-[1280px] mx-auto">
      <h1 className="text-6xl font-medium gradient-text mt-12">What We Do</h1>
      <div
        className="relative bg-cover bg-center h-[550px] mt-4 md:mt-6 lg:mt-8 overflow-hidden rounded-2xl "
        style={{
          backgroundImage: `url('${rig}')`,
        }}
      >
        <div className="absolute inset-0 bg-gray-800/40 p-4 md:flex justify-center items-center">
          <div className="text-left mt-2 ">
            <h2 className="text-3xl lg:text-5xl font-medium mb-8">
              <span className="border-b-3 border-white">Overview</span>
            </h2>
            <p className="text-lg lg:text-2xl font-medium">
              We support energy companies through consulting services mainly in
              reservoir engineering & simulation, Production forecasting &
              optimization, petrophysical analysis, and ML implementation in the
              oil and gas industry.
            </p>
            <p className="mt-2 text-lg lg:text-2xl font-medium">
              At the same time, we are committed to education-creating online
              classes, study cases, and accessible content to help students and
              professionals strngthen their knowledge in energy, oil & gas, and
              data-driven solutions.
            </p>
            <button className="text-black bg-white mt-4 rounded-md p-2 font-medium flex flex-row items-center justify-center lg:text-xl">
              Our Project
              <IoIosArrowDropdownCircle size={20} className="ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Project Section */}
      <div className="mt-12 mb-8">
        <h2 className="text-primary pb-2 gradient-text text-5xl font-medium">
          Our Project
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 ">
          <div className=" text-primary shadow-lg p-4 col-span-1 md:col-span-2 rounded-xl">
            <div className="h-[250px] w-full relative">
              <img src={machineImg} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40" />
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-medium gradient-text">
                Booking System
              </h3>
              <p className="mt-2 text-black">
                As am hastily invited settled at limited civilly fortune me.
                Really spring in extent an by. Judge but built gay party world.
                Of so am he remember although required. Bachelor unpacked be
                advanced at. Confined in declared marianne is vicinity.
              </p>
              <div className="mt-2">
                <p className="flex items-center justify- text-gray-600 font-medium">
                  <BiSolidCategory size={20} className="mr-1" />
                  Category: <span className="ml-2">Machine Learning</span>
                </p>
                <div className="mt-2">
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    Python
                  </span>
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    TensorFLow
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className=" text-primary shadow-lg p-4 col-span-1 md:col-span-2 rounded-xl">
            <div className="h-[250px] w-full relative">
              <img src={robotImg} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40" />
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-medium gradient-text">
                Booking System
              </h3>
              <p className="mt-2 text-black">
                As am hastily invited settled at limited civilly fortune me.
                Really spring in extent an by. Judge but built gay party world.
                Of so am he remember although required. Bachelor unpacked be
                advanced at. Confined in declared marianne is vicinity.
              </p>
              <div className="mt-2">
                <p className="flex items-center justify- text-gray-600 font-medium">
                  <BiSolidCategory size={20} className="mr-1" />
                  Category: <span className="ml-2">Machine Learning</span>
                </p>
                <div className="mt-2">
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    Python
                  </span>
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    TensorFLow
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className=" text-primary shadow-lg p-4 col-span-1 md:col-span-2 rounded-xl">
            <div className="h-[250px] w-full relative">
              <img src={sampleImg} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40" />
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-medium gradient-text">
                Booking System
              </h3>
              <p className="mt-2 text-black">
                As am hastily invited settled at limited civilly fortune me.
                Really spring in extent an by. Judge but built gay party world.
                Of so am he remember although required. Bachelor unpacked be
                advanced at. Confined in declared marianne is vicinity.
              </p>
              <div className="mt-2">
                <p className="flex items-center justify- text-gray-600 font-medium">
                  <BiSolidCategory size={20} className="mr-1" />
                  Category: <span className="ml-2">Machine Learning</span>
                </p>
                <div className="mt-2">
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    Python
                  </span>
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    TensorFLow
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className=" text-primary shadow-lg p-4 col-span-1 md:col-span-2 rounded-xl">
            <div className="h-[250px] w-full relative">
              <img src={machineImg} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40" />
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-medium gradient-text">
                Booking System
              </h3>
              <p className="mt-2 text-black">
                As am hastily invited settled at limited civilly fortune me.
                Really spring in extent an by. Judge but built gay party world.
                Of so am he remember although required. Bachelor unpacked be
                advanced at. Confined in declared marianne is vicinity.
              </p>
              <div className="mt-2">
                <p className="flex items-center justify- text-gray-600 font-medium">
                  <BiSolidCategory size={20} className="mr-1" />
                  Category: <span className="ml-2">Machine Learning</span>
                </p>
                <div className="mt-2">
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    Python
                  </span>
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    TensorFLow
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className=" text-primary shadow-lg p-4 col-span-1 md:col-span-2 rounded-xl">
            <div className="h-[250px] w-full relative">
              <img src={machineImg} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40" />
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-medium gradient-text">
                Booking System
              </h3>
              <p className="mt-2 text-black">
                As am hastily invited settled at limited civilly fortune me.
                Really spring in extent an by. Judge but built gay party world.
                Of so am he remember although required. Bachelor unpacked be
                advanced at. Confined in declared marianne is vicinity.
              </p>
              <div className="mt-2">
                <p className="flex items-center justify- text-gray-600 font-medium">
                  <BiSolidCategory size={20} className="mr-1" />
                  Category: <span className="ml-2">Machine Learning</span>
                </p>
                <div className="mt-2">
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    Python
                  </span>
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    TensorFLow
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className=" text-primary shadow-lg p-4 col-span-1 md:col-span-2 rounded-xl">
            <div className="h-[250px] w-full relative">
              <img src={machineImg} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-secondary/40" />
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-medium gradient-text">
                Booking System
              </h3>
              <p className="mt-2 text-black">
                As am hastily invited settled at limited civilly fortune me.
                Really spring in extent an by. Judge but built gay party world.
                Of so am he remember although required. Bachelor unpacked be
                advanced at. Confined in declared marianne is vicinity.
              </p>
              <div className="mt-2">
                <p className="flex items-center justify- text-gray-600 font-medium">
                  <BiSolidCategory size={20} className="mr-1" />
                  Category: <span className="ml-2">Machine Learning</span>
                </p>
                <div className="mt-2">
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    Python
                  </span>
                  <span className="bg-gray-400 text-white py-1 px-2 rounded-md mr-2">
                    TensorFLow
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeDoPage;
