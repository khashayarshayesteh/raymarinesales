// src/components/Gallery.tsx
import React from 'react';

const images = [
  'https://digitechmarine.com/wp-content/uploads/2020/12/cleaning-CS6WcA_9.jpg',
  'https://digitechmarine.com/wp-content/uploads/2020/12/security-DhRhSLPB.png',
  'https://digitechmarine.com/wp-content/uploads/2020/12/docking-BLSRVHgI.jpg',
  'https://digitechmarine.com/wp-content/uploads/2020/12/hero-C0ttr2HI.png',
];

const Gallery: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12">Gallery</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-2xl">
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                className="w-full h-60 object-cover transform hover:scale-105 transition"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
