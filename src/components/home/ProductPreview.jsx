import React from 'react';
import { Flame, Leaf, Download, FileText, PlayCircle, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function Productpage({ onNavigate }) {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Header Halaman */}
      <div className="bg-[#028736] pt-12 pb-24 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <button 
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-[#FFF8EC] hover:text-[#F6C67A] transition-colors mb-8 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali ke Beranda
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Produk Unggulan Desa
          </h1>
          <p className="text-[#EEF4FF] text-lg max-w-2xl">
            Hasil karya dan inovasi warga Dukuh Kemranggon dalam memanfaatkan potensi alam untuk mendukung ekonomi sirkular dan kelestarian lingkungan.
          </p>
        </div>
        
        {/* Dekorasi Background */}
        <div className="absolute -bottom-24 -right-24 opacity-10">
          <Leaf className="w-96 h-96 text-white" />
        </div>
      </div>

      {/* Konten Produk */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 space-y-12">

        {/* 1. Produk Arang Briket */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col md:flex-row">
          {/* Sisi Gambar/Poster (Mockup Stiker) */}
          <div className="w-full md:w-5/12 bg-[#1F2937] p-8 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 z-0"></div>
            
            {/* Simulasi Tampilan Stiker */}
            <div className="relative z-10 bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center border-4 border-[#F6C67A]">
              <Flame className="w-16 h-16 text-orange-500 mx-auto mb-4" />
              <h3 className="text-3xl font-black text-slate-800 tracking-tight leading-none mb-2">
                ARANG<br/>BRIKET
              </h3>
              <p className="text-lg font-bold text-[#028736] mb-1">KEMRANGGON</p>
              <p className="text-sm italic text-slate-600 mb-6">"Briket Alami, Energi Masa Kini"</p>
              
              <div className="bg-[#FFF8EC] py-2 px-4 rounded-lg mb-6 border border-orange-100">
                <p className="font-bold text-orange-600">100% Sekam Padi</p>
                <p className="text-sm font-medium text-slate-600">Isi: 6 pcs / kemasan</p>
              </div>
            </div>
          </div>

          {/* Sisi Deskripsi */}
          <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-bold mb-6">
              <Flame className="w-4 h-4" />
              <span>Inovasi Energi Terbarukan</span>
            </div>
            
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Arang Briket Kemranggon</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Arang briket inovatif yang diproduksi langsung dari Dukuh Kemranggon, Desa Tanjung Kulon, Pekalongan. Memanfaatkan limbah pertanian secara optimal untuk menghasilkan sumber energi yang efisien.
            </p>

            <h4 className="font-bold text-slate-800 mb-4 text-lg">Keunggulan Produk:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#028736]" />
                <span className="text-slate-700 font-medium">Panas Stabil</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#028736]" />
                <span className="text-slate-700 font-medium">Tahan Lama</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#028736]" />
                <span className="text-slate-700 font-medium">Ramah Lingkungan</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#028736]" />
                <span className="text-slate-700 font-medium">100% Sekam Padi</span>
              </div>
            </div>

            {/* CTA Pesan */}
            <button className="w-full sm:w-auto px-8 py-4 bg-[#028736] hover:bg-[#016C2B] text-white font-bold rounded-xl transition-all shadow-md">
              Pesan Sekarang
            </button>
          </div>
        </div>

        {/* 2. Produk Pupuk KoHe (Dalam Tahap Pengembangan/Edukasi) */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col md:flex-row-reverse">
          {/* Sisi Gambar (Placeholder Ilustrasi Edukasi) */}
          <div className="w-full md:w-5/12 bg-[#F1FCF5] p-8 flex flex-col items-center justify-center border-l border-slate-100">
            <Leaf className="w-32 h-32 text-[#43C874] mb-6 opacity-80" />
            <h3 className="text-2xl font-bold text-[#028736] text-center mb-4">
              Pusat Edukasi KoHe
            </h3>
            <p className="text-center text-slate-600 mb-8 max-w-xs">
              Pelajari tata cara pengolahan kotoran hewan menjadi pupuk organik yang bermanfaat untuk pertanian lokal.
            </p>
          </div>

          {/* Sisi Deskripsi & Dokumen */}
          <div className="w-full md:w-7/12 p-8 md:p-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#DDF7E7] text-[#028736] rounded-full text-sm font-bold mb-6">
              <Leaf className="w-4 h-4" />
              <span>Pertanian Organik</span>
            </div>
            
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Pupuk Organik KoHe</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Inovasi pemanfaatan limbah peternakan (Kotoran Hewan) menjadi pupuk organik berkualitas. Inisiatif ini tidak hanya mengurangi pencemaran lingkungan, tetapi juga menyediakan alternatif pupuk murah dan alami bagi para petani di Dukuh Kemranggon.
            </p>

            <h4 className="font-bold text-slate-800 mb-4 text-lg">Dokumen & Panduan (SOP):</h4>
            
            <div className="space-y-4">
              {/* Tombol Unduh SOP */}
              <a href="#" className="flex items-center p-4 border border-slate-200 rounded-xl hover:border-[#028736] hover:bg-[#F1FCF5] transition-colors group">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red-200 transition-colors">
                  <FileText className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-grow">
                  <h5 className="font-bold text-slate-800">SOP Pembuatan Pupuk KoHe</h5>
                  <p className="text-sm text-slate-500">PDF Document • 2.4 MB</p>
                </div>
                <Download className="w-6 h-6 text-slate-400 group-hover:text-[#028736]" />
              </a>

              {/* Tombol Video Demonstrasi */}
              <a href="#" className="flex items-center p-4 border border-slate-200 rounded-xl hover:border-[#084198] hover:bg-[#EEF4FF] transition-colors group">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-200 transition-colors">
                  <PlayCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-grow">
                  <h5 className="font-bold text-slate-800">Video Edukasi & Demonstrasi</h5>
                  <p className="text-sm text-slate-500">Video Tutorial • 05:30 Menit</p>
                </div>
                <PlayCircle className="w-6 h-6 text-slate-400 group-hover:text-[#084198]" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}