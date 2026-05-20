import React from 'react';
import { Utensils, ShieldCheck, Zap, Heart } from "lucide-react";

export default function About() {
  const features = [
    {
      // Menggunakan aksen Coral untuk ikon
      icon: <Utensils className="text-[#ff5a5f]" size={32} />,
      title: "Menu Pilihan",
      desc: "Berbagai kurasi menu terbaik dari koki profesional kami."
    },
    {
      icon: <ShieldCheck className="text-[#ff5a5f]" size={32} />,
      title: "Kualitas Terjamin",
      desc: "Bahan segar pilihan yang diolah dengan standar kebersihan tinggi."
    },
    {
      icon: <Zap className="text-[#ff5a5f]" size={32} />,
      title: "Layanan Cepat",
      desc: "Sistem pengiriman express yang menjaga makanan tetap hangat sampai tujuan."
    },
    {
      icon: <Heart className="text-[#ff5a5f]" size={32} />,
      title: "Harga Bersahabat",
      desc: "Nikmati pengalaman kuliner mewah tanpa menguras kantong Anda."
    }
  ];

  return (
    <section id="about" className="py-32 bg-[#f3f9fb]"> {/* Background Light Cyan sesuai referensi */}
      <div className="max-w-7xl mx-auto px-10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2">
            <p className="uppercase tracking-[5px] text-[#ff5a5f] font-extrabold text-sm mb-4">
              Our Identity
            </p>
            <h2 className="text-5xl lg:text-6xl font-black text-[#2d3e50] leading-tight mb-8">
              Lebih Dari Sekedar <br />
              Aplikasi <span className="text-[#ff5a5f]">Kuliner</span>
            </h2>
            <p className="text-slate-500 text-xl leading-relaxed font-medium">
              Sedap adalah pelopor ekosistem kuliner modern yang hadir untuk memudahkan Anda menemukan kebahagiaan melalui makanan. Sejak awal, kami berkomitmen untuk menghubungkan rasa autentik dengan teknologi terdepan guna memberikan pengalaman bersantap yang tak terlupakan.
            </p>
          </div>
          
          {/* Visual Element / Brand Message Card */}
          <div className="lg:w-1/2 bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-blue-100/20 border border-slate-50">
            <h3 className="text-2xl font-bold text-[#2d3e50] mb-4">Misi Utama Kami</h3>
            <p className="text-slate-600 text-lg leading-8">
              "Menciptakan momen spesial di setiap hidangan dengan mengedepankan kualitas rasa, kecepatan pelayanan, dan kemudahan akses bagi seluruh pencinta kuliner di Indonesia."
            </p>
            <div className="mt-8 flex items-center gap-4">
               <div className="w-12 h-1 bg-[#ff5a5f] rounded-full"></div>
               <span className="font-bold text-[#2d3e50] italic tracking-tight">Founder of Sedap.</span>
            </div>
          </div>
        </div>

        {/* Features/Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300 border border-slate-50 hover:shadow-xl hover:shadow-red-100/30 group"
            >
              {/* Efek hover box ikon berubah menjadi Coral */}
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#ff5a5f] transition-colors">
                <div className="group-hover:text-white transition-colors">
                  {item.icon}
                </div>
              </div>
              <h4 className="text-xl font-bold text-[#2d3e50] mb-3">{item.title}</h4>
              <p className="text-slate-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}