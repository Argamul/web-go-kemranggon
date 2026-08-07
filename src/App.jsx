import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

// Komponen Tata Letak (Layout)
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import ScrollTop from './components/ui/ScrollTop.jsx';
import AutoscrollTop from './components/ui/AutoscrollTop.jsx';
import PageFade from './components/ui/PageFade.jsx'; // <-- IMPORT BARU

// Komponen Halaman (Pages)
const Homepage = lazy(() => import('./pages/Homepage.jsx'));
const Aboutpage = lazy(() => import('./pages/Aboutpage.jsx'));
const Pesatpage = lazy(() => import('./pages/Pesatpage.jsx'));
const Productpage = lazy(() => import('./pages/Productpage.jsx'));
const Mappage = lazy(() => import('./pages/Mappage.jsx'));

// Komponen Loading (Tampil saat file halaman sedang di-download)
const PageLoader = () => (
  <div className="flex justify-center items-center h-[60vh] animate-pulse">
    <div className="w-12 h-12 border-4 border-[#028736] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF8EC] font-sans flex flex-col">
      <AutoscrollTop /> 
      <Navbar />
      
      <main className="flex-grow pt-16 md:pt-20">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Setiap halaman dibungkus dengan PageFade agar transisinya mulus */}
            <Route path="/" element={<PageFade><Homepage /></PageFade>} />
            <Route path="/tentang" element={<PageFade><Aboutpage /></PageFade>} />
            <Route path="/pesat" element={<PageFade><Pesatpage /></PageFade>} />
            <Route path="/produk" element={<PageFade><Productpage /></PageFade>} />
            <Route path="/peta" element={<PageFade><Mappage /></PageFade>} />
            
            {/* Rute Cadangan (404) juga ikut diberi efek */}
            <Route 
              path="*" 
              element={
                <PageFade>
                  <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
                    <h1 className="text-6xl font-bold text-[#028736] mb-4">404</h1>
                    <p className="text-slate-600 text-lg">Halaman yang Anda cari tidak ditemukan.</p>
                  </div>
                </PageFade>
              } 
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <ScrollTop />
    </div>
  );
}