import React, { useState } from "react";
import logo from "../assets/logo.jpeg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/90 backdrop-blur-md shadow-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <img
            src={logo}
            alt="Cancer Awareness Logo"
            className="h-10 w-10 rounded-full object-cover shadow-md"
          />
          <span className="text-xl md:text-2xl font-semibold text-white tracking-wide">
            Hope<span className="text-pink-500 font-bold">Rise</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium text-gray-300">
          <li>
            <a href="#" className="hover:text-pink-500 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-pink-500 transition">
              About Us
            </a>
          </li>
          <li>
            <a href="#stories" className="hover:text-pink-500 transition">
              Stories
            </a>
          </li>
          <li>
            <a href="#quotes" className="hover:text-pink-500 transition">
              Inspiration
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-pink-500 transition">
              Get in Touch
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-200 text-2xl focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black/95 shadow-md border-t border-gray-700">
          <ul className="flex flex-col items-center py-4 space-y-3 text-gray-300 font-medium">
            <li>
              <a
                href="#"
                onClick={() => setIsOpen(false)}
                className="hover:text-pink-500"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={() => setIsOpen(false)}
                className="hover:text-pink-500"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#stories"
                onClick={() => setIsOpen(false)}
                className="hover:text-pink-500"
              >
                Stories
              </a>
            </li>
            <li>
              <a
                href="#quotes"
                onClick={() => setIsOpen(false)}
                className="hover:text-pink-500"
              >
                Inspiration
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-pink-500"
              >
                Get in Touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
