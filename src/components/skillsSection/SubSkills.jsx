import React from "react";
import { motion } from "framer-motion"; // Add this import

const images = [
  "/images/3.png",
  "/images/4.png",
  "/images/5.png",
  "/images/6.png",
  // "/images/delta.png",
  // "/images/emrets.png",
  // "/images/HexaPic.png",
  // "/images/her.png",


];

const SubSkills = () => {
  return (
    // some heder of the // subskills section
    <div className="flex flex-col items-center justify-center w-full h-full p-4">
      <h2 className="text-2xl font-bold text-darkBlue mb-4">Our prtiner airless</h2>
      <p className="text-lg  text-blue mb-8">Best airlins  logo:</p>
    {/* // <div className="border-y-2 border-lightGrey relative"> */}
      <motion.div className="relative self-end h-full w-full items-center justify-center overflow-hidden">
        <motion.div
          className="flex h-80 w-[50%]" // Adjust width to fit all images
          initial={{ x: 0 }}
          animate={{ x: "-100%" }} // Slide through all images
          transition={{
            duration: 10, // Adjust duration for smoother sliding
            ease: "easeInOut",
            repeat: Infinity,
          }}
        >
          {images.map((src, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-full h-full relative"
              style={{
                backgroundImage: `url(${src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                // backgroundAttachment: "scroll", // Add this property
              }}
            >
              {/* Uncomment if you want to use <img> tags instead of background images */}
              {/* <img
                src={src}
                alt={`Slide ${index + 1}`}
                className="w-auto h-auto md:max-w-[570px] sm:max-w-[380px] absolute bottom-[0px] z-10 left-[50%] -translate-x-[50%]"
              /> */}
            </div>
          ))}
        </motion.div>
      </motion.div>
    // </div>
  );
};

export default SubSkills;