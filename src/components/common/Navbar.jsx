import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logokkn from '../../assets/Logo-KKN.png'; // Pastikan path dan huruf besar/kecilnya sesuai

export default function Navbar() {
  // State untuk membuka/menutup menu di HP
  const [isOpen, setIsOpen] = useState(false);
  
  // Mengambil URL saat ini untuk fitur penanda menu aktif
  const location = useLocation();

  // Array data menu untuk mempermudah penambahan menu baru ke depannya
  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang', path: '/tentang' },
    { name: 'Program PESAT', path: '/pesat' },
    { name: 'Produk', path: '/produk' },
    { name: 'Peta', path: '/peta' },
  ];

  // Fungsi pengecekan apakah menu sedang aktif
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/90 backdrop-blur-md fixed w-full z-50 top-0 border-b border-slate-200 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Bagian Logo (Diperbarui) */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logokkn} 
              alt="Logo KKN Dukuh Kemranggon" 
              className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-105 transition-transform duration-200"
            />
            <span className="font-bold text-xl md:text-2xl text-slate-800 tracking-tight">
              Dukuh Kemranggon
            </span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2.5 rounded-lg text-sm lg:text-base font-semibold transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-[#028736] bg-[#028736]/10' // Style saat aktif
                    : 'text-slate-600 hover:text-[#028736] hover:bg-slate-50' // Style saat tidak aktif
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Tombol Hamburger Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-[#028736] focus:outline-none p-2 rounded-lg bg-slate-50 active:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={26} strokeWidth={2.5} /> : <Menu size={26} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 shadow-xl absolute w-full">
          <div className="flex flex-col px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)} // Otomatis menutup menu setelah diklik
                className={`px-5 py-3.5 rounded-xl text-base font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'text-[#028736] bg-[#028736]/10'
                    : 'text-slate-600 hover:text-[#028736] hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}