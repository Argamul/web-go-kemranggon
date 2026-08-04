import React from 'react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  // Jangan tampilkan navigasi jika hanya ada 1 halaman
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-[#028736] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Sebelumnya
      </button>
      
      <div className="flex items-center gap-1">
        {[...Array(totalPages)].map((_, i) => {
          const page = i + 1;
          const isActive = currentPage === page;
          
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                isActive 
                  ? 'bg-[#028736] text-white border border-[#028736]' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-[#028736]'
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-[#028736] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Selanjutnya
      </button>
    </div>
  );
}