import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowLeft, Map as MapIcon, Filter } from 'lucide-react';
import L from 'leaflet';

// Setup icon default Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

export default function Mappage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('Semua');

  // Daftar kategori filter
  const categories = ['Semua', 'UMKM', 'Potensi', 'Fasilitas Umum', 'Pendidikan', 'Tempat Ibadah'];

  // Data tiruan (Mock Data) untuk titik lokasi di peta
  // Silakan ganti koordinat (lat, lng) dengan koordinat asli di Dukuh Kemranggon
  const locations = [
    { id: 1, title: 'Pusat Arang Briket', category: 'Potensi', lat: -7.123500, lng: 109.123000, desc: 'Pusat produksi arang briket sekam padi.' },
    { id: 2, title: 'Pembuatan Pupuk KoHe', category: 'Potensi', lat: -7.124000, lng: 109.124500, desc: 'Area pengolahan limbah peternakan.' },
    { id: 3, title: 'Warung Bu Siti', category: 'UMKM', lat: -7.122000, lng: 109.123500, desc: 'Menjual aneka sembako dan jajanan.' },
    { id: 4, title: 'Balai Warga Kemranggon', category: 'Fasilitas Umum', lat: -7.123456, lng: 109.123456, desc: 'Pusat perkumpulan dan administrasi.' },
    { id: 5, title: 'SD Negeri Kemranggon', category: 'Pendidikan', lat: -7.125000, lng: 109.122000, desc: 'Sekolah Dasar negeri.' },
    { id: 6, title: 'Masjid Nurul Huda', category: 'Tempat Ibadah', lat: -7.123800, lng: 109.125000, desc: 'Masjid utama warga.' },
  ];

  // Logika Filter
  const filteredLocations = activeFilter === 'Semua' 
    ? locations 
    : locations.filter(loc => loc.category === activeFilter);

  // Pusat Peta default
  const centerPosition = [-7.123456, 109.123456];

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col">
      
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-green-600 transition-colors mb-4 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
                <MapIcon className="w-8 h-8 text-green-600" />
                Peta Interaktif Desa
              </h1>
              <p className="text-slate-500 mt-1">Jelajahi potensi dan fasilitas Dukuh Kemranggon</p>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <Filter className="w-5 h-5 text-slate-400 shrink-0 mr-2" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                    activeFilter === cat
                      ? 'bg-green-600 text-white border-green-600 shadow-md'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-green-50 hover:border-green-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Peta Container */}
      <div className="flex-grow relative z-0">
        <MapContainer 
          center={centerPosition} 
          zoom={15} 
          className="w-full h-full min-h-[70vh]"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Render Markers berdasarkan data yang difilter */}
          {filteredLocations.map((loc) => (
            <Marker key={loc.id} position={[loc.lat, loc.lng]}>
              <Popup>
                <div className="p-1">
                  <span className="text-xs font-bold text-green-600 uppercase tracking-wider block mb-1">
                    {loc.category}
                  </span>
                  <strong className="text-sm text-slate-800 block mb-1">{loc.title}</strong>
                  <p className="text-xs text-slate-600 m-0">{loc.desc}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

    </div>
  );
}