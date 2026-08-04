// Data koordinat dan titik lokasi penting untuk integrasi dengan Leaflet
export const mapData = {
  pusatDesa: {
    lat: -7.0, // Ganti dengan latitude asli Kemranggon
    lng: 110.0, // Ganti dengan longitude asli Kemranggon
    zoomDefault: 15
  },
  lokasiPenting: [
    {
      id: 1,
      nama: "Pusat Produksi Briket",
      kategori: "UMKM",
      lat: -7.001,
      lng: 110.002,
      deskripsi: "Tempat pembuatan briket dari limbah."
    },
    {
      id: 2,
      nama: "Bank Sampah PESAT",
      kategori: "Fasilitas",
      lat: -7.005,
      lng: 110.005,
      deskripsi: "Pusat pemilahan dan daur ulang sampah desa."
    }
  ]
};