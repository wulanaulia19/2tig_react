import React from 'react';
import products from "../data/products";
import { Star, CheckCircle } from "lucide-react";

export default function Products() {
  return (
    <section className="bg-white">
      {/* SECTION 1: EXCLUSIVE OFFER (Meniru bagian atas image_62c2e1.jpg) */}
      <div className="max-w-7xl mx-auto px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800" 
              alt="Exclusive Offer" 
              className="rounded-[2.5rem] shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
          <div className="space-y-6">
            <p className="text-[#ff4d4d] font-bold uppercase tracking-widest text-sm">Exclusive Offer</p>
            <h2 className="text-5xl font-black text-[#2d3e50] leading-tight">
              Nikmati Menu Spesial <br /> Akhir Pekan di Sedap.
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              Dapatkan pengalaman kuliner tak terlupakan dengan paket hemat keluarga. Bahan pilihan, rasa autentik, dan suasana yang nyaman menanti Anda.
            </p>
            
            <div className="flex items-center gap-12 py-6 border-y border-slate-100">
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase mb-1">Porsi</p>
                <div className="flex text-orange-400 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                </div>
                <p className="font-bold text-[#2d3e50]">2-3 Orang</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase mb-1">Harga Promo</p>
                <p className="text-2xl font-black text-[#ff4d4d]">Rp 150.000</p>
              </div>
            </div>

            <button className="bg-[#ff4d4d] text-white px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-red-600 transition-all">
              Book Table Now
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: POPULAR MENU (Meniru bagian tengah image_62c2e1.jpg) */}
      <div id="products" className="py-24 bg-[#f4f7f9]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-[#2d3e50] mb-2">Our Most Popular Menu</h2>
              <p className="text-slate-400">Pilihan menu yang paling banyak dipesan minggu ini.</p>
            </div>
            <button className="px-6 py-2 border border-[#ff4d4d] text-[#ff4d4d] rounded-lg font-bold hover:bg-[#ff4d4d] hover:text-white transition-all">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="bg-white rounded-[2rem] shadow-sm overflow-hidden group hover:shadow-xl transition-all">
                <div className="h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-duration-500" />
                </div>
                <div className="p-8">
                  <p className="text-[#ff4d4d] text-xs font-bold uppercase mb-2">Signature Dish</p>
                  <h3 className="text-2xl font-bold text-[#2d3e50] mb-4">{product.name}</h3>
                  <div className="flex items-center justify-between border-t pt-6">
                    <span className="font-black text-[#2d3e50]">Rp {product.price.toLocaleString()}</span>
                    <div className="flex text-orange-400 items-center gap-1">
                      <Star size={14} fill="currentColor" />
                      <span className="text-slate-400 text-sm font-bold">4.5</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: STATS (Meniru bagian bawah image_62c2e1.jpg) */}
      <div className="relative py-20 bg-[#0f172a] text-white overflow-hidden">
        {/* Background Image Overlay seperti di referensi */}
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600" className="w-full h-full object-cover" alt="bg" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div className="border-r border-white/10 last:border-0">
              <h4 className="text-5xl font-black mb-2">302+</h4>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Pilihan Menu</p>
            </div>
            <div className="border-r border-white/10 last:border-0">
              <h4 className="text-5xl font-black mb-2">25</h4>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Cabang Resto</p>
            </div>
            <div className="border-r border-white/10 last:border-0">
              <h4 className="text-5xl font-black mb-2">510+</h4>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Ulasan Positif</p>
            </div>
            <div className="last:border-0">
              <h4 className="text-5xl font-black mb-2">65</h4>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Koki Ahli</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}