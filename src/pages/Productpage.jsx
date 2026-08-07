import React from 'react';

// Import leaflet dari folder assets
import leafletAreng1 from '../assets/leaflet-areng-1.png';
import leafletAreng2 from '../assets/leaflet-areng-2.png';
import BackButton from '../components/ui/BackButton.jsx';

export default function Productpage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      
      {/* Tombol Kembali dengan penyesuaian warna untuk background terang */}
      <BackButton color="text-[#028736]" hoverColor="hover:text-green-800" />

      {/* Header Halaman */}
      <div className="text-center mb-12 mt-4">
        <h1 className="text-3xl md:text-4xl font-bold text-[#028736] mb-4">
          Produk Inovasi KKN
        </h1>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          Informasi mengenai produk-produk inovatif yang kami kembangkan dan sosialisasikan melalui program kerja di Dukuh Kemranggon.
        </p>
      </div>

      <div className="space-y-12">
        
        {/* 1. BAGIAN ARANG BRIKET (Dengan Leaflet) */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-4">
            <h2 className="text-2xl font-bold text-slate-800 border-l-4 border-[#028736] pl-4">
              Arang Briket Sekam Padi
            </h2>
            
            {/* Tombol Dummy PDF - Arang Briket */}
            <div className="flex flex-col items-start md:items-end">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#028736] text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                👁️ Preview / Download (PDF)
              </a>
              <span className="text-xs text-slate-400 mt-1">*Link dokumen masih dummy</span>
            </div>
          </div>

          <p className="text-slate-600 mb-8 leading-relaxed">
            Pemanfaatan sekam padi menjadi arang briket sebagai bahan bakar alternatif yang ramah lingkungan dan bernilai ekonomis. Berikut adalah panduan pembuatannya:
          </p>
          
          {/* Grid untuk menjejerkan 2 leaflet */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <img 
              src={leafletAreng1} 
              alt="Panduan Arang Briket Bagian 1" 
              loading="lazy"
              className="w-full h-auto rounded-lg shadow-sm border border-slate-200 hover:scale-[1.02] transition-transform duration-300"
            />
            <img 
              src={leafletAreng2} 
              alt="Panduan Arang Briket Bagian 2" 
              loading="lazy"
              className="w-full h-auto rounded-lg shadow-sm border border-slate-200 hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>

        {/* Grid untuk membagi 2 kolom (Kohe dan Lilin) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* 2. BAGIAN PUPUK KOHE */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 flex flex-col">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-l-4 border-[#028736] pl-4">
              Pupuk Kohe (Kotoran Hewan)
            </h2>
            <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
              Pengolahan limbah kotoran hewan menjadi pupuk organik yang kaya nutrisi. Program ini bertujuan membantu petani lokal mendapatkan pupuk berkualitas dengan efisien sekaligus menjaga kelestarian lingkungan.
            </p>
            
            {/* Tombol Dummy PDF - Kohe */}
            <div className="mb-6">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#028736] text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                👁️ Preview / Download Modul (PDF)
              </a>
              <p className="text-xs text-slate-400 mt-1">*Link dokumen masih dummy</p>
            </div>

            {/* Tempat foto Kohe (nanti fotonya bisa ditaruh di folder public) */}
            <div className="w-full h-48 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300 mt-auto">
              <span className="text-slate-400 text-sm text-center px-4">
                (Nanti Anda bisa panggil foto Kohe di sini <br/> misal: src="/images/kohe.jpg")
              </span>
            </div>
          </div>

          {/* 3. BAGIAN LILIN AROMATERAPI */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 flex flex-col">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-l-4 border-[#028736] pl-4">
              Lilin Aromaterapi Minyak Jelantah
            </h2>
            <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
              Inovasi daur ulang limbah minyak jelantah rumah tangga yang berpotensi mencemari lingkungan, disulap menjadi lilin aromaterapi yang wangi, estetik, dan memiliki nilai guna relaksasi.
            </p>
            
            {/* Tombol Dummy PDF - Lilin */}
            <div className="mb-6">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#028736] text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                👁️ Preview / Download Panduan (PDF)
              </a>
              <p className="text-xs text-slate-400 mt-1">*Link dokumen masih dummy</p>
            </div>

            {/* Tempat foto Lilin */}
            <div className="w-full h-48 bg-slate-50 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300 mt-auto">
              <span className="text-slate-400 text-sm text-center px-4">
                (Nanti Anda bisa panggil foto Lilin di sini <br/> misal: src="/images/lilin.jpg")
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}