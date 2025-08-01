import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [showmobilemenu, setShowMobileMenu] = useState(false);

  // Prevent background scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = showmobilemenu ? "hidden" : "auto";
  }, [showmobilemenu]);

  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        <img src={assets.logo} alt="Logo" />

        <ul className="hidden md:flex gap-7 text-white">
          <li>
            <a href="#Header" className="cursor-pointer hover:text-gray-400">
              Home
            </a>
          </li>
          <li>
            <a href="#About" className="cursor-pointer hover:text-gray-400">
              About
            </a>
          </li>
          <li>
            <a href="#Projects" className="cursor-pointer hover:text-gray-400">
              Projects
            </a>
          </li>
          <li>
            <a href="#Testimonial" className="cursor-pointer hover:text-gray-400">
              Testimonials
            </a>
          </li>
        </ul>

        <button className="hidden md:block bg-white px-8 py-2 rounded-full cursor-pointer" id="#Contacts">
          Contact Us
        </button>

        <img
          src={assets.menu_icon}
          alt="Open Mobile Menu"
          className="md:hidden w-7 cursor-pointer"
          onClick={() => setShowMobileMenu(true)}
          aria-label="Open Menu"
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 bottom-0 z-20 w-full bg-white transform transition-transform duration-300 ${
          showmobilemenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-6">
          <img
            src={assets.cross_icon}
            alt="Close Menu"
            className="w-6 cursor-pointer"
            onClick={() => setShowMobileMenu(false)}
            aria-label="Close Menu"
          />
        </div>

        <ul className="flex flex-col items-center gap-4 mt-5 px-5 text-lg font-medium">
          {["Home", "About", "Projects", "Testimonials"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className="px-4 py-2 rounded-full inline-block"
                onClick={() => setShowMobileMenu(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
