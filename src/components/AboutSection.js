import React from "react";

function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 bg-[#f5f7fa] flex justify-center items-center"
    >
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-lg p-10 flex flex-col md:flex-row items-center gap-8">
        {/* Konten */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-gray-800">
            Tentang Saya
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Saya adalah seorang UI/UX Designer yang berdomisili di Surabaya dengan pengalaman di
            industri kreatif. Saya berfokus pada pembuatan solusi digital yang
            menarik secara visual, mudah digunakan, dan memberikan dampak
            positif bagi pengguna.
          </p>

          {/* Label skill kecil */}
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-[#EEF2FF] text-[#3B82F6] px-3 py-1 rounded-full text-sm font-medium">
              Problem Solver
            </span>
            <span className="bg-[#EEF2FF] text-[#3B82F6] px-3 py-1 rounded-full text-sm font-medium">
              Team Player
            </span>
            <span className="bg-[#EEF2FF] text-[#3B82F6] px-3 py-1 rounded-full text-sm font-medium">
              Fast Learner
            </span>
            <span className="bg-[#EEF2FF] text-[#3B82F6] px-3 py-1 rounded-full text-sm font-medium">
              Kreatif & Adaptif
            </span>
          </div>

          {/* Tombol */}
          <button className="bg-gradient-to-r from-[#3B82F6] to-[#9333EA] text-white px-6 py-3 rounded-lg font-medium shadow-md hover:opacity-90 transition">
            Konsultasi Gratis
          </button>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;