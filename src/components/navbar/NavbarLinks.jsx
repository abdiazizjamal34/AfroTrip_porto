import { Link } from "react-scroll";

const links = [
  { link: "About Us", section: "about" },
  { link: "flights", section: "subkills" },
  { link: "Experience", section: "experience" },
  { link: "Service", section: "projects" },
  { link: "Contact", section: "contact" },
];

const NavbarLinks = () => {
  return (
    <ul className="flex lg:flex-row sm:flex-col gap-6 text-black font-body lg:relative sm:absolute sm:top-[120%] text-center left-[100%] lg:text-xl sm:text-xl backdrop-blur-lg  sm:w-full py-4">
      {links.map((link, index) => {
        return (
          <li key={index} className="group">
            <Link
              spy={true}
              smooth={true}
              duration={500}
              offset={-130}
              to={link.section}
              className="cursor-pointer text-black hover:text-cyan transition-all duration-500"
            >
              {link.link}
            </Link>
            <div className="mx-auto bg-cyan w-0 group-hover:w-full h-[1px] transition-all duration-500"></div>
          </li>
        );
      })}
    </ul>
  );
};

export default NavbarLinks;
