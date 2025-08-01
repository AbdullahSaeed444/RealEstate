import React from "react";
import aboutImg from "../assets/brand_img.png"; // Replace with your image path

const About = () => {
  return (
    <section id="About" className="py-20 px-6 md:px-20 lg:px-32 bg-white">
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Image with rounded clip */}
        <div className="flex-1">
          <div className="w-full h-full overflow-hidden rounded-tl-[150px] rounded-br-[150px]">
            <img src={aboutImg} alt="Building" className="w-full h-auto object-cover" />
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            About <span className="text-blue-500">Our Brand</span>
          </h2>
          <p className="text-gray-600 mb-6">Passionate About Properties, Dedicated to Your Vision</p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-blue-500">10+</h3>
              <p className="text-gray-700 text-sm">Years of Excellence</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-500">12+</h3>
              <p className="text-gray-700 text-sm">Projects Completed</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-500">20+</h3>
              <p className="text-gray-700 text-sm">Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-500">25+</h3>
              <p className="text-gray-700 text-sm">Ongoing Projects</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry’s standard dummy text ever since the 1500s...
          </p>

          {/* Button */}
          <button className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
            Learn more
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
