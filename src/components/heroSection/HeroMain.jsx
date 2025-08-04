import HeroText from "./HeroText";

const HeroMain = () => {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url('/images/HexaPic.png')`, // Ensure this path is correct
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 flex flex-col justify-center items-center">
        <HeroText />
      </div>
    </div>
  );
};

export default HeroMain;
