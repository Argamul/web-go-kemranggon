import React from 'react';

export default function Sectiontitle({ title, subtitle }) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{title}</h2>
      {subtitle && (
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">{subtitle}</p>
      )}
      <div className="w-24 h-1 bg-green-500 mx-auto mt-6 rounded-full"></div>
    </div>
  );
}