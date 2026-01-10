import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
};

export default App;
