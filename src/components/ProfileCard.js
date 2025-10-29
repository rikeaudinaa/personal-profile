import React from "react";
import profile from "../assets/images/profile.jpg";

function ProfileCard() {
  return (
    <section
      id="home"
      className="flex flex-col-reverse md:flex-row items-center justify-between px-10 md:px-20 py-24 bg-gradient-to-r from-blue-100 via-pink-100 to-purple-100"
    >
      <div className="max-w-xl text-center md:text-left">
        <p className="text-gray-600 mb-2">Hi, I’m</p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Rike Audina
        </h1>
        <span className="inline-block bg-purple-600 text-white text-sm px-3 py-1 rounded-full font-medium mb-5">
          UI/UX Designer
        </span>
        <p className="text-gray-600 leading-relaxed mb-8">
          Membantu brand dan bisnis membangun produk digital yang impactful
          melalui desain yang kreatif, modern, dan user-centric.
        </p>

        <div className="flex justify-center md:justify-start gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-full transition duration-300">
            Lihat Karya
          </button>
          <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium px-6 py-2 rounded-full transition duration-300">
            Hubungi Saya
          </button>
        </div>
      </div>

      <div className="relative mb-10 md:mb-0">
       <div className="absolute -top-4 -left-4 bg-[#EEF2FF] p-7 rounded-lg shadow-lg">
            <span className="text-white text-lg"></span>
        </div>
        <div className="absolute -bottom-4 -right-4 bg-purple-500 p-10 rounded-full shadow-lg">
            <span className="text-white text-lg"></span>
        </div>

        <img
          src={profile}
          alt="profile"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-xl border-4 border-white"
        />
      </div>
    </section>
  );
}

export default ProfileCard;