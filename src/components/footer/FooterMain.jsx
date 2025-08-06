
import { Link } from "react-scroll";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { PiWhatsappLogoBold } from "react-icons/pi";

const FooterMain = () => {
  const quickLinks = [
    { name: "Home", section: "home" },
    { name: "About Us", section: "about" },
    { name: "Testimonials", section: "testimonials" },
    { name: "About Ethiopia", section: "ethiopia" },
    { name: "Travel Info", section: "travel" },
    { name: "Contact Us", section: "contact" },
  ];

  const tourLinks = [
    "✅ Flight Ticket Booking – Local & international at competitive rates",
    "✅ Hotel Booking – Comfortable stays, budget to luxury",
    "✅ Visa Application Support – Guidance and form assistance",
    "✅ Tour Guide Services – Explore Ethiopia & beyond with expert guides",
    "✅ Cargo & Express Services – Fast and reliable delivery worldwide",
    "✅ Travel Consultation – Personalized advice for all your travel needs",

  
  ];

  return (
    <footer className="bg-orange text-white px-10 py-10 gap-7">
      <div className="  ml-20 grid md:grid-cols-4 gap-44 text-lg">
        {/* About */}
        <div>
          <h2 className="text-lg font-bold mb-2">About Afro Trip Express</h2>
          <p>
            We offer the best services at an affordable price from start to finish.
            Our philosophy stems from an old adage – leaving no stone unturned –
            which makes us reputable in Ethiopian tour and travel circles.
          </p>
          <p className="mt-3 font-semibold">We Accept Credit Cards</p>
          <div className="flex gap-2 mt-2">
            <img src="/visa.png" alt="Visa" className="h-6" />
            <img src="/mastercard.png" alt="MasterCard" className="h-6" />
            <img src="/amex.png" alt="Amex" className="h-6" />
            <img src="/paypal.png" alt="PayPal" className="h-6" />
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:mt-0 mt-8 ml-28">
          <h2 className="text-lg font-bold mb-02 ">Quick Links</h2>
          <ul className="space-y-1">
            {quickLinks.map((item, idx) => (
              <li key={idx}>
                <Link
                  to={item.section}
                  smooth={true}
                  duration={500}
                  offset={-100}
                  className="cursor-pointer hover:text-orange-600 transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Tours */}
        <div className="">
          <h2 className="text-lg font-bold mb-2">🌍 Our Services </h2>
          <ul className="space-y-1">
            {tourLinks.map((item, idx) => (
              <li key={idx} className="hover:text-orange-600 transition">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="ml-20 md:mt-0 mt-8">
          <h2 className="text-lg font-bold mb-2">Contact Us</h2>
          <div className="space-y-2">
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> +251935553000
            </p>
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> +251 915229739
            </p>
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> +251 934142258
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope /> info@afrotripexpress.com
            </p>
            <p className="flex items-start gap-2">
              <FaMapMarkerAlt />  Gumsa Tower , Bole Michael, Addis Ababa, Ethiopia
            </p>
          </div>
          <div className="flex gap-3 mt-4 text-white">
            <a href="#" className="bg-black p-2 rounded"><FaFacebookF /></a>
            <a href="#" className="bg-black p-2 rounded"><FaInstagram /></a>
            <a href="#" className="bg-black p-2 rounded"><FaLinkedinIn /></a>
            <a href="#" className="bg-green-600 p-2 rounded"><PiWhatsappLogoBold /></a>
          </div>
        </div>
      </div>

      {/* Footer line */}
      <div className="border-t border-gray-300 mt-10 pt-4 text-center text-xs text-gray-500">
        Website Designed by Abdiaziz jamal – Copyright 2025 Afro Trip Express | All Rights Reserved.
      </div>
    </footer>
  );
};

export default FooterMain;














// import { Link } from "react-scroll";

// const FooterMain = () => {
//   const footerLinks = [
//     {
//       name: "About Me",
//       section: "about",
//     },
//     {
//       name: "Skills",
//       section: "skills",
//     },
//     {
//       name: "Experience",
//       section: "experience",
//     },
//     {
//       name: "Projects",
//       section: "projects",
//     },
//   ];
//   return (
//     <div className="px-4 md:px-0 py-8 bg-darkOrange text-black">
//       <div className="w-full h-[1px] bg-lightGrey mt-24"></div>
//       <div className="md:flex justify-between mt-4 max-w-[1200px] mx-auto sm:hidden">
//         <p className="text-3xl text-white ">Afro Trip Express</p>
//         <ul className="flex gap-4 text-white text-xl">
//           {footerLinks.map((item, index) => {
//             return (
//               <li key={index}>
//                 <Link
//                   spy={true}
//                   smooth={true}
//                   duration={500}
//                   offset={-120}
//                   to={item.section}
//                   className="hover:text-white transition-all duration-500 cursor-pointer"
//                 >
//                   {item.name}
//                 </Link>
//               </li>
//             );
//           })}
//         </ul>
//       </div>
//       <p className="max-w-[1200px] mx-auto text-right mt-2 mb-12 text-sm text-black">
//         © 2024 Afro Trip Express  | All Rights Reserved.
//       </p>
//     </div>
//   );
// };

// export default FooterMain;
