export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#f3f9fb] flex items-center" // Menggunakan warna Light Cyan sesuai referensi
    >
      {/* LEFT IMAGE SECTION */}
      <div className="absolute inset-0 lg:w-[60%]">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600"
          alt="hero"
          className="w-full h-full object-cover"
        />
        
        {/* DIAGONAL SHAPE - Menggunakan warna latar belakang yang sama untuk efek pemisah tajam */}
        <div className="absolute top-0 right-[-180px] h-full w-[450px] bg-[#f3f9fb] rotate-[10deg] origin-top shadow-[-20px_0_40px_rgba(0,0,0,0.02)]"></div>
      </div>

      {/* CONTENT AREA */}
      <div className="relative z-20 w-full">
        <div className="max-w-[1440px] mx-auto w-full px-12">
          <div className="grid lg:grid-cols-12 items-center">
            
            {/* EMPTY SPACE */}
            <div className="hidden lg:block lg:col-span-6"></div>

            {/* RIGHT CONTENT */}
            <div className="lg:col-span-6 flex justify-start lg:pl-16">
              <div className="w-full text-left">
                <p className="uppercase tracking-[8px] text-[#ff5a5f] font-extrabold text-lg mb-6"> {/* Aksen Coral dari logo Parador */}
                  Welcome To Sedap
                </p>

                <h1 className="text-6xl lg:text-8xl font-black leading-[1.1] text-[#2d3e50] tracking-tight"> {/* Navy gelap untuk teks utama */}
                  Makanan
                  <br />
                  <span className="text-[#ff5a5f]">Premium</span> {/* Warna Coral untuk penekanan */}
                  <br />
                  Untuk Hari
                  <br />
                  Spesialmu
                </h1>

                <p className="mt-8 text-slate-500 text-2xl leading-relaxed max-w-xl font-medium">
                  Nikmati pengalaman kuliner modern dengan menu pilihan,
                  rasa terbaik, dan pengiriman cepat hanya di Sedap.
                </p>

                {/* BUTTONS */}
                <div className="mt-12 flex flex-wrap gap-6">
                  <button className="bg-[#ff5a5f] hover:bg-[#e84a4f] transition-all text-white px-12 py-5 rounded-md text-xl font-bold shadow-xl shadow-red-100 hover:-translate-y-1">
                    Order Now
                  </button>

                  <button className="bg-transparent border-2 border-slate-200 hover:bg-white transition-all px-12 py-5 rounded-md text-xl font-bold text-slate-700 hover:-translate-y-1">
                    Explore Menu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FLOATING SEARCH BOX - Warna Navy Gelap sesuai tombol 'Check Availability' */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 w-[94%] max-w-7xl">
        <div className="bg-white rounded-[1rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden border border-slate-50">
          <div className="grid grid-cols-1 lg:grid-cols-4">
            <div className="p-10 border-r border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
              <p className="text-slate-400 text-sm font-bold uppercase mb-2 tracking-widest">Cari Menu</p>
              <h3 className="font-bold text-2xl text-[#2d3e50]">Nasi Goreng</h3>
            </div>

            <div className="p-10 border-r border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
              <p className="text-slate-400 text-sm font-bold uppercase mb-2 tracking-widest">Kategori</p>
              <h3 className="font-bold text-2xl text-[#2d3e50]">Makanan</h3>
            </div>

            <div className="p-10 border-r border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
              <p className="text-slate-400 text-sm font-bold uppercase mb-2 tracking-widest">Pengiriman</p>
              <h3 className="font-bold text-2xl text-[#2d3e50]">Express</h3>
            </div>

            <div className="bg-[#2d3e50] flex items-center justify-center p-10 group cursor-pointer"> {/* Warna Navy Gelap Parador */}
              <button className="text-white font-bold text-xl uppercase tracking-[2px]">
                Cari Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}