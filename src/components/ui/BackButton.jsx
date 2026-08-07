import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react'; 

// Tambahkan prop color dan hoverColor dengan nilai default untuk halaman PESAT
export default function BackButton({ 
  to = "/", 
  color = "text-[#FFF8EC]", 
  hoverColor = "hover:text-[#F6C67A]" 
}) {
  return (
    <Link 
      to={to}
      className={`inline-flex items-center gap-2 ${color} ${hoverColor} transition-colors mb-8 font-medium`}
    >
      <ArrowLeft className="w-5 h-5" />
      Kembali
    </Link>
  );
}