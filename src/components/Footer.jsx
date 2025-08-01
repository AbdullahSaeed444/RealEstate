import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="container mx-auto px-6 md:px-20 lg:px-32 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>&copy; {new Date().getFullYear()} DreamHomes Inc. All rights reserved.</p>
        <p className="mt-2 md:mt-0">🏠 Real Estate with Trust and Excellence</p>
      </div>
    </footer>
  );
};

export default Footer;
