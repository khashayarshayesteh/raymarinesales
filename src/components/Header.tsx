import React from 'react';
import Hero from '../assets/Hero.jpg';

const Header: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        {/* Content */}
        <div className="relative text-center px-4">
          {/* Fancy Company Name */}
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-wider mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg">
            Ray Marine Sales
          </h1>

          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6">
            Marine Electronics & Sales
          </h2>

          <p className="text-xl md:text-2xl text-white max-w-2xl mx-auto mb-6">
            Professional marine electronics, installation, docking & security solutions
          </p>

          <a
            href="#contact"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg transition"
          >
            Get a Quote
          </a>
        </div>
      </section>
    </>
  );
};

export default Header;
