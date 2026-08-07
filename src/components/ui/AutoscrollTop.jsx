import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function AutoscrollTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Memaksa window scroll ke kordinat 0,0 (paling atas) setiap kali URL berubah
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // Komponen ini tidak menampilkan visual apa-apa
}