import React from 'react';
import Navbar from '../components/Navbar';

const Header = () => {
  return (
    <div
      id="Header"
      className="min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden"
      style={{ backgroundImage: "url('/header_img.png')" }}
    >
      <Navbar />
      <div className="container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-md">
          Explore Homes that Fit Your Dreams
        </h2>
        <div className="space-x-6 mt-16">
          <a
            href="#Projects"
            className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black transition"
          >
            Projects
          </a>
          <a
            href="#Contacts"
            className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
