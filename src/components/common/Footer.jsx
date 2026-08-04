import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import logokkn from '../../assets/Logo-KKN.png'; // Pastikan path ini sesuai dengan lokasi gambar Anda

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Info Desa */}
          <div>
            {/* Logo KKN ditambahkan di sini, tepat di atas judul */}
            <img 
              src={logokkn} 
              alt="Logo KKN-T IDBU 54 UNDIP" 
              className="w-16 h-16 object-contain mb-4" 
            />
            <h3 className="text-2xl font-bold text-white mb-6">
              Dukuh <span className="text-green-500">Kemranggon</span>
            </h3>
            <p className="text-slate-400 leading-relaxed">
              Mewujudkan lingkungan yang mandiri, inovatif, dan berbudaya melalui kolaborasi aktif masyarakat.
            </p>
          </div>

          {/* Tautan Cepat (Diperbarui menggunakan React Router) */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li><Link to="/tentang" className="hover:text-green-400 transition-colors">Tentang Kami</Link></li>
              <li><Link to="/pesat" className="hover:text-green-400 transition-colors">Program PESAT</Link></li>
              <li><Link to="/produk" className="hover:text-green-400 transition-colors">Produk Desa</Link></li>
              <li><Link to="/peta" className="hover:text-green-400 transition-colors">Peta Interaktif</Link></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span>Kemranggon, Tanjung Kulon, Kajen, Pekalongan Regency, Central Java 51161
                    -7.0428041, 109.5951894
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-500 shrink-0" />
                <span>+62 xxxxxxxx</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dukuh Kemranggon x KKN-T IDBU 54 UNDIP TIM II . Seluruh Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}