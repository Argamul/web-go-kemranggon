// Isi dari src/components/ui/Badge.jsx
import React from 'react';

export default function Badge({ children }) {
  return (
    <span className="bg-[#028736] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
      {children}
    </span>
  );
}