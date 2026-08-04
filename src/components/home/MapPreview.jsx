import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowRight, MapPin } from 'lucide-react';

// Memperbaiki issue icon default pada leaflet di React
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

export default function MapPreview({ onNavigate }) {
  // Ganti dengan koordinat asli Dukuh Kemranggon
  // Format: [latitude, longitude]
  const kemranggonPosition = [-7.123456, 109.123456]; 

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 items-center">
      
      {/* Teks Deskripsi (Sebelah Kiri) */}
      <div className="w-full md:w-1/3 space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium">
          <MapPin className="w-4 h-4" />
          <span>Lokasi Geografis</span>
        </div>
        <h3 className="text-2xl font-bold text-slate-800">
          Temukan Potensi Kami di Peta
        </h3>
        <p className="text-slate-600 leading-relaxed">
          Gunakan fitur Peta Interaktif untuk melihat sebaran UMKM, letak geografis fasilitas umum, institusi pendidikan, hingga potensi-potensi tersembunyi yang ada di sekitar Dukuh Kemranggon.
        </p>
        <button 
          onClick={() => onNavigate('map')}
          className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors group"
        >
          Buka Peta Lengkap
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Mini Card Peta (Sebelah Kanan) */}
      <div className="w-full md:w-2/3 h-[350px] md:h-[400px] rounded-2xl overflow-hidden shadow-inner border border-slate-200 relative z-0">
        <MapContainer 
          center={kemranggonPosition} 
          zoom={15} 
          scrollWheelZoom={false} // Dimatikan agar tidak mengganggu scroll halaman saat di-hover
          className="h-full w-full"
        >
          {/* Layer Peta (Menggunakan OpenStreetMap gratis) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Penanda (Marker) Lokasi */}
          <Marker position={kemranggonPosition}>
            <Popup>
              <b>Dukuh Kemranggon</b> <br /> Pusat Pemerintahan / Balai Warga.
            </Popup>
          </Marker>
        </MapContainer>
        
        {/* Overlay interaktif (opsional, jika ingin ketika diklik map langsung menuju halaman Peta) */}
        {/* <div 
          onClick={() => onNavigate('map')}
          className="absolute inset-0 bg-transparent cursor-pointer z-[400]"
          title="Klik untuk melihat peta penuh"
        ></div> */}
      </div>

    </div>
  );
}