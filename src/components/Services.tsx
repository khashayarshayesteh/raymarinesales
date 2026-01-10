import React, { useState } from 'react';
import BoatImage from '../assets/niceboat.png';
import flir from '../assets/flir1.jpg';


const Services: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <section className="py-16 bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center md:items-start gap-12">

        {/* Left Column - Fancy Cropped Boat */}
        <div className="md:w-1/2 flex justify-left md:justify-left relative overflow-hidden rounded-3xl shadow-2xl h-[500px]">
          {/* Optional subtle glow */}
          <div className=" inset-0 bg-gradient-to-tr from-blue-200 to-transparent blur-3xl opacity-40"></div>

          <img
            src={BoatImage}
            alt="Nice Boat"
            className="
              w-full
              h-full
              object-cover
              rounded-3xl
              transition-transform duration-500 ease-in-out
              hover:scale-105
            "
          />
        </div>

        {/* Right Column - Text */}
        <div className="md:w-1/2 text-left">
          {/* Top FLIR Image */}
          <div className="flex justify-start mb-4">
              <img
                src={flir}  // your FLIR image
                alt="FLIR Logo"
                className="w-72 h-auto"  // adjust size as needed
              />
          </div>

          {/* Intro */}
          <div className="mb-8">
            <h2 className="text-3xl md:text-3xl font-bold mb-4">
              Retail, Install, Warranty & Repair Center
            </h2>
            <p className="text-lg md:text-sm text-gray-700 leading-relaxed">
              We’re a Raymarine authorized service center serving southern California (San Diego, Dana Point, Newport Beach, Huntington Beach, Long Beach, Santa Monica, Marina Del Rey, and more). Contact us for any warranty work and professional installation of any Raymarine and NMEA 2000 equipment.
            </p>
          </div>

          {/* RETAIL Accordion */}
          <div className="mb-4 border-b border-gray-200 pb-4">
            <button
              onClick={() => toggleSection('retail')}
              className="w-full flex justify-between items-center text-2xl md:text-sm font-bold text-gray-900 focus:outline-none"
            >
              RETAIL
              <span className={`
                w-4 h-4
                flex items-center justify-center
                rounded-full
                bg-blue-400 text-white
                text-lg md:text-sm
                leading-none              /* fixes vertical alignment */
                select-none               /* prevents text selection on click */
              `}>
                {openSection === 'retail' ? '-' : '+'}
              </span>
            </button>
            {openSection === 'retail' && (
              <p className="mt-4 text-gray-700 text-lg md:text-sm leading-relaxed">
                Upgrade your electronics to enjoy the highest capacity of your vessel, and get free consultation along the way. We are an authorized and certified retailer, installer, and warranty repair center for Raymarine/FLIR electronics. We offer and match all online prices, yet we don’t just sell products; we provide professional solutions to make sure you have chosen the best products for your needs.
              </p>
            )}
          </div>

          {/* INSTALL & WARRANTY Accordion */}
          <div className="mb-4 border-b border-gray-200 pb-4">
            <button
              onClick={() => toggleSection('install')}
              className="w-full flex justify-between items-center text-2xl md:text-sm font-bold text-gray-900 focus:outline-none"
            >
              INSTALL & WARRANTY SERVICES
              <span className={`
                w-4 h-4
                flex items-center justify-center
                rounded-full
                bg-blue-400 text-white
                text-lg md:text-sm
                transition-transform duration-300
              `}>
                {openSection === 'install' ? '-' : '+'}
              </span>
            </button>
            {openSection === 'install' && (
              <p className="mt-4 text-gray-700 text-lg md:text-sm leading-relaxed">
                We are the experts when it comes to yacht customization and repair. If you like a certain electronics product and are told your helm does not have the space, give us a call — we will make it happen. Have us install your Raymarine electronics and enjoy a 3-year manufacturer’s full WARRANTY with labor included.
              </p>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
