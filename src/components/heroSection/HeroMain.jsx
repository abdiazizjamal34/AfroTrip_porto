import HeroImage from "./HeroImage";
import HeroText from "./HeroText";

const HeroMain = () => {
  return (
    <div
      className="relative flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-500 to-blue-800 text-white"
      // style={{ backgroundImage: "url('/images/background.jpg')", backgroundSize: "cover" }}
    >
      <HeroImage/>
      <div className="absolute inset-0 flex flex-col justify-center items-center">
        <HeroText />
      </div>
    </div>
  );
};

export default HeroMain;
