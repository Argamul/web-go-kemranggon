import React from 'react';
import { Loader2 } from 'lucide-react';

const Loading = ({ fullScreen = false, text = "Memuat..." }) => {
  // Jika fullScreen true, komponen akan menutupi seluruh layar (cocok untuk transisi halaman)
  // Jika false, komponen hanya akan mengambil ruang secukupnya di dalam kontainer
  const containerStyle = fullScreen 
    ? "fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8EC]" 
    : "flex flex-col items-center justify-center w-full min-h-[40vh] p-4";

  return (
    <div className={containerStyle}>
      {/* Ikon Spinner berputar (animate-spin) dengan warna Hijau PESAT */}
      <Loader2 className="w-12 h-12 text-[#028736] animate-spin mb-4" />
      
      {/* Teks dengan efek berkedip halus (animate-pulse) */}
      <p className="text-lg font-medium text-slate-700 animate-pulse">
        {text}
      </p>
    </div>
  );
};

export default Loading;