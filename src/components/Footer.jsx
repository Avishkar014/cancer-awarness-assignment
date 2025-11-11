import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-gray-300 border-t border-sky-600 py-8 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 space-y-4 md:space-y-0">
        <p className="text-sm md:text-base text-gray-400 text-center md:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="text-sky-400 font-semibold">
            Cancer Awareness & Support
          </span>{" "}
          — Spreading hope, strength, and awareness together.
        </p>

        <div className="flex items-center space-x-6 text-sm">
          <a
            href="#about"
            className="text-pink-400 hover:text-sky-400 transition-colors"
          >
            About Us
          </a>
          <a
            href="#community"
            className="text-pink-400 hover:text-sky-400 transition-colors"
          >
            Our Community
          </a>
          <a
            href="#contact"
            className="text-pink-400 hover:text-sky-400 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
