import React, { useState, useEffect } from 'react';

// 1. Import gambar secara langsung
import sekolahImg from '../../assets/sekolah.jpg';
import kerjaBaktiImg from '../../assets/kerja-bakti.jpg';
import dawisImg from '../../assets/dawis-rt-5.jpg';
import posyanduImg from '../../assets/posyandu.jpg';

export default function Hero() {
  // 2. Masukkan ke dalam array slideshow
  const heroImages = [sekolahImg, kerjaBaktiImg, dawisImg, kerjaBaktiImg, posyanduImg]; // Anda bisa menambahkan lebih banyak gambar sesuai kebutuhan

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <div className="relative bg-slate-900 h-[80vh] flex items-center justify-center overflow-hidden">
      
      {/* Background Image Slideshow */}
      {heroImages.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={src}
            alt={`Pemandangan Desa ${index + 1}`}
            className="w-full h-full object-cover opacity-40"
          />
        </div>
      ))}
      
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent pointer-events-none"></div>

      {/* Konten Hero */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <span className="inline-block px-4 py-1.5 bg-green-500/20 text-green-300 font-semibold rounded-full mb-6 backdrop-blur-sm border border-green-500/30">
          Selamat Datang di
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Dukuh <span className="text-green-400">Kemranggon</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
          Mewujudkan masyarakat yang inovatif, mandiri, dan terbarukan.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#about" className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors">
            Kenali Kami
          </a>
          <a href="#potensi" className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-medium rounded-lg transition-colors backdrop-blur-sm">
            Lihat Produk
          </a>
        </div>
      </div>
    </div>
  );
}