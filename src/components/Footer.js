import React from "react";

function Footer() {
  return (
    <footer className="bg-white text-gray-800 py-10 px-6 md:px-20 mt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Kiri */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-semibold mb-2">Rike Audina</h2>
        </div>

        {/* Tengah */}
        <div className="flex space-x-6 text-gray-600 text-sm">
          <a href="#about" className="hover:text-gray-800 duration-200">
            Tentang
          </a>
          <a href="#skills" className="hover:text-gray-800 duration-200">
            Keahlian
          </a>
          <a href="#portfolio" className="hover:text-gray-800 duration-200">
            Portfolio
          </a>
          <a href="#contact" className="hover:text-gray-800 duration-200">
            Kontak
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-5 text-xl">
          <a
            href="#"
            className="hover:text-pink-500 duration-300"
            aria-label="Instagram"
          >
            <i className="fab fa-instagram"></i>
          </a>
          <a
            href="#"
            className="hover:text-blue-500 duration-300"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
          <a
            href="#"
            className="hover:text-gray-700 duration-300"
            aria-label="GitHub"
          >
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>

      {/* Garis */}
      <div className="mt-10 border-t border-gray-300 pt-5 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Rike Audina. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;