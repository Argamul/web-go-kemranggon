import React from 'react';

export default function StatCard({ title, value, icon, className = '' }) {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-all hover:shadow-md ${className}`}>
      {icon && (
        <div className="w-12 h-12 flex items-center justify-center bg-[#FFF8EC] text-[#028736] rounded-full text-2xl">
          {icon}
        </div>
      )}
      <div>
        <h4 className="text-3xl font-bold text-slate-800">{value}</h4>
        <p className="text-sm font-medium text-slate-500 mt-1">{title}</p>
      </div>
    </div>
  );
}