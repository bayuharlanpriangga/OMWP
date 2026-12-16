'use client';

import React from 'react';

export function AiCardEmblem() {
  // Quad-AI Interlocking 4-Node Neural Orbital Core
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <circle cx="16" cy="16" r="10.5" stroke="#CBD5E1" strokeWidth="1.2" />
      <path
        d="M16 6.5L25.5 16L16 25.5L6.5 16Z"
        stroke="#94A3B8"
        strokeWidth="1.2"
      />
      <circle cx="16" cy="16" r="3" fill="#0F172A" />
      <circle cx="16" cy="6.5" r="3" fill="#4285F4" />
      <circle cx="25.5" cy="16" r="3" fill="#D97757" />
      <circle cx="16" cy="25.5" r="3" fill="#10A37F" />
      <circle cx="6.5" cy="16" r="3" fill="#4D6BFE" />
    </svg>
  );
}
