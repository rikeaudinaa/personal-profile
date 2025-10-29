import React from "react";
import profile from "../assets/images/profile.jpg"; 

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      {/* Logo dan Nama */}
      <div className="flex items-center space-x-3">
        <img
            src={profile}
            alt="logo"
            className="w-10 h-10 rounded-full"
        />

        <span className="font-semibold text-gray-800 text-lg">
          Rike Audina
        </span>
      </div>

      {/* Menu Navigasi */}
      <ul className="hidden md:flex items-center space-x-8 text-gray-600 font-medium">
        <li>
          <a href="#about" className="hover:text-blue-600 duration-200">
            About
          </a>
        </li>
        <li>
          <a href="#skills" className="hover:text-blue-600 duration-200">
            Skills
          </a>
        </li>
        <li>
          <a href="#portfolio" className="hover:text-blue-600 duration-200">
            Portfolio
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-600 duration-200">
            Contact
          </a>
        </li>
      </ul>

      {/* Icon Sosial */}
      <div className="hidden md:flex items-center space-x-4">
        <a href="#" className="text-gray-600 hover:text-blue-600">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="#" className="text-gray-600 hover:text-blue-600">
          <i className="fab fa-github"></i>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;