import React from "react";
import heroimg from "../assets/heroimage.jpeg";

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center w-full h-screen bg-neutral-950 overflow-hidden">
      {/* Background Image */}
      <img
        src={heroimg}
        alt="Cancer Awareness Banner"
        className="absolute inset-0 w-4/5 max-w-6xl h-auto mx-auto object-cover opacity-80 rounded-2xl transition-transform duration-1000 ease-in-out hover:scale-105 sm:w-11/12"
      />

      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70 rounded-2xl"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-[0_4px_10px_rgba(255,255,255,0.25)] tracking-wide transition-all duration-500 hover:text-pink-200">
          Together for Strength, Hope, and Healing
        </h1>

        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-6 leading-relaxed">
          Raising awareness, spreading kindness, and standing beside every warrior with care and courage 💫
        </p>

        <a
          href="#about"
          className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-pink-400/50"
        >
          Learn More
        </a>
      </div>
    </section>
  );
};

export default Hero;
