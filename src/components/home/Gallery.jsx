import React from 'react';

// 1. Import gambar secara langsung dari folder assets
import dawisImg from '../../assets/dawis-rt-5.jpg';
import kerjaBaktiImg from '../../assets/kerja-bakti.jpg';
import posyanduImg from '../../assets/posyandu.jpg';
import sekolahImg from '../../assets/sekolah.jpg';

export default function Gallery() {
  // 2. Masukkan variabel hasil import ke dalam array
  const images = [
    dawisImg,
    kerjaBaktiImg,
    posyanduImg,
    sekolahImg
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.map((src, index) => (
        <div key={index} className="relative group overflow-hidden rounded-2xl h-48 md:h-64 cursor-pointer">
          <img 
            src={src} 
            alt={`Galeri ${index + 1}`} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
        </div>
      ))}
    </div>
  );
}