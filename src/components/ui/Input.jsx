import React from 'react';

export default function Input({ label, id, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-[#028736] focus:ring-1 focus:ring-[#028736] transition-all disabled:bg-slate-50 disabled:text-slate-500 ${className}`}
        {...props}
      />
    </div>
  );
}