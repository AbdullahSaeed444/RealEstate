import React from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'Home Buyer',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    quote:
      "The team was incredibly professional and helped me find my dream home. Everything was smooth and stress-free!",
    rating: 5,
  },
  {
    id: 2,
    name: 'James Patel',
    title: 'Investor',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    quote:
      "Fantastic service and clear communication. I was guided through each step with confidence.",
    rating: 4,
  },
  {
    id: 3,
    name: 'Amina Khan',
    title: 'First-Time Buyer',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    quote:
      "They really cared about my needs. Highly recommend to anyone looking to buy a home!",
    rating: 5,
  },
];

const Star = ({ filled }) => (
  <svg
    className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-300'}`}
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.12 3.451a1 1 0 00.95.69h3.631c.969 0 1.371 1.24.588 1.81l-2.94 2.138a1 1 0 00-.364 1.118l1.12 3.45c.3.922-.755 1.688-1.54 1.118L10 13.347l-2.94 2.138c-.784.57-1.838-.196-1.539-1.118l1.12-3.45a1 1 0 00-.364-1.118L3.336 8.878c-.783-.57-.38-1.81.588-1.81h3.631a1 1 0 00.95-.69l1.12-3.451z" />
  </svg>
);

const Testimonial = () => {
  return (
    <section id="Testimonial" className="py-20 bg-white px-6 md:px-20 lg:px-32">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-3">
          What <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">Clients Say</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Real stories from people we’ve helped move into their dream homes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map(({ id, name, title, image, quote, rating }) => (
          <div
            key={id}
            className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={image}
                alt={name}
                className="w-14 h-14 rounded-full object-cover border-2 border-blue-500"
              />
              <div>
                <h4 className="text-lg font-semibold">{name}</h4>
                <p className="text-sm text-gray-500">{title}</p>
              </div>
            </div>
            <p className="text-gray-700 italic mb-4">"{quote}"</p>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} filled={i < rating} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
