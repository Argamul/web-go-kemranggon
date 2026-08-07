import React from 'react';
import { Recycle, Target, Lightbulb, Users, Globe } from 'lucide-react';
import logoPesat from '../assets/IDBU.png'; 
import BackButton from '../components/ui/BackButton.jsx';

export default function Pesatpage() {
  // Data Mockup untuk FAQ
  const faqs = [
    { q: "Apa itu program PESAT?", a: "PESAT (Peduli Sampah Terpilah) adalah program pemberdayaan masyarakat yang diinisiasi untuk mengelola sampah rumah tangga dari sumbernya melalui pemilahan dan daur ulang." },
    { q: "Bagaimana cara kerja bank sampah PESAT?", a: "Warga memilah sampah (organik, anorganik, residu) di rumah, kemudian menyetorkan sampah anorganik ke posko PESAT untuk ditimbang dan dicatat sebagai tabungan warga." },
    { q: "Apa dampak dari program ini?", a: "Program ini mengurangi volume limbah yang dibuang sembarangan, menciptakan lingkungan yang bersih, serta memberikan nilai ekonomi tambahan bagi warga dari sampah yang didaur ulang." }
  ];

  return (
    <div className="bg-[#FFF8EC] min-h-screen font-sans">
      
      {/* Hero Section PESAT */}
      <div className="bg-[#028736] text-[#FFF8EC] pt-12 pb-20 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Tombol Kembali */}
          <BackButton />
          
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#084198] rounded-full text-sm font-bold mb-6 border-2 border-[#FFF8EC]">
                <Recycle className="w-4 h-4 text-[#F6C67A]" />
                <span>KKN-T IDBU 54 UNDIP</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-black mb-2 tracking-wide text-white">PESAT</h1>
              <h2 className="text-2xl md:text-4xl font-bold mb-6 text-[#F6C67A]">Peduli Sampah Terpilah</h2>
              <div className="bg-[#084198] px-6 py-4 rounded-xl border border-[#4C8BFF] inline-block mb-6">
                <p className="text-xl font-semibold text-center italic">
                  "Pilah Sampah Hari Ini, <br className="hidden md:block" />
                  Selamatkan Bumi Esok Hari"
                </p>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
              {/* Gambar dengan lazy load */}
              <img 
                src={logoPesat} 
                alt="Logo PESAT" 
                loading="lazy" 
                className="w-full max-w-md rounded-2xl shadow-2xl border-4 border-[#FFF8EC] rotate-2" 
              />
              
              {/* TOMBOL DUMMY PDF PESAT (Preview / Download) */}
              <div className="mt-8 text-center">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#F6C67A] text-[#041D44] px-6 py-3 rounded-xl font-bold hover:bg-yellow-500 transition-colors shadow-lg"
                >
                  👁️ Preview / Download Panduan PESAT (PDF)
                </a>
                <p className="text-sm text-green-200 mt-2">*Link dokumen masih dummy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Konten Utama */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        
        {/* Tujuan & Permasalahan */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#041D44] mb-4">Permasalahan</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Kurangnya kesadaran membuang sampah pada tempatnya dan ketiadaan fasilitas pemilahan menyebabkan penumpukan limbah rumah tangga. Hal ini mencemari lingkungan, saluran irigasi, dan berpotensi menimbulkan penyakit.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-[#D9E7FF] text-[#084198] rounded-2xl flex items-center justify-center mb-6">
              <Lightbulb className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-[#041D44] mb-4">Solusi (Tujuan)</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              PESAT hadir untuk mengedukasi warga tentang pentingnya memilah sampah sejak dari rumah, menginisiasi bank sampah, dan mengubah limbah menjadi sumber daya yang bernilai ekonomi (sirkular ekonomi).
            </p>
          </div>
        </div>

        {/* Dampak Bagi Masyarakat */}
        <div className="bg-[#084198] rounded-3xl p-10 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-[#F6C67A] mb-6">Dampak Positif PESAT</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12">
              <div>
                <Globe className="w-12 h-12 text-[#82B2FF] mx-auto mb-4" />
                <h4 className="font-bold text-xl mb-2">Lingkungan Bersih</h4>
                <p className="text-[#B9D3FF]">Mengurangi titik pembuangan sampah liar di area desa.</p>
              </div>
              <div>
                <Users className="w-12 h-12 text-[#82B2FF] mx-auto mb-4" />
                <h4 className="font-bold text-xl mb-2">Pemberdayaan</h4>
                <p className="text-[#B9D3FF]">Warga terlatih untuk memilah sampah organik dan anorganik.</p>
              </div>
              <div>
                <Recycle className="w-12 h-12 text-[#82B2FF] mx-auto mb-4" />
                <h4 className="font-bold text-xl mb-2">Ekonomi Sirkular</h4>
                <p className="text-[#B9D3FF]">Sampah yang terpilah ditabung untuk menghasilkan nilai ekonomi.</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <h3 className="text-3xl font-bold text-center text-[#041D44] mb-12">Tanya Jawab (FAQ)</h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h4 className="text-lg font-bold text-[#028736] flex items-start gap-3">
                  <span className="text-[#F6C67A] font-black">Q:</span>
                  {faq.q}
                </h4>
                <p className="mt-3 text-slate-600 pl-8 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}