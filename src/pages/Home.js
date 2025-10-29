import React from "react";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import AboutSection from "../components/AboutSection";
import SkillSection from "../components/SkillSection";
import PortfolioSection from "../components/PortfolioSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="bg-white text-gray-800">
      {/* Navbar */}
      <Navbar />

      {/* Spasi biar isi gak ketutupan navbar */}
      <div className="pt-20">
        {/* Hero Section */}
        <ProfileCard />

        {/* About Section */}
        <AboutSection />

        {/* Skills Section */}
        <SkillSection />

        {/* Portfolio Section */}
        <PortfolioSection />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default Home;