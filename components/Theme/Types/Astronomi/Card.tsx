'use client';

import React from 'react';

export function AstronomiCardEmblem() {
  // Iconic Monochrome Ringed Planet Saturn & Tiny Orbiting Moon
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <ellipse
        cx="16"
        cy="16.5"
        rx="14"
        ry="4.8"
        transform="rotate(-24 16 16.5)"
        stroke="#D4D4D8"
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />
      <circle cx="16" cy="16.5" r="7" fill="#18181B" stroke="#FFFFFF" strokeWidth="1.6" />
      <path
        d="M11 14.5c3-1.2 7-1.2 10 0M10.5 18c3.2 1.2 7.8 1.2 11 0"
        stroke="#A1A1AA"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M4.2 21.8c4.4 1.3 11.4-.3 17.8-3.2 3.1-1.4 5.4-3 6.5-4.3"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="25.5" cy="7.5" r="2" fill="#FFFFFF" />
    </svg>
  );
}
