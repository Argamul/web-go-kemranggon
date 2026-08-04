import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Fungsi untuk mendeteksi posisi scroll
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Fungsi untuk scroll ke atas dengan efek smooth
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    // Membersihkan event listener saat komponen di-unmount
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="p-3 bg-[#028736] text-white rounded-full shadow-lg hover:bg-[#016C2B] hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#84DFA7]"
          aria-label="Kembali ke atas"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}