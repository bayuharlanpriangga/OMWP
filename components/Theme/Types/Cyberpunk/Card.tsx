'use client';

import React from 'react';

export function CyberpunkCardEmblem() {
  // Cybernetic Microchip with Neon Voltage Bolt
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <path
        d="M11 3v4M16 3v4M21 3v4M11 25v4M16 25v4M21 25v4M3 11h4M3 16h4M3 21h4M25 11h4M25 16h4M25 21h4"
        stroke="#A855F7"
        strokeWidth="1.7"
        strokeLinecap="square"
      />
      <polygon
        points="9,7 25,7 25,23 23,25 7,25 7,9"
        fill="#140928"
        stroke="#FF2A85"
        strokeWidth="1.7"
      />
      <polygon
        points="17.5,10.5 12,17 16,17 14.5,21.5 20.5,15 16.5,15"
        fill="#FCEE0A"
      />
    </svg>
  );
}
