import React from 'react';
import BackButton from '../components/ui/BackButton.jsx';

export default function Aboutpage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      
      {/* Tombol Kembali dengan penyesuaian warna untuk background terang */}
      <BackButton color="text-[#028736]" hoverColor="hover:text-green-800" />
      
      <div className="text-center mt-4">
        <h1 className="text-3xl md:text-4xl font-bold text-[#028736] mb-6">
          Tentang Dukuh Kemranggon
        </h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Halaman ini akan memuat informasi mengenai sejarah, visi, misi, serta profil program PESAT di Dukuh Kemranggon.
        </p>
      </div>
      
    </div>
  );
}