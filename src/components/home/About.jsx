import React from 'react';

export default function About() {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-10">
      <div className="w-full md:w-1/2 space-y-6">
        <h3 className="text-2xl font-bold text-slate-800">
          Membangun Desa, Menghidupkan Harapan
        </h3>
        <p className="text-slate-600 leading-relaxed text-lg">
          Dukuh Kemranggon adalah sebuah lingkungan yang terus berkembang dengan menjunjung tinggi nilai gotong royong dan kearifan lokal. Kami berkomitmen untuk menciptakan lingkungan yang mandiri secara ekonomi dan sejahtera secara sosial.
        </p>
        <p className="text-slate-600 leading-relaxed text-lg">
          Dengan berbagai potensi alam dan kreativitas warganya, Kemranggon bertransformasi menjadi desa percontohan melalui program-program inovatif dan pemberdayaan masyarakat yang berkelanjutan.
        </p>
      </div>
      <div className="w-full md:w-1/2">
        <img 
          // Ganti dengan foto warga/kegiatan asli Dukuh Kemranggon
          src="/images/dawis-rt-5.jpg"
          alt="Kegiatan Warga Kemranggon" 
          className="rounded-2xl shadow-md object-cover h-[300px] w-full"
        />
      </div>
    </div>
  );
}