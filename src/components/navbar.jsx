import { Link } from "react-router-dom";
import { ShoppingCart, Search, UtensilsCrossed } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full z-50 bg-[#f3f9fb] shadow-sm sticky top-0">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 bg-[#ff5a5f] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-200 transition-transform group-hover:rotate-12">
            <UtensilsCrossed size={24} strokeWidth={2.5} />
          </div>

          <div className="flex flex-col">
            <h1 className="text-2xl font-black text-[#2d3e50] leading-none tracking-tighter">
              SEDAP<span className="text-[#ff5a5f]">.</span>
            </h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[2px]">Premium Food</p>
          </div>
        </div>

        {/* Menu Navigasi */}
        <ul className="hidden lg:flex gap-10 text-[#2d3e50] font-bold text-sm uppercase tracking-widest">
          <li>
            <a href="#home" className="hover:text-[#ff5a5f] transition-colors relative group">
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff5a5f] transition-all group-hover:w-full"></span>
            </a>
          </li>
          <li><a href="#about" className="hover:text-[#ff5a5f] transition-colors">About</a></li>
          <li><a href="#products" className="hover:text-[#ff5a5f] transition-colors">Menu</a></li>
          <li><a href="#testimonials" className="hover:text-[#ff5a5f] transition-colors">Review</a></li>
          <li><a href="#footer" className="hover:text-[#ff5a5f] transition-colors">Contact</a></li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-5">
          <button className="p-2 text-[#2d3e50] hover:bg-white hover:shadow-md rounded-full transition-all">
            <Search size={20} strokeWidth={2.5} />
          </button>

          <button className="relative p-2 text-[#2d3e50] hover:bg-white hover:shadow-md rounded-full transition-all">
            <ShoppingCart size={20} strokeWidth={2.5} />
          </button>

          {/* Auth Buttons Group */}
          <div className="flex items-center gap-3 border-l pl-5 border-slate-200">
            {/* Register Button - Outline Style */}
            <Link
              to="/registrasi"
              className="px-6 py-2.5 rounded-md border-2 border-[#ff5a5f] text-[#ff5a5f] font-bold text-xs uppercase tracking-wider hover:bg-[#ff5a5f] hover:text-white transition-all"
            >
              Register
            </Link>

            {/* Login Button - Solid Style */}
            <Link
              to="/login"
              className="px-7 py-3 rounded-md bg-[#ff5a5f] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#e84a4f] hover:shadow-lg hover:shadow-red-200 transition-all active:scale-95"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}