'use client';

import React from 'react';

export function TarotCardEmblem() {
  // Mystic All-Seeing Eye with Triple-Moon Phases
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      {/* Left & Right Crescents */}
      <path
        d="M6.8 11.5a4.8 4.8 0 0 0 0 9 3.6 3.6 0 0 1 0-9Z"
        fill="#E3B96C"
      />
      <path
        d="M25.2 11.5a4.8 4.8 0 0 1 0 9 3.6 3.6 0 0 0 0-9Z"
        fill="#E3B96C"
      />
      {/* Mystic Eye */}
      <path
        d="M7.5 16c2.5-4.4 5.5-6.2 8.5-6.2s6 1.8 8.5 6.2c-2.5 4.4-5.5 6.2-8.5 6.2s-6-1.8-8.5-6.2Z"
        fill="#1D0C2B"
        stroke="#F3D285"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="16" r="3.4" stroke="#E3B96C" strokeWidth="1.4" fill="#4C1D4B" />
      <circle cx="16" cy="16" r="1.4" fill="#F3D285" />
      <path d="M16 5.5v2.2M16 24.3v2.2" stroke="#E3B96C" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
