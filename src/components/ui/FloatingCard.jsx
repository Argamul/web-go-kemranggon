import React from 'react';

export default function FloatingCard({ children, className = '', onClick }) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white 
        rounded-2xl 
        shadow-sm 
        border border-slate-100 
        overflow-hidden
        transition-all 
        duration-300 
        ease-in-out
        hover:-translate-y-2 
        hover:shadow-xl 
        hover:border-green-100
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}