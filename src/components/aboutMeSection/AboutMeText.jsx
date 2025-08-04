import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-cyan mb-10">About Me</h2>
      <p>
        I’m Abdiaziz ,a passionate and dedicated junior software engineer, eager to bring fresh perspectives and innovative solutions to the tech industry.
         With a solid foundation in software development and a keen interest in continuously expanding my skill set, I am committed to delivering high-quality work.
        Over the past few years, I’ve worked on various projects, where I gained hands-on experience in coding, problem-solving, and collaborating with cross-functional teams. 
        My enthusiasm for learning new technologies and methodologies drives me to stay updated with the latest trends in the field.
        I am looking to further develop my career by contributing to dynamic and challenging projects, and I am excited about the opportunity to grow as part of a forward-thinking team
      </p>
      <button className="border border-orange rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-orange transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-white hover:text-cyan transition-all duration-500"
        >
          My Projects
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
