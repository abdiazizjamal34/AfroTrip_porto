import { motion } from "framer-motion";
import { PiHexagonThin } from "react-icons/pi";

const images = [
  "/images/flyt.jpeg",
  "/images/sample.png",
  "/images/HexaPic.png",
  "/images/her.png",
];

const HeroImage = () => {
  return (
    <motion.div
      className="relative self-end h-full w-full items-center justify-center overflow-hidden"
    >
      <motion.div
        className="flex h-full w-[100%]" // Adjust width to fit all images
        initial={{ x: 0 }}
        animate={{ x: "-300%" }} // Slide through all images
        transition={{
          duration: 110, // Adjust duration for smoother sliding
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

      <div className="absolute -z-10 flex justify-center items-center animate-pulse">
        <PiHexagonThin className="md:h-[90%] sm:h-[120%] min-h-[600px] w-auto text-cyan blur-md animate-[spin_20s_linear_infinite]" />
      </div>
    </motion.div>
  );
};

export default HeroImage;
