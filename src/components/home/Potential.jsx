import React from 'react';
import { Flame, Leaf, Sprout } from 'lucide-react'; // Menggunakan ikon Lucide

export default function Potential() {
  const potentials = [
    {
      title: "Arang Briket Kualitas Ekspor",
      desc: "Pemanfaatan limbah batok kelapa menjadi arang briket bernilai ekonomis tinggi, tahan lama, dan ramah lingkungan.",
      icon: <Flame className="w-8 h-8 text-orange-500" />,
      color: "bg-orange-50"
    },
    {
      title: "Pupuk Organik KoHe",
      desc: "Pengolahan Kotoran Hewan (KoHe) menjadi pupuk organik berkualitas untuk mendukung pertanian yang subur dan bebas bahan kimia.",
      icon: <Leaf className="w-8 h-8 text-green-500" />,
      color: "bg-green-50"
    },
    {
      title: "Pertanian & Perkebunan",
      desc: "Lahan agraris yang subur dimanfaatkan warga untuk membudidayakan berbagai komoditas sayur dan buah lokal.",
      icon: <Sprout className="w-8 h-8 text-emerald-500" />,
      color: "bg-emerald-50"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {potentials.map((item, index) => (
        <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
          <div className={`w-16 h-16 rounded-xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
            {item.icon}
          </div>
          <h4 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h4>
          <p className="text-slate-600 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}