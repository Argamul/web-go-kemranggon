import React from 'react';
import { useLocation } from 'react-router-dom';

export default function PageFade({ children }) {
  const location = useLocation();

  return (
    <div key={location.pathname} className="custom-fade-in">
      <style>
        {`
          @keyframes fadeInSlide {
            0% { 
              opacity: 0; 
              transform: translateY(15px); 
            }
            100% { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          .custom-fade-in {
            animation: fadeInSlide 0.5s ease-out forwards;
          }
        `}
      </style>
      
      {children}
    </div>
  );
}