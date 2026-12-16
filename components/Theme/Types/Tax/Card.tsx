'use client';

import React from 'react';

export function TaxCardEmblem() {
  // Flat Gold Scales of Fiscal Justice (Neraca Pajak) & Emerald Verified Core
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      {/* Central pillar & base */}
      <path
        d="M16 5.5v19.5M10.5 25.5h11M12.5 27.5h7"
        stroke="#E6B84C"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Balance crossbeam */}
      <path
        d="M6.5 10.5h19"
        stroke="#F5D37A"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Left pan */}
      <path
        d="M7.5 10.5L4.5 18.5h6L7.5 10.5Z"
        stroke="#E6B84C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M3.8 18.5a3.7 3.7 0 0 0 7.4 0H3.8Z"
        fill="#E6B84C"
      />
      {/* Right pan */}
      <path
        d="M24.5 10.5L21.5 18.5h6L24.5 10.5Z"
        stroke="#E6B84C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M20.8 18.5a3.7 3.7 0 0 0 7.4 0h-7.4Z"
        fill="#E6B84C"
      />
      {/* Verified crown jewel */}
      <circle cx="16" cy="5.5" r="2.2" fill="#34D399" stroke="#F5D37A" strokeWidth="1.1" />
    </svg>
  );
}
