'use client';

import React from 'react';

export function HackerCardEmblem() {
  // Retro Terminal Prompt >_ & Matrix Binary Bars
  return (
    <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
      <rect
        x="3"
        y="5"
        width="26"
        height="22"
        rx="1.5"
        fill="#031208"
        stroke="#00FF66"
        strokeWidth="1.5"
      />
      <path
        d="M8 12l5 4-5 4"
        stroke="#00FF66"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <rect x="14.5" y="18.5" width="6" height="2.2" fill="#00FF66" />
      <rect x="23" y="9" width="2.2" height="3" fill="#00FF66" fillOpacity="0.95" />
      <rect x="23" y="14" width="2.2" height="3" fill="#00FF66" fillOpacity="0.55" />
      <rect x="23" y="19" width="2.2" height="3" fill="#00FF66" fillOpacity="0.28" />
    </svg>
  );
}
