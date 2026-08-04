import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Komponen Tata Letak (Layout)
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import ScrollTop from './components/ui/ScrollTop.jsx';

// Komponen Halaman (Pages)
import Homepage from './pages/Homepage.jsx';
import Aboutpage from './pages/Aboutpage.jsx';
import Pesatpage from './pages/Pesatpage.jsx';
import Productpage from './pages/Productpage.jsx';
import Mappage from './pages/Mappage.jsx';

export default function App() {
  return (
    // min-h-screen dan flex-col memastikan Footer selalu berada di bagian bawah
    <div className="min-h-screen bg-[#FFF8EC] font-sans flex flex-col">
      <Navbar />
      
      {/* pt-16 agar konten tidak tertutup navbar yang posisinya fixed */}
      <main className="flex-grow pt-16 md:pt-20">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/tentang" element={<Aboutpage />} />
          <Route path="/pesat" element={<Pesatpage />} />
          <Route path="/produk" element={<Productpage />} />
          <Route path="/peta" element={<Mappage />} />
          
          {/* Rute Cadangan: Menampilkan pesan 404 jika ada yang salah ketik URL */}
          <Route 
            path="*" 
            element={
              <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
                <h1 className="text-6xl font-bold text-[#028736] mb-4">404</h1>
                <p className="text-slate-600 text-lg">Halaman yang Anda cari tidak ditemukan.</p>
              </div>
            } 
          />
        </Routes>
      </main>

      {/* Pastikan file Footer.jsx dan ScrollTop.jsx tidak kosong agar tidak error */}
      <Footer />
      <ScrollTop />
    </div>
  );
}