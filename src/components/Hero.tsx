import React from 'react';
import HeroImage from '../assets/newboat.png';

const Hero: React.FC = () => {
  return (
    <section
      className="h-screen bg-cover bg-top relative flex items-start justify-left"
      style={{ backgroundImage: `url(${HeroImage})`, marginTop: 0 }}
    >
      {/* Overlay to improve text readability */}
      <div className=" inset-0 bg-black bg-opacity-90"></div>

      {/* Content */}
      <div className="relative text-left px-4">
        {/* Fancy Company Name */}
        <h4 className="text-5xl md:text-6xl font-extrabold tracking-wider mb-4 text-white drop-shadow-lg">
          Welcome to the World
        </h4>

        <h4 className="text-5xl md:text-6xl font-extrabold tracking-wider mb-4 text-white drop-shadow-lg">
          of BUNDLES
        </h4>

        <p className="text-xl md:text-2xl text-white max-w-4xl mx-auto mb-6">
          Raymarine/FLIR Authorized dealer Serving Southern California
        </p>

        <a
          href="#contact"
          className="text-white text-xl md:text-2xl font-semibold hover:underline transition"
        >
         Free Consultation 949-466-0506
        </a>
      </div>
    </section>
  );
};

export default Hero;
