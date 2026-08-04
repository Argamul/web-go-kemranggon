import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate', // Otomatis update jika ada versi baru
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'pesat.png'], // Aset statis
      manifest: {
        name: 'Desa Dukuh Kemranggon',
        short_name: 'Kemranggon',
        description: 'Website PWA Inovasi Desa Dukuh Kemranggon dan Program PESAT',
        theme_color: '#028736', // Warna hijau PESAT
        background_color: '#FFF8EC', // Warna krem
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png', // Pastikan Anda menaruh logo ukuran 192x192 di folder public/
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png', // Pastikan Anda menaruh logo ukuran 512x512 di folder public/
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
});