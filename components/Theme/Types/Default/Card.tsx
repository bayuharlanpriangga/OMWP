'use client';

import React from 'react';

export function DefaultCardEmblem() {
  // Architectural Orias Faceted Compass Prism
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <polygon
        points="16,3 28,16 16,29 4,16"
        stroke="#4F7A99"
        strokeWidth="1.6"
        fill="#EEF4F8"
      />
      <polygon points="16,3 28,16 16,16" fill="#A9C6DC" />
      <polygon points="16,16 28,16 16,29" fill="#4F7A99" fillOpacity="0.28" />
      <polygon points="16,10 22,16 16,22 10,16" fill="#D4A72C" />
      <circle cx="16" cy="16" r="2" fill="#0D0D0D" />
    </svg>
  );
}
