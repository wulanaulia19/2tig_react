import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full font-sans overflow-hidden">
      
      {/* 1. MEGA NEWSLETTER SECTION (Full Width & Decorative) */}
      <div className="relative bg-white py-32 px-10 text-center border-t border-slate-100">
        {/* Dekorasi Latar Belakang (Pure CSS) */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-50 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-50 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl opacity-50"></div>

        <div className="relative z-10">
          <p className="text-[#00c853] font-black uppercase tracking-[6px] mb-4">Newsletter</p>
          <h2 className="text-5xl lg:text-7xl font-black text-[#2d3e50] mb-8 leading-tight">
            Subscribe & Get <br /> <span className="text-[#ff4d4d]">Special Discount!</span>
          </h2>
          <p className="text-slate-400 mb-12 max-w-2xl mx-auto text-xl leading-relaxed">
            Jangan sampai ketinggalan! Berlangganan sekarang untuk mendapatkan <br />
            penawaran eksklusif dan menu terbaru setiap minggunya.
          </p>
          
          <div className="max-w-3xl mx-auto flex shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] rounded-full overflow-hidden border border-slate-100 p-2 bg-white">
            <input 
              type="email" 
              placeholder="Masukkan Alamat Email Anda..." 
              className="flex-1 px-10 py-6 outline-none text-slate-600 text-xl font-medium"
            />
            <button className="bg-[#ff4d4d] text-white px-14 py-6 rounded-full font-black text-xl hover:bg-red-600 hover:shadow-xl hover:shadow-red-200 transition-all duration-300">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT (Deep Navy Section) */}
      <div className="bg-[#2d3e50] text-white py-28 px-12 lg:px-24">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20">
          
          {/* Brand Bio */}
          <div className="space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border-2 border-[#00c853] rounded-2xl flex items-center justify-center font-black text-2xl text-[#00c853]">S</div>
              <h2 className="text-4xl font-black tracking-tighter">Sedap<span className="text-[#ff4d4d]">.</span></h2>
            </div>
            <p className="text-slate-300 text-lg leading-loose">
              Management culinary includes a broad range of activities, and the many flavors and their members often define these practices.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'LN'].map((social) => (
                <div key={social} className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center font-bold text-xs hover:bg-[#ff4d4d] hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-white/10">
                  {social}
                </div>
              ))}
            </div>
          </div>

          {/* Services List */}
          <div>
            <h3 className="text-xl font-black mb-12 uppercase tracking-widest text-[#00c853]">Services</h3>
            <ul className="space-y-5 text-slate-300 text-lg font-medium">
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>→</span> Delicious Food</li>
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>→</span> Express Delivery</li>
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>→</span> Event Catering</li>
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>→</span> Dining Plan</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-black mb-12 uppercase tracking-widest text-[#00c853]">Quick Link</h3>
            <ul className="space-y-5 text-slate-300 text-lg font-medium">
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>•</span> About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>•</span> Popular Menu</li>
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>•</span> Pricing Plan</li>
              <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><span>•</span> Contact Us</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xl font-black mb-12 uppercase tracking-widest text-[#00c853]">Contact</h3>
            <ul className="space-y-8 text-slate-300 text-lg">
              <li className="flex items-start gap-4">
                <span className="text-2xl">📍</span>
                <span>Jl. Teknologi No. 101, <br /> Pekanbaru, Riau 28292</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="text-2xl">📞</span>
                <span>+62 812 3456 789</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="text-2xl">✉️</span>
                <span>sedap@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. MEGA BOTTOM BAR */}
      <div className="bg-[#1a2635] py-10 px-12 lg:px-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-lg">
            Copyright © 2026 <span className="text-white font-bold">Sedap</span> by <span className="text-[#00c853] font-black">Aul</span>. All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop} 
            className="group bg-[#ff4d4d] px-10 py-4 rounded-2xl font-black text-white hover:bg-red-600 transition-all flex items-center gap-3 shadow-xl shadow-red-900/20"
          >
            BACK TO TOP <span className="group-hover:-translate-y-1 transition-transform text-2xl">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}