import React from 'react';
import { ArrowRight, Recycle, Leaf } from 'lucide-react';
import logoPesat from '../../assets/IDBU.png'; // Pastikan path ini sesuai dengan lokasi gambar Anda
import { Link } from 'react-router-dom';

export default function PesatPreview({ onNavigate }) {
  return (
    // Menggunakan background Green 600 (#028736) dan border Cream (#FFF8EC)
    <div className="bg-[#028736] rounded-3xl p-8 md:p-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden border-4 border-[#FFF8EC]">

      {/* Konten Teks (Sebelah Kiri) */}
      <div className="w-full md:w-3/5 text-[#FFF8EC] z-10">
        
        {/* Badge KKN */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#084198] rounded-full text-sm font-bold mb-6 border-2 border-[#FFF8EC] shadow-sm">
          <Recycle className="w-4 h-4 text-[#F6C67A]" />
          <span>KKN-T IDBU 54 UNDIP</span>
        </div>

        {/* Judul */}
        <h2 className="text-5xl md:text-6xl font-black mb-2 tracking-wide text-white drop-shadow-md">
          PESAT
        </h2>
        <h3 className="text-2xl md:text-3xl font-bold mb-8 text-[#F6C67A] drop-shadow-sm">
          Peduli Sampah Terpilah
        </h3>

        {/* Box Slogan ala Poster (Blue 600 background) */}
        <div className="bg-[#084198] px-6 py-4 rounded-2xl mb-8 border-2 border-[#4C8BFF] inline-block shadow-md">
          <p className="text-[#FFF8EC] text-lg md:text-xl font-semibold text-center">
            "Pilah Sampah Hari Ini <br className="hidden md:block" />
            Selamatkan Bumi Esok Hari"
          </p>
        </div>

        <p className="text-[#EEF4FF] text-lg leading-relaxed mb-8 max-w-xl">
          Program inovatif untuk membangun kesadaran lingkungan melalui edukasi dan aksi pemilahan sampah yang tepat. Bersama kita wujudkan Dukuh Kemranggon yang lebih bersih, sehat, dan lestari.
        </p>

        {/* Tombol CTA (Warna Leaf/Accent) */}
        <Link
          to="/pesat" 
          className="px-8 py-4 bg-[#F6C67A] text-[#041D44] font-bold rounded-xl hover:bg-[#FFF8EC] hover:scale-105 transition-all shadow-md flex items-center gap-2"
        >
          Lihat Detail Program
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Gambar Poster (Sebelah Kanan) */}
      <div className="w-full md:w-2/5 flex justify-center z-10">
        <img 
          src={logoPesat} 
          alt="Poster PESAT - Peduli Sampah Terpilah" 
          className="w-full max-w-sm rounded-2xl shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-300 border-4 border-[#FFF8EC]"
        />
      </div>

      {/* Elemen Dekoratif Background Motif Daun */}
      <div className="absolute -bottom-16 -right-16 opacity-20 pointer-events-none">
        <Leaf className="w-64 h-64 text-[#84DFA7]" />
      </div>
      <div className="absolute -top-16 -left-16 opacity-10 pointer-events-none">
        <Leaf className="w-64 h-64 text-[#BCEFD0]" />
      </div>
      
    </div>
  );
}