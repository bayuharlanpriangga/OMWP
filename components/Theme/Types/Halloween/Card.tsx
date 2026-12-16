'use client';

import React from 'react';

export function HalloweenCardEmblem() {
  // Glowing Carved Jack-o'-Lantern Pumpkin & Mini Flying Bat
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <path
        d="M21 5.5c1.3-1.2 2.6-1.2 3.4-.3.8-.9 2.1-.9 3.4.3-1.3.4-2.1 1.1-3.4 2.1-1.3-1-2.1-1.7-3.4-2.1Z"
        fill="#FBBF24"
      />
      <path
        d="M15.5 7.5c.3-2.1 1.7-3.3 3.4-3.2"
        stroke="#A3E635"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <ellipse cx="15.5" cy="18.5" rx="10.5" ry="9" fill="#EA580C" stroke="#FBBF24" strokeWidth="1.4" />
      <ellipse cx="15.5" cy="18.5" rx="5.8" ry="8.8" fill="#F97316" />
      <polygon points="10.2,17.2 13.8,17.2 12,13.6" fill="#FEF08A" />
      <polygon points="17.2,17.2 20.8,17.2 19,13.6" fill="#FEF08A" />
      <polygon points="14.6,19.4 16.4,19.4 15.5,17.8" fill="#FEF08A" />
      <path
        d="M9.8 21.3l2.1 1.8 1.8-1.4 1.8 1.5 1.8-1.5 1.8 1.4 2.1-1.8c-1.2 2.8-3.4 4.1-5.7 4.1s-4.5-1.3-5.7-4.1Z"
        fill="#FEF08A"
      />
    </svg>
  );
}
