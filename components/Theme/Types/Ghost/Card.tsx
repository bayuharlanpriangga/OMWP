'use client';

import React from 'react';

export function GhostCardEmblem() {
  // Floating Casper-Style Cute-Spooky Ghost
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full card-emblem-float">
      <path
        d="M16 4C10.2 4 6.5 8.2 6.5 14v11.8c0 .8.9 1.2 1.5.7l2.5-2.1c.6-.5 1.5-.5 2.1 0l2.3 2c.6.5 1.6.5 2.2 0l2.3-2c.6-.5 1.5-.5 2.1 0l2.5 2.1c.6.5 1.5.1 1.5-.7V14C25.5 8.2 21.8 4 16 4Z"
        fill="#F4EAEA"
        stroke="#DC2626"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <ellipse cx="12.5" cy="13.8" rx="1.9" ry="2.4" fill="#140608" />
      <ellipse cx="19.5" cy="13.8" rx="1.9" ry="2.4" fill="#140608" />
      <circle cx="12" cy="13" r="0.65" fill="#DC2626" />
      <circle cx="19" cy="13" r="0.65" fill="#DC2626" />
      <ellipse cx="16" cy="18.2" rx="1.5" ry="1.9" fill="#991B1B" />
      <path
        d="M6.6 15.2c-1.8.2-2.6 1.2-2.3 2.3.3 1 1.6 1.1 2.4.7M25.4 15.2c1.8.2 2.6 1.2 2.3 2.3-.3 1-1.6 1.1-2.4.7"
        stroke="#F4EAEA"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
