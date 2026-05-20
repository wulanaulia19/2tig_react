import React from 'react';
import testimonials from "../data/testimonials"; 
import { Quote } from "lucide-react";

export default function Testimonials() {
  // Mengambil hanya 5 item sesuai poin penilaian
  const displayTestimonials = testimonials.slice(0, 5);

  return (
    <section id="testimonials" className="py-32 bg-[#f3f9fb]"> {/* Background Light Cyan sesuai referensi */}
      <div className="max-w-7xl mx-auto px-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="uppercase tracking-[5px] text-[#ff5a5f] font-extrabold text-sm mb-4">
            Testimonials
          </p>
          <h2 className="text-5xl font-black text-[#2d3e50] mb-6">
            Apa Kata <span className="text-[#ff5a5f]">Pelanggan</span> Kami?
          </h2>
          <div className="w-24 h-1.5 bg-[#ff5a5f] mx-auto rounded-full"></div>
        </div>

        {/* Testimonial Grid - Menampilkan avatar, nama, dan isi ulasan */}
        <div className="flex flex-wrap justify-center gap-8">
          {displayTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-100/20 border border-slate-50 w-full md:w-[calc(50%-2rem)] lg:w-[calc(33.333%-2rem)] relative group hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon Quote dengan aksen Coral transparan */}
              <Quote className="absolute top-8 right-8 text-red-50 group-hover:text-[#ff5a5f]/10 transition-colors" size={56} />
              
              <div className="relative z-10">
                <p className="text-slate-600 text-lg leading-relaxed italic mb-8">
                  "{item.review}"
                </p>

                <div className="flex items-center gap-4">
                  {/* Avatar menggunakan generator sesuai instruksi */}
                  <div className="w-16 h-16 p-1 border-2 border-[#ff5a5f] rounded-full flex-shrink-0 overflow-hidden">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-full h-full rounded-full object-cover bg-slate-100"
                      onError={(e) => { 
                        e.target.onerror = null; 
                        e.target.src = `https://ui-avatars.com/api/?name=${item.name}&background=ff5a5f&color=fff`; 
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="font-black text-[#2d3e50] text-xl leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-[#ff5a5f] text-sm font-bold">Verified Buyer</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}