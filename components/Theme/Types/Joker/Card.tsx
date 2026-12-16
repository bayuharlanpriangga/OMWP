'use client';

import React from 'react';

export function JokerCardEmblem() {
  // Iconic 3-Pointed Jester Crown Hat with Bells
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <path
        d="M6 22.5L4.5 11.5c3.5 1 6 3 7.5 6l4-10.5 4 10.5c1.5-3 4-5 7.5-6L26 22.5H6Z"
        fill="#FF1F8E"
        stroke="#FFF1F7"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <rect x="6" y="22.5" width="20" height="3.8" rx="1.2" fill="#2B091D" stroke="#FF66B2" strokeWidth="1.3" />
      <polygon points="16,22.8 18,24.4 16,26 14,24.4" fill="#FFF1F7" />
      <circle cx="4.5" cy="10.2" r="2.2" fill="#FFF1F7" stroke="#FF1F8E" strokeWidth="1.2" />
      <circle cx="16" cy="5.5" r="2.4" fill="#FFF1F7" stroke="#FF1F8E" strokeWidth="1.2" />
      <circle cx="27.5" cy="10.2" r="2.2" fill="#FFF1F7" stroke="#FF1F8E" strokeWidth="1.2" />
    </svg>
  );
}
