import React from 'react';

// Import komponen-komponen Home sesuai struktur folder Anda
import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Potential from '../components/home/Potential';
import PesatPreview from '../components/home/PesatPreview';
import MapPreview from '../components/home/MapPreview';
import Gallery from '../components/home/Gallery';

// Import komponen SectionTitle untuk konsistensi antar seksi (opsional)
import Sectiontitle from '../components/ui/SectionTitle';

export default function Homepage({ onNavigate }) {
  return (
    <div className="bg-slate-50">
      {/* 1. Hero Section */}
      <Hero />

      {/* Kontainer utama untuk mengatur jarak antar seksi */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 py-16">
        
        {/* 2. Tentang Dukuh Kemranggon */}
        <section id="about">
          <Sectiontitle title="Tentang Kemranggon" subtitle="Mengenal lebih dekat lingkungan dan masyarakat kami." />
          <About />
        </section>

        {/* 3. Potensi Dukuh */}
        <section id="potensi">
          <Sectiontitle title="Potensi Dukuh" subtitle="Kekayaan alam dan kreativitas yang menggerakkan ekonomi lokal." />
          <Potential />
        </section>

        {/* 4. Preview Inovasi PESAT */}
        <section id="pesat">
          <PesatPreview onNavigate={onNavigate} />
        </section>

        {/* 5. Preview Peta Singkat (Mini Card Map) */}
        <section id="peta">
          <Sectiontitle title="Peta Interaktif" subtitle="Jelajahi lokasi UMKM, Fasilitas, dan Potensi di Dukuh Kemranggon." />
          <MapPreview onNavigate={onNavigate} />
        </section>

        {/* 6. Galeri */}
        <section id="galeri">
          <Sectiontitle title="Galeri Kegiatan" subtitle="Potret keseharian dan acara di dukuh kami." />
          <Gallery />
        </section>

      </div>
    </div>
  );
}