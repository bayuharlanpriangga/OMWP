'use client';

import React from 'react';

export function PixelCardEmblem() {
  // Authentic 8-Bit Arcade Pixel Heart & Gold Coin
  return (
    <svg viewBox="0 0 32 32" fill="none" shapeRendering="crispEdges" className="w-full h-full">
      {/* 8-bit Pixel Heart */}
      <rect x="4" y="8" width="6" height="3" fill="#FF3B6B" />
      <rect x="13" y="8" width="6" height="3" fill="#FF3B6B" />
      <rect x="2" y="11" width="19" height="6" fill="#FF3B6B" />
      <rect x="5" y="17" width="13" height="3" fill="#FF3B6B" />
      <rect x="8" y="20" width="7" height="3" fill="#FF3B6B" />
      <rect x="10" y="23" width="3" height="3" fill="#FF3B6B" />
      <rect x="5" y="11" width="3" height="3" fill="#FFE4EC" />
      {/* 8-bit Gold Coin */}
      <rect x="22" y="5" width="6" height="2" fill="#FDE047" />
      <rect x="20" y="7" width="10" height="8" fill="#FACC15" />
      <rect x="22" y="15" width="6" height="2" fill="#EAB308" />
      <rect x="24" y="8" width="2" height="6" fill="#FEF9C3" />
    </svg>
  );
}
