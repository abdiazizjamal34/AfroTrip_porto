import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-blue mb-10">About Us</h2>
      <p className="text-lg text-lightGrey leading-8">
        we are a that make traveling easier and more enjoyable for everyone. <br />
        Our mission is to provide a platform that connects travelers with local guides, offering personalized experiences and insights into the culture and attractions of their destination. <br />
        We believe that travel should be accessible to all, and we strive to create a community where travelers can share their experiences and recommendations. <br />
        Whether you're looking for a guided tour, a unique cultural experience, or simply want to connect with other travelers, we have something for you. <br />
        Join us on our journey to make travel more enriching and fulfilling for everyone!
        <br />
        <br />
        <span className="text-orange font-bold">Let's connect and explore the world together!</span>
      </p>
      <button className="border border-orange rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-orange transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-blue  hover:text-cyan transition-all duration-500"
        >
         Our services
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
