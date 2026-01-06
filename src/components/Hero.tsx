import { ArrowRight, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section
      className="relative h-[90vh] flex items-center"
      style={{
        backgroundImage: "url(/assets/hero.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
        <div className="max-w-3xl">
          <p className="uppercase tracking-widest text-blue-400 font-semibold mb-4">
            Trusted Local Marine Professionals
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Professional <br />
            <span className="text-blue-400">Yacht & Marine Services</span>
          </h1>

          <p className="text-xl text-gray-200 mb-10">
            Expert yacht maintenance, marine electronics installation, and
            on-demand marine support serving Dana Point, Newport Beach, and Long Beach.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-lg font-semibold transition"
            >
              Request Service
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="tel:9494660506"
              className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 px-8 py-4 rounded-lg font-semibold transition"
            >
              <Phone className="w-5 h-5" />
              (949) 466-0506
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
