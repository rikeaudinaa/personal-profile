import React from "react";
import ifestphoria from "../assets/images/ifestphoria.jpg";
import kopikita from "../assets/images/kopikita.png";
import dijadwalin from "../assets/images/dijadwalin.png";

function PortfolioSection() {
  const portfolios = [
    {
      image: ifestphoria,
      title: "iFestphoria Website",
      description:
        "Website untuk pemesanan tiket event teknik informatika unesa.",
      label: "Website",
    },
    {
      image: kopikita,
      title: "KopiKita ERP",
      description:
        "Platform integrasi Enterprise Resource Planning untuk bisnis KopiKita.",
      label: "Website",
    },
    {
      image: dijadwalin,
      title: "Dijadwalin Dashboard",
      description:
        "Dashboard analytics untuk SaaS dengan visual data yang interaktif & engaging.",
      label: "Dashboard",
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-6 md:px-20 bg-gray-50">
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Portfolio Pilihan</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Beberapa project terbaik yang pernah saya kerjakan untuk klien lokal maupun internasional.
        </p>
      </div>

      {/* Kartu Project */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {portfolios.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow">
                {item.label}
              </span>
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">{item.description}</p>
              <a
                href="#"
                className="text-blue-600 font-medium text-sm hover:underline"
              >
                Lihat Detail <span className="ml-1"></span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PortfolioSection;