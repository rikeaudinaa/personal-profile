import React from "react";

function SkillSection() {
  return (
    <section id="skills" className="py-20 bg-[#f9fafb] text-center">
      <h2 className="text-3xl font-bold mb-4">Keahlian</h2>
      <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
        Saya menguasai berbagai tools dan teknologi untuk membangun produk digital yang modern.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {/* Figma */}
        <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition duration-300">
          <div className="flex justify-center mb-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg"
              alt="Figma"
              className="w-12 h-12"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Figma</h3>
          <p className="text-gray-500 text-sm">UI Design, Prototyping</p>
        </div>

        {/* JavaScript */}
        <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition duration-300">
          <div className="flex justify-center mb-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png"
              alt="JavaScript"
              className="w-12 h-12"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">JavaScript</h3>
          <p className="text-gray-500 text-sm">Front-End Development</p>
        </div>

        {/* React */}
        <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition duration-300">
          <div className="flex justify-center mb-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
              alt="React"
              className="w-12 h-12"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">React</h3>
          <p className="text-gray-500 text-sm">Web Apps</p>
        </div>

        {/* HTML & CSS */}
        <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition duration-300">
          <div className="flex justify-center mb-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg"
              alt="HTML & CSS"
              className="w-12 h-12"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">HTML & CSS</h3>
          <p className="text-gray-500 text-sm">Responsive Design</p>
        </div>
      </div>
    </section>
  );
}

export default SkillSection;