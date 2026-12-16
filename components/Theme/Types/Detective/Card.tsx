'use client';

import React from 'react';

export function DetectiveCardEmblem() {
  // Classic Detective Magnifying Glass over Clue Print
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <circle
        cx="13.5"
        cy="13.5"
        r="8.5"
        fill="#2E1B12"
        stroke="#D4A373"
        strokeWidth="2.2"
      />
      <path
        d="M10.5 13.5a3 3 0 0 1 6 0M11.8 15.8c1.2.6 2.8.4 3.7-.7M9.6 10.2c1.2-1.4 3.2-2 5-1.5"
        stroke="#F5EBE0"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      <line
        x1="20"
        y1="20"
        x2="27.5"
        y2="27.5"
        stroke="#D4A373"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <line
        x1="21.5"
        y1="21.5"
        x2="27"
        y2="27"
        stroke="#7C4D32"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
