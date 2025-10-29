import React from "react";

function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 bg-[#f9fafb] flex justify-center items-center"
    >
      <div className="relative max-w-6xl w-full px-6 md:px-0">
        {/* Kotak kiri */}
        <div className="bg-gradient-to-r from-[#3B82F6]/10 to-[#9333EA]/10 
                rounded-3xl shadow-xl p-10 md:p-16 relative z-0
                w-3/4 mx-auto">
            <div className="max-w-md">
            <h2 className="text-3xl font-semibold text-gray-900 mb-8">
              Tertarik <br />
              Kolaborasi?
            </h2>
            <p className="text-gray-600 mb-8">
              Mari diskusikan <br />
              project impian Anda. <br />
              Saya siap <br />
              membantu <br />
              mewujudkan <br />
              produk digital <br />
              yang impactful <br />
              untuk bisnis Anda.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-[#3B82F6] text-lg">
                  <i className="fas fa-envelope"></i>
                </span>
                rike.23055@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-500 text-lg">
                  <i className="fab fa-whatsapp"></i>
                </span>
                0812-3456-7890
              </li>
              <li className="flex items-center gap-3">
                <span className="text-pink-500 text-lg">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                Surabaya, Indonesia
              </li>
            </ul>
          </div>
        </div>

        {/* Kotak Kanan */}
        <div className="md:absolute md:top-1/2 md:right-6 transform md:-translate-y-1/2 md:w-3/5 bg-white rounded-3xl shadow-2xl p-8 relative z-10 mt-10 md:mt-0">
          <form className="space-y-5">
            <div className="flex flex-col md:flex-row gap-5">
              <input
                type="text"
                placeholder="Nama"
                className="w-full md:w-1/2 border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full md:w-1/2 border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>
            <textarea
              placeholder="Pesan"
              rows="4"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#9333EA] text-white py-3 rounded-md font-medium shadow-md hover:opacity-90 transition flex justify-center items-center gap-2"
            >
              Kirim Pesan <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;