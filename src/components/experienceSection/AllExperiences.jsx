import SingleExperience from "./SingleExperience";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const experiences = [
  {
    job: "Mobile Developer",
    company: "  bus ticket App",
    date: "2024 ",
    responsibilities: [
      "Implementing reusable components.",
      "Participating in large scale application.",
      "Working on the performance of Mobile applications.",
      "Generating new ideas for better user experience.",
    ],
  },
  {
    job: "Front-End Developer",
    company: "School-mangmet system",
    date: "2023 ",
    responsibilities: [
      "I was responsible for designing the user interface, coding.",
      " created an easy-to-use and reliable solution for school management..",
      "Throughout the project, I applied my knowledge of ReacJs TailwindCss .. ",
    ],
  },
  {
    job: "Backend developer",
    company: "GDG",
    date: "2024 ",
    responsibilities: [
      "Teaching JavaScript, React and TailwindCSS.",
      "Participating in preparing course materials.",
      "Helping students through their way in learning web development technologies.",
    ],
  },
];

const AllExperiences = () => {
  return (
    <div className="flex md:flex-row sm:flex-col items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 0 ? (
              <motion.div
                variants={fadeIn("right", 0)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.7 }}
              >
                <FaArrowRightLong className="text-6xl text-orange lg:block sm:hidden" />
              </motion.div>
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperiences;
