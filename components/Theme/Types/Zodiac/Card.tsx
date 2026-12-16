'use client';

import React from 'react';

export function ZodiacCardEmblem() {
  // Celestial Astrolabe Ring & Crescent Moon Cradle
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <circle cx="16" cy="16" r="12.5" stroke="#F5C84C" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
      <circle cx="16" cy="16" r="9.2" stroke="#818CF8" strokeWidth="1.2" strokeOpacity="0.85" />
      <path
        d="M18.8 9.2a7 7 0 1 0 3.8 12.1 5.6 5.6 0 1 1-3.8-12.1Z"
        fill="#FDE047"
      />
      <circle cx="19.5" cy="14.5" r="2.2" fill="#F5C84C" />
      <circle cx="16" cy="3.5" r="1.4" fill="#FDE047" />
      <circle cx="28.5" cy="16" r="1.2" fill="#A5B4FC" />
      <circle cx="3.5" cy="16" r="1.2" fill="#A5B4FC" />
    </svg>
  );
}
