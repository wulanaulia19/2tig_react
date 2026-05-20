import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f0f4f0] flex items-center justify-center px-6 py-24">
      <div className="max-w-md w-full text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <span className="text-[12rem] font-bold text-emerald-900">404</span>
          </div>
          
          <div className="relative z-10 flex justify-center">
            <svg className="w-40 h-40 text-emerald-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl mb-4">
          Halaman tidak ditemukan!
        </h1>
        <p className="text-emerald-800/80 mb-10 leading-relaxed">
          Halaman yang kamu cari sepertinya tidak pernah ada di sini.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105"
          >
            Kembali ke Beranda
          </Link>
          
          <Link
            href="/contact"
            className="inline-flex justify-center items-center px-6 py-3 border-2 border-emerald-600 text-base font-medium rounded-full text-emerald-700 hover:bg-emerald-50 transition-all duration-300"
          >
            Hubungi Kami
          </Link>
        </div>

        {/* Footer Kecil */}
        <div className="mt-16 flex justify-center gap-2 opacity-40">
          <div className="h-2 w-2 rounded-full bg-emerald-600"></div>
          <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
          <div className="h-2 w-2 rounded-full bg-emerald-200"></div>
        </div>
      </div>
    </div>
  );
}