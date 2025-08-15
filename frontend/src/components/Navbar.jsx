import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-gray-200 w-full shadow-sm">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="text-lg font-bold tracking-wide">
          Acme Co
        </div>

        <div className="flex items-center gap-6">
          <a href="#home" className="hover:text-blue-600 font-medium transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-blue-600 font-medium transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-blue-600 font-medium transition-colors">
            Services
          </a>
          <a href="#contact" className="hover:text-blue-600 font-medium transition-colors">
            Contact
          </a>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
