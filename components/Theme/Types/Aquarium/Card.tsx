'use client';

import React from 'react';

export function AquariumCardEmblem() {
  // Tropical Reef Fish Swimming with Rising Water Bubbles
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <circle cx="7.5" cy="7.5" r="2.1" stroke="#BAE6FD" strokeWidth="1.3" />
      <circle cx="4.5" cy="12.5" r="1.3" stroke="#7DD3FC" strokeWidth="1.2" />
      <circle cx="11.2" cy="5" r="1.1" fill="#7DD3FC" />
      <path
        d="M23.5 19l5.5-4.5v9L23.5 19Z"
        fill="#0284C7"
        stroke="#7DD3FC"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 19c2.8-4.8 8.2-6.8 13.8-4.5 2 .8 3.4 2.4 4.2 4.5-.8 2.1-2.2 3.7-4.2 4.5-5.6 2.3-11 .3-13.8-4.5Z"
        fill="#38BDF8"
        stroke="#E0F2FE"
        strokeWidth="1.3"
      />
      <path d="M15 13.8c1.4 3.2 1.4 7.2 0 10.4" stroke="#E0F2FE" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M19.2 14.5c1 2.8 1 6.2 0 9" stroke="#0369A1" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="10.8" cy="18" r="1.5" fill="#04182E" />
      <circle cx="10.4" cy="17.6" r="0.5" fill="#FFFFFF" />
    </svg>
  );
}
