import React from "react";
import property1 from "../assets/project_img_1.jpg";
import property2 from "../assets/project_img_2.jpg";
import property3 from "../assets/project_img_3.jpg";

const projects = [
  {
    id: 1,
    image: property1,
    title: "Luxury Villa in Hills",
    price: "$1.2M",
    location: "Beverly Hills, CA",
    tags: ["4 Bed", "Pool", "Garage"],
  },
  {
    id: 2,
    image: property2,
    title: "Modern Apartment",
    price: "$850K",
    location: "Downtown NYC",
    tags: ["2 Bed", "Smart Home", "Gym"],
  },
  {
    id: 3,
    image: property3,
    title: "Eco-Friendly House",
    price: "$690K",
    location: "Austin, TX",
    tags: ["Solar", "3 Bed", "Garden"],
  },
];

const Projects = () => {
  return (
    <section id="Projects" className="bg-gray-50 py-20 px-6 md:px-20 lg:px-32">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-3">
          Featured <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">Properties</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Browse our hand-picked selection of premium properties built for modern living.
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ id, image, title, price, location, tags }) => (
          <div
            key={id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 group"
          >
            <div className="relative">
              <img src={image} alt={title} className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
              <span className="absolute top-4 left-4 bg-blue-600 text-white text-sm px-3 py-1 rounded-full shadow-md">
                {price}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{title}</h3>
              <p className="text-sm text-gray-500 mb-4">{location}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#"
                className="inline-block text-blue-600 font-medium hover:underline"
              >
                View Property →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
