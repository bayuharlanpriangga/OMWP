'use client';

import React from 'react';
import {
  FISCAL_SECTORS,
  createTaxWorld,
  evalQuadraticBezier,
  resizeTaxWorld,
  stepTaxWorld,
  type CivicLandmark,
  type GyroRing,
  type TaxWorld,
} from '@/lib/theme/types/tax-simulation';

/**
 * Draws banknote-grade mathematical Guilloché spirograph rosette.
 * Uses dual-harmonic modulation r(θ) = R + a·cos(k·θ) + b·cos(m·θ)
 * reminiscent of sovereign treasury bonds and security currency engraving.
 */
function drawGuillocheRosette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  baseR: number,
  amp1: number,
  amp2: number,
  lobes1: number,
  lobes2: number,
  phaseOffset: number,
  strokeStyle: string,
  lineWidth: number
) {
  const steps = 280;
  ctx.save();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const r =
      baseR +
      Math.cos(theta * lobes1 + phaseOffset) * amp1 +
      Math.sin(theta * lobes2 - phaseOffset * 1.5) * amp2;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws currency intaglio sinusoidal Guilloché ribbon bands across the top/bottom borders.
 */
function drawGuillocheBand(
  ctx: CanvasRenderingContext2D,
  width: number,
  yCenter: number,
  amplitude: number,
  strands: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.7;
  const freq = (Math.PI * 2) / Math.max(120, width * 0.14);
  for (let s = 0; s < strands; s++) {
    const phase = (s / strands) * Math.PI * 2;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 10) {
      const y =
        yCenter +
        Math.sin(x * freq + phase) * amplitude +
        Math.cos(x * freq * 0.5 - phase) * (amplitude * 0.35);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws the sculpted Sovereign Balance Scale & Shield Crest inside the central vault seal.
 */
function drawSovereignCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  swing: number,
  elapsed: number
) {
  const s = radius * 0.62;
  ctx.save();
  ctx.translate(cx, cy);

  // Deep ambient shadow beneath octagonal vault crest for 3D relief
  ctx.save();
  ctx.shadowColor = 'rgba(1, 5, 14, 0.85)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 6;

  // Inner faceted octagon vault shield with sculpted dome shading
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const vx = Math.cos(a) * s * 1.08;
    const vy = Math.sin(a) * s * 1.08;
    if (i === 0) ctx.moveTo(vx, vy);
    else ctx.lineTo(vx, vy);
  }
  ctx.closePath();
  const shieldFill = ctx.createRadialGradient(-s * 0.22, -s * 0.34, s * 0.06, 0, 0, s * 1.2);
  shieldFill.addColorStop(0, 'rgba(37, 78, 148, 0.94)');
  shieldFill.addColorStop(0.45, 'rgba(12, 31, 68, 0.95)');
  shieldFill.addColorStop(0.85, 'rgba(5, 14, 34, 0.97)');
  shieldFill.addColorStop(1, 'rgba(2, 7, 18, 0.98)');
  ctx.fillStyle = shieldFill;
  ctx.fill();
  ctx.restore();

  // Metallic gold beveled border around the octagon
  const goldBevel = ctx.createLinearGradient(-s, -s, s, s);
  goldBevel.addColorStop(0, '#fffbeb');
  goldBevel.addColorStop(0.28, '#f5d37a');
  goldBevel.addColorStop(0.55, '#a8761c');
  goldBevel.addColorStop(0.8, '#f5d37a');
  goldBevel.addColorStop(1, '#785110');
  ctx.strokeStyle = goldBevel;
  ctx.lineWidth = 2.1;
  ctx.stroke();

  // Inner engraved hairline octagon
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const vx = Math.cos(a) * s * 0.92;
    const vy = Math.sin(a) * s * 0.92;
    if (i === 0) ctx.moveTo(vx, vy);
    else ctx.lineTo(vx, vy);
  }
  ctx.closePath();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)';
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Central pillar of the Balance of Fiscal Justice
  ctx.strokeStyle = '#f5d37a';
  ctx.fillStyle = '#f5d37a';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';

  // Pedestal base
  ctx.beginPath();
  ctx.moveTo(-s * 0.36, s * 0.56);
  ctx.lineTo(s * 0.36, s * 0.56);
  ctx.moveTo(-s * 0.24, s * 0.46);
  ctx.lineTo(s * 0.24, s * 0.46);
  ctx.moveTo(0, s * 0.46);
  ctx.lineTo(0, -s * 0.5);
  ctx.stroke();

  // Apex diamond jewel
  const crownGlow = 0.72 + 0.28 * Math.sin(elapsed * 2.2);
  ctx.save();
  ctx.globalAlpha = crownGlow;
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.66);
  ctx.lineTo(s * 0.11, -s * 0.52);
  ctx.lineTo(0, -s * 0.38);
  ctx.lineTo(-s * 0.11, -s * 0.52);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Gently oscillating crossbeam & dual scale pans
  ctx.save();
  ctx.translate(0, -s * 0.3);
  ctx.rotate(swing);

  ctx.strokeStyle = '#f5d37a';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(-s * 0.58, 0);
  ctx.quadraticCurveTo(0, -s * 0.12, s * 0.58, 0);
  ctx.stroke();

  const drawPan = (px: number) => {
    ctx.save();
    ctx.translate(px, 0);
    ctx.rotate(-swing); // Keep pans hanging vertically by gravity!

    ctx.strokeStyle = 'rgba(245, 211, 122, 0.75)';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-s * 0.19, s * 0.38);
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 0.19, s * 0.38);
    ctx.stroke();

    // Sculpted bullion pan bowl
    ctx.fillStyle = 'rgba(230, 184, 76, 0.26)';
    ctx.strokeStyle = '#f5d37a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-s * 0.22, s * 0.38);
    ctx.quadraticCurveTo(0, s * 0.54, s * 0.22, s * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  drawPan(-s * 0.56);
  drawPan(s * 0.56);

  // Fulcrum ring
  ctx.fillStyle = '#081730';
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, -s * 0.04, s * 0.075, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Draws the front or back half of the 3D-tilted Coretax elliptical gyroscopic rings.
 */
function drawGyroHalf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  sealRadius: number,
  rings: GyroRing[],
  half: 'back' | 'front'
) {
  const startA = half === 'back' ? Math.PI : 0;
  const endA = half === 'back' ? Math.PI * 2 : Math.PI;

  for (const ring of rings) {
    const rx = sealRadius * ring.radiusScale;
    const ry = rx * ring.eccentricity;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ring.tilt);

    ctx.strokeStyle = ring.color;
    ctx.globalAlpha = half === 'front' ? 0.32 : 0.14;
    ctx.lineWidth = half === 'front' ? 1.35 : 0.9;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, startA, endA);
    ctx.stroke();

    if (half === 'front') {
      ctx.globalAlpha = 0.15;
      ctx.lineWidth = 0.75;
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.965, ry * 0.965, 0, startA, endA);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const normAngle =
      ((ring.nodeAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const inFront = normAngle >= 0 && normAngle <= Math.PI;
    if ((half === 'front' && inFront) || (half === 'back' && !inFront)) {
      const nx = Math.cos(normAngle) * rx;
      const ny = Math.sin(normAngle) * ry;
      const halo = ctx.createRadialGradient(nx, ny, 0, nx, ny, 12);
      halo.addColorStop(0, ring.color);
      halo.addColorStop(1, 'rgba(4, 11, 24, 0)');
      ctx.globalAlpha = half === 'front' ? 0.85 : 0.38;
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(nx, ny, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(nx, ny, half === 'front' ? 2.6 : 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

/**
 * Draws crisp architectural civic landmarks along the lower horizon.
 * Each landmark illuminates subtly when a golden tax revenue stream arrives.
 */
function drawCivicLandmark(
  ctx: CanvasRenderingContext2D,
  lm: CivicLandmark,
  w: number,
  baseY: number,
  elapsed: number
) {
  const x = lm.nx * w;
  const u = Math.max(22, Math.min(46, w * 0.032)) * lm.scale;
  const glow = lm.pulse;
  const lineAlpha = 0.22 + glow * 0.42;
  const winAlpha = 0.16 + glow * 0.65;

  ctx.save();
  ctx.translate(x, baseY);

  // Subtle arrival beacon aura at landmark foundation
  if (glow > 0.16) {
    const aura = ctx.createRadialGradient(0, -u * 0.6, 2, 0, -u * 0.6, u * 1.9);
    aura.addColorStop(0, `rgba(245, 211, 122, ${(glow * 0.28).toFixed(3)})`);
    aura.addColorStop(0.55, `rgba(56, 189, 248, ${(glow * 0.1).toFixed(3)})`);
    aura.addColorStop(1, 'rgba(4, 11, 24, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -u * 0.6, u * 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = `rgba(230, 184, 76, ${lineAlpha.toFixed(3)})`;
  ctx.fillStyle = 'rgba(7, 19, 40, 0.72)';
  ctx.lineWidth = 1.25;
  ctx.lineJoin = 'round';

  if (lm.kind === 'bridge') {
    // Suspension bridge with twin pylons and parabolic tension cables
    const span = u * 2.1;
    const pylonH = u * 1.45;
    ctx.beginPath();
    ctx.moveTo(-span, -u * 0.22);
    ctx.lineTo(span, -u * 0.22);
    // Pylons
    ctx.moveTo(-span * 0.45, 0);
    ctx.lineTo(-span * 0.45, -pylonH);
    ctx.moveTo(span * 0.45, 0);
    ctx.lineTo(span * 0.45, -pylonH);
    // Main parabolic cables
    ctx.moveTo(-span, -u * 0.22);
    ctx.quadraticCurveTo(-span * 0.68, -u * 0.55, -span * 0.45, -pylonH);
    ctx.quadraticCurveTo(0, -u * 0.35, span * 0.45, -pylonH);
    ctx.quadraticCurveTo(span * 0.68, -u * 0.55, span, -u * 0.22);
    ctx.stroke();

    // Vertical suspender cables
    ctx.strokeStyle = `rgba(148, 197, 255, ${(lineAlpha * 0.75).toFixed(3)})`;
    ctx.lineWidth = 0.75;
    for (let i = -3; i <= 3; i++) {
      const sx = (i / 4) * span * 0.45;
      const t = Math.abs(i) / 4;
      const topY = -u * 0.38 - t * t * (pylonH - u * 0.42);
      ctx.beginPath();
      ctx.moveTo(sx, -u * 0.22);
      ctx.lineTo(sx, topY);
      ctx.stroke();
    }
  } else if (lm.kind === 'university') {
    // Classical pediment + colonnade + knowledge dome
    const hw = u * 1.15;
    ctx.beginPath();
    ctx.rect(-hw, -u * 0.95, hw * 2, u * 0.95);
    ctx.fill();
    ctx.stroke();
    // Pediment roof
    ctx.beginPath();
    ctx.moveTo(-hw * 1.08, -u * 0.95);
    ctx.lineTo(0, -u * 1.45);
    ctx.lineTo(hw * 1.08, -u * 0.95);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Columns
    for (let c = -2; c <= 2; c++) {
      const cx0 = c * (hw * 0.38);
      ctx.beginPath();
      ctx.moveTo(cx0, 0);
      ctx.lineTo(cx0, -u * 0.92);
      ctx.stroke();
    }
    // Illuminated windows
    ctx.fillStyle = `rgba(245, 211, 122, ${winAlpha.toFixed(3)})`;
    for (let c = -1; c <= 1; c++) {
      ctx.fillRect(c * hw * 0.42 - 2.5, -u * 0.62, 5, u * 0.26);
    }
  } else if (lm.kind === 'parliament') {
    // Sovereign Civic Dome Hall
    const hw = u * 1.3;
    ctx.beginPath();
    ctx.rect(-hw, -u * 0.82, hw * 2, u * 0.82);
    ctx.fill();
    ctx.stroke();
    // Stepped dome
    ctx.beginPath();
    ctx.arc(0, -u * 0.82, u * 0.72, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    // Spire
    ctx.beginPath();
    ctx.moveTo(0, -u * 1.54);
    ctx.lineTo(0, -u * 1.9);
    ctx.stroke();
    ctx.fillStyle = `rgba(245, 211, 122, ${winAlpha.toFixed(3)})`;
    for (let i = -3; i <= 3; i++) {
      ctx.fillRect(i * u * 0.32 - 2, -u * 0.56, 4, u * 0.24);
    }
  } else if (lm.kind === 'hospital') {
    // Modern Public Health Center with subtle glowing cross emblem
    const hw = u * 0.95;
    ctx.beginPath();
    ctx.rect(-hw, -u * 1.38, hw * 2, u * 1.38);
    ctx.fill();
    ctx.stroke();
    // Medical emblem in emerald
    ctx.fillStyle = `rgba(52, 211, 153, ${(0.35 + glow * 0.58).toFixed(3)})`;
    ctx.fillRect(-u * 0.08, -u * 1.24, u * 0.16, u * 0.44);
    ctx.fillRect(-u * 0.22, -u * 1.1, u * 0.44, u * 0.16);
    // Warm ward windows
    ctx.fillStyle = `rgba(186, 230, 253, ${(winAlpha * 0.85).toFixed(3)})`;
    for (let r = 0; r < 2; r++) {
      for (let c = -2; c <= 2; c++) {
        ctx.fillRect(c * u * 0.32 - 2.5, -u * (0.64 - r * 0.28), 5, u * 0.14);
      }
    }
  } else if (lm.kind === 'tower') {
    // Modern Fiscal Skyline Towers
    ctx.beginPath();
    ctx.rect(-u * 0.85, -u * 1.65, u * 0.72, u * 1.65);
    ctx.rect(-u * 0.05, -u * 2.05, u * 0.86, u * 2.05);
    ctx.fill();
    ctx.stroke();
    // Spire
    ctx.beginPath();
    ctx.moveTo(u * 0.38, -u * 2.05);
    ctx.lineTo(u * 0.38, -u * 2.38);
    ctx.stroke();
    // Illuminated floor bands
    ctx.fillStyle = `rgba(245, 211, 122, ${(winAlpha * 0.85).toFixed(3)})`;
    for (let f = 1; f <= 6; f++) {
      ctx.fillRect(u * 0.08, -u * (0.28 * f + 0.12), u * 0.6, 2);
      if (f <= 5) {
        ctx.fillRect(-u * 0.72, -u * (0.28 * f + 0.05), u * 0.46, 2);
      }
    }
  } else {
    // Clean-energy Wind Turbine & Smart Grid Mast
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -u * 1.75);
    ctx.stroke();
    ctx.save();
    ctx.translate(0, -u * 1.75);
    ctx.rotate(elapsed * 0.9);
    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.35 + glow * 0.5).toFixed(3)})`;
    ctx.lineWidth = 1.4;
    for (let b = 0; b < 3; b++) {
      ctx.rotate((Math.PI * 2) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -u * 0.68);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

export function ThemeTypesTax() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const bgCanvas = document.createElement('canvas');
    const bgCtx = bgCanvas.getContext('2d');

    let dpr = 1;
    let world: TaxWorld = createTaxWorld(
      Math.max(320, window.innerWidth),
      Math.max(240, window.innerHeight)
    );

    const buildStaticVaultAtlas = () => {
      if (!bgCtx || world.width <= 0 || world.height <= 0) return;
      bgCanvas.width = Math.round(world.width * dpr);
      bgCanvas.height = Math.round(world.height * dpr);
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const { width: w, height: h, centerX: cx, centerY: cy, sealRadius: R } = world;

      // 1. Sovereign Deep Prussian-Navy Vault Atmosphere
      const sky = bgCtx.createLinearGradient(0, 0, w, h);
      sky.addColorStop(0, '#030914');
      sky.addColorStop(0.35, '#07142b');
      sky.addColorStop(0.68, '#0b1d3d');
      sky.addColorStop(1, '#040a17');
      bgCtx.fillStyle = sky;
      bgCtx.fillRect(0, 0, w, h);

      // 2. Sculpted Ambient Treasury Glow Pools (Navy Sapphire + Warm Bullion Gold)
      const glows: Array<[number, number, number, string]> = [
        [cx, cy, R * 2.55, 'rgba(29, 78, 216, 0.2)'],
        [cx, cy - R * 0.12, R * 1.45, 'rgba(230, 184, 76, 0.13)'],
        [w * 0.14, h * 0.22, Math.max(w, h) * 0.36, 'rgba(14, 165, 233, 0.1)'],
        [w * 0.86, h * 0.24, Math.max(w, h) * 0.34, 'rgba(16, 185, 129, 0.085)'],
        [w * 0.5, h * 0.96, w * 0.55, 'rgba(230, 184, 76, 0.11)'],
      ];
      for (const [gx, gy, gr, gc] of glows) {
        const rg = bgCtx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        rg.addColorStop(0, gc);
        rg.addColorStop(0.6, gc.replace(/[\d.]+\)$/, '0.03)'));
        rg.addColorStop(1, 'rgba(4, 11, 24, 0)');
        bgCtx.fillStyle = rg;
        bgCtx.fillRect(0, 0, w, h);
      }

      // 3. Precision Architectural Ledger Blueprint Grid + 3D Perspective Hall Floor
      const gridStep = w < 640 ? 48 : 64;
      bgCtx.strokeStyle = 'rgba(148, 197, 255, 0.042)';
      bgCtx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += gridStep) {
        bgCtx.beginPath();
        bgCtx.moveTo(gx + 0.5, 0);
        bgCtx.lineTo(gx + 0.5, h);
        bgCtx.stroke();
      }
      for (let gy = 0; gy < h; gy += gridStep) {
        bgCtx.beginPath();
        bgCtx.moveTo(0, gy + 0.5);
        bgCtx.lineTo(w, gy + 0.5);
        bgCtx.stroke();
      }

      // 3D Perspective Sovereign Treasury Hall Floor Grid (receding toward center vault)
      const floorTop = h * 0.76;
      const floorGrad = bgCtx.createLinearGradient(0, floorTop, 0, h);
      floorGrad.addColorStop(0, 'rgba(4, 11, 24, 0)');
      floorGrad.addColorStop(0.35, 'rgba(8, 22, 50, 0.36)');
      floorGrad.addColorStop(1, 'rgba(2, 6, 16, 0.84)');
      bgCtx.fillStyle = floorGrad;
      bgCtx.fillRect(0, floorTop, w, h - floorTop);

      bgCtx.save();
      bgCtx.strokeStyle = 'rgba(230, 184, 76, 0.09)';
      bgCtx.lineWidth = 0.85;
      const vanishX = cx;
      for (let i = -8; i <= 8; i++) {
        const bottomX = cx + i * (w * 0.11);
        bgCtx.beginPath();
        bgCtx.moveTo(vanishX + (bottomX - vanishX) * 0.28, floorTop);
        bgCtx.lineTo(bottomX, h);
        bgCtx.stroke();
      }
      for (let r = 1; r <= 5; r++) {
        const t = Math.pow(r / 5, 1.55);
        const y = floorTop + (h - floorTop) * t;
        bgCtx.beginPath();
        bgCtx.moveTo(0, y);
        bgCtx.lineTo(w, y);
        bgCtx.stroke();
      }
      bgCtx.restore();

      // 4. Genuine Banknote Guilloché Border Engraving Ribbons (top & bottom margins)
      drawGuillocheBand(bgCtx, w, 26, 11, 5, 'rgba(230, 184, 76, 0.085)');
      drawGuillocheBand(bgCtx, w, h - 22, 10, 5, 'rgba(230, 184, 76, 0.09)');

      // 5. Outer Engraved Sovereign Coordinate Circles
      bgCtx.strokeStyle = 'rgba(230, 184, 76, 0.095)';
      bgCtx.lineWidth = 1;
      for (const mult of [1.56, 2.05, 2.65]) {
        bgCtx.beginPath();
        bgCtx.arc(cx, cy, R * mult, 0, Math.PI * 2);
        bgCtx.stroke();
      }

      // 6. Banknote-style Engraved Double Corner Brackets
      bgCtx.strokeStyle = 'rgba(245, 211, 122, 0.32)';
      bgCtx.lineWidth = 1.25;
      const m = 18;
      const len = 28;
      const corners: Array<[number, number, number, number]> = [
        [m, m, 1, 1],
        [w - m, m, -1, 1],
        [m, h - m, 1, -1],
        [w - m, h - m, -1, -1],
      ];
      for (const [x, y, sx, sy] of corners) {
        bgCtx.beginPath();
        bgCtx.moveTo(x, y + sy * len);
        bgCtx.lineTo(x, y);
        bgCtx.lineTo(x + sx * len, y);
        bgCtx.stroke();
      }
    };

    const handleResize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      resizeTaxWorld(world, w, h);
      buildStaticVaultAtlas();
    };

    const drawFrame = (dt: number) => {
      if (!prefersReducedMotion && dt > 0) {
        stepTaxWorld(world, dt);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (bgCtx) {
        ctx.drawImage(bgCanvas, 0, 0, world.width, world.height);
      }

      const {
        width: w,
        height: h,
        centerX: cx,
        centerY: cy,
        sealRadius: R,
        elapsed,
        outerRosetteAngle,
        innerDialAngle,
        balanceSwing,
        activeSectorIndex,
      } = world;

      const activeSector = FISCAL_SECTORS[activeSectorIndex] ?? FISCAL_SECTORS[0];
      const skylineBaseY = h - Math.max(30, h * 0.055);

      // 0. Monumental Volumetric Treasury Light Shafts (Cathedral Vault God-Rays)
      ctx.save();
      const shaftPulseA = 0.055 + 0.025 * Math.sin(elapsed * 0.55);
      const shaftPulseB = 0.048 + 0.022 * Math.cos(elapsed * 0.45 + 1.2);
      const shafts: Array<[number, number, number, number, string]> = [
        [w * 0.14, 0, w * 0.44, h * 0.92, `rgba(245, 211, 122, ${shaftPulseA.toFixed(3)})`],
        [w * 0.86, 0, w * 0.56, h * 0.92, `rgba(56, 189, 248, ${shaftPulseB.toFixed(3)})`],
      ];
      for (const [topX, topY, botX, botY, col] of shafts) {
        const sg = ctx.createLinearGradient(topX, topY, botX, botY);
        sg.addColorStop(0, col);
        sg.addColorStop(0.55, col.replace(/[\d.]+\)$/, '0.018)'));
        sg.addColorStop(1, 'rgba(4, 11, 24, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.moveTo(topX - w * 0.06, topY);
        ctx.lineTo(topX + w * 0.08, topY);
        ctx.lineTo(botX + w * 0.18, botY);
        ctx.lineTo(botX - w * 0.14, botY);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 1. Graceful Flowing Fiscal Yield Waves (Silk Revenue Curves)
      const waveConfigs = [
        { yRatio: 0.72, amp: 24, freq: 0.0052, speed: 0.45, color: 'rgba(230, 184, 76, 0.13)', lw: 1.5 },
        { yRatio: 0.76, amp: 18, freq: 0.0068, speed: -0.38, color: 'rgba(56, 189, 248, 0.11)', lw: 1.15 },
        { yRatio: 0.28, amp: 16, freq: 0.0046, speed: 0.32, color: 'rgba(52, 211, 153, 0.08)', lw: 1.0 },
      ];
      for (const wc of waveConfigs) {
        ctx.save();
        ctx.strokeStyle = wc.color;
        ctx.lineWidth = wc.lw;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 22) {
          const y =
            h * wc.yRatio +
            Math.sin(x * wc.freq + elapsed * wc.speed) * wc.amp +
            Math.cos(x * wc.freq * 0.55 - elapsed * wc.speed * 0.6) * (wc.amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // 2. Fine Rising Bullion & Sapphire Light Motes
      for (const mote of world.motes) {
        const shimmer = 0.55 + 0.45 * Math.sin(elapsed * 2.1 + mote.phase);
        ctx.globalAlpha = mote.alpha * shimmer;
        ctx.fillStyle = mote.tint;
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 3. Peripheral Coretax Digital Verification Nodes (Left & Right Wings)
      for (const node of world.complianceNodes) {
        const nx = node.nx * w;
        const ny = node.ny * h;
        const nr = node.radius;

        // Faint tether curve to central treasury seal
        const tmx = (nx + cx) * 0.5;
        const tmy = (ny + cy) * 0.5 - 26;
        ctx.save();
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.08 + node.pulse * 0.22).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.setLineDash([4, 7]);
        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.quadraticCurveTo(tmx, tmy, cx, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Expanding emerald verification pulse ring
        if (node.pulse > 0.02) {
          const ringR = nr + (1 - node.pulse) * 26;
          ctx.strokeStyle = `rgba(52, 211, 153, ${(node.pulse * 0.62).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(nx, ny, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Hexagonal Coretax node body
        ctx.fillStyle = 'rgba(7, 19, 40, 0.85)';
        ctx.strokeStyle =
          node.pulse > 0.25
            ? 'rgba(52, 211, 153, 0.85)'
            : 'rgba(230, 184, 76, 0.45)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
          const vx = nx + Math.cos(a) * nr;
          const vy = ny + Math.sin(a) * nr;
          if (i === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Crisp checkmark inside node
        ctx.strokeStyle =
          node.pulse > 0.25 ? '#6ee7b7' : 'rgba(245, 211, 122, 0.72)';
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(nx - nr * 0.34, ny + nr * 0.02);
        ctx.lineTo(nx - nr * 0.08, ny + nr * 0.28);
        ctx.lineTo(nx + nr * 0.38, ny - nr * 0.26);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Bezier Fiscal Circulation Streams (Treasury Seal <-> Civic Landmarks)
      for (let i = 0; i < world.landmarks.length; i++) {
        const lm = world.landmarks[i];
        const lx = lm.nx * w;
        const ly = skylineBaseY - 22;
        const ctrlX = cx + (lx - cx) * 0.48;
        const ctrlY = Math.min(cy, ly) + Math.abs(ly - cy) * 0.26 - 24;

        ctx.strokeStyle =
          lm.sectorIndex === activeSectorIndex
            ? 'rgba(245, 211, 122, 0.24)'
            : 'rgba(148, 197, 255, 0.1)';
        ctx.lineWidth = lm.sectorIndex === activeSectorIndex ? 1.25 : 0.85;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(ctrlX, ctrlY, lx, ly);
        ctx.stroke();
      }

      // Luminous traveling fiscal packets with tapered tails
      for (const pkt of world.packets) {
        const lm = world.landmarks[pkt.landmarkIndex];
        if (!lm) continue;
        const lx = lm.nx * w;
        const ly = skylineBaseY - 22;
        const ctrlX = cx + (lx - cx) * 0.48;
        const ctrlY = Math.min(cy, ly) + Math.abs(ly - cy) * 0.26 - 24;

        const tHead = pkt.direction === 1 ? pkt.progress : 1 - pkt.progress;
        const tTail = Math.max(
          0,
          Math.min(1, tHead - pkt.direction * pkt.trail)
        );
        const head = evalQuadraticBezier(cx, cy, ctrlX, ctrlY, lx, ly, tHead);
        const tail = evalQuadraticBezier(cx, cy, ctrlX, ctrlY, lx, ly, tTail);

        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        grad.addColorStop(0, 'rgba(4, 11, 24, 0)');
        grad.addColorStop(1, pkt.color);
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(head.x, head.y);
        ctx.stroke();

        ctx.fillStyle = pkt.color;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 1.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Architectural Civic Skyline Horizon + Subtle Polished Marble Reflection
      ctx.save();
      ctx.translate(0, skylineBaseY);
      ctx.scale(1, -0.34);
      ctx.globalAlpha = 0.24;
      for (const lm of world.landmarks) {
        drawCivicLandmark(ctx, lm, w, 0, elapsed);
      }
      ctx.restore();

      const horizonGrad = ctx.createLinearGradient(0, skylineBaseY, w, skylineBaseY);
      horizonGrad.addColorStop(0, 'rgba(230, 184, 76, 0.06)');
      horizonGrad.addColorStop(0.5, 'rgba(245, 211, 122, 0.36)');
      horizonGrad.addColorStop(1, 'rgba(230, 184, 76, 0.06)');
      ctx.strokeStyle = horizonGrad;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, skylineBaseY);
      ctx.lineTo(w, skylineBaseY);
      ctx.stroke();

      for (const lm of world.landmarks) {
        drawCivicLandmark(ctx, lm, w, skylineBaseY, elapsed);
      }

      // 6. Back-Half of 3D-Tilted Coretax Verification Gyro-Rings
      drawGyroHalf(ctx, cx, cy, R, world.gyroRings, 'back');

      // 7. Central Sovereign Fiscal Vault Seal & 3D Sculpted Bullion Medallion
      const outerR = R * 1.06;
      const dialR = R * 0.84;
      const innerR = R * 0.56;

      // Active sector radial aura
      const auraGrad = ctx.createRadialGradient(cx, cy, innerR * 0.2, cx, cy, outerR * 1.44);
      auraGrad.addColorStop(0, activeSector.glowRgba);
      auraGrad.addColorStop(0.55, 'rgba(15, 38, 82, 0.22)');
      auraGrad.addColorStop(1, 'rgba(4, 11, 24, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 1.44, 0, Math.PI * 2);
      ctx.fill();

      // Sculpted 3D Metallic Sapphire Vault Medallion Backplate (removes flat 2D look)
      ctx.save();
      ctx.shadowColor = 'rgba(1, 4, 12, 0.82)';
      ctx.shadowBlur = 42;
      ctx.shadowOffsetY = 14;
      const discGrad = ctx.createRadialGradient(
        cx - outerR * 0.28,
        cy - outerR * 0.32,
        outerR * 0.08,
        cx,
        cy,
        outerR * 1.02
      );
      discGrad.addColorStop(0, 'rgba(24, 56, 114, 0.56)');
      discGrad.addColorStop(0.55, 'rgba(8, 22, 50, 0.62)');
      discGrad.addColorStop(0.88, 'rgba(4, 12, 28, 0.78)');
      discGrad.addColorStop(1, 'rgba(2, 7, 18, 0.88)');
      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Active Fiscal Allocation Quadrant Wedge
      const sectorSpan = Math.PI * 0.5;
      const activeStart = innerDialAngle + activeSector.angleOffset - sectorSpan * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outerR, activeStart, activeStart + sectorSpan);
      ctx.closePath();
      const wedge = ctx.createRadialGradient(cx, cy, innerR * 0.3, cx, cy, outerR);
      wedge.addColorStop(0, 'rgba(230, 184, 76, 0.03)');
      wedge.addColorStop(0.75, activeSector.glowRgba);
      wedge.addColorStop(1, 'rgba(245, 211, 122, 0.26)');
      ctx.fillStyle = wedge;
      ctx.fill();
      ctx.restore();

      // Rotating dual-harmonic Banknote Guilloché Rosettes
      drawGuillocheRosette(
        ctx,
        cx,
        cy,
        R * 0.95,
        R * 0.075,
        R * 0.025,
        16,
        32,
        outerRosetteAngle,
        'rgba(245, 211, 122, 0.42)',
        1.05
      );
      drawGuillocheRosette(
        ctx,
        cx,
        cy,
        R * 0.95,
        R * 0.068,
        R * 0.022,
        16,
        24,
        -outerRosetteAngle * 1.35 + 0.2,
        'rgba(56, 189, 248, 0.26)',
        0.85
      );

      // Minted Coin Reeded Edge Milling (96 precision gold ticks)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(outerRosetteAngle * 0.5);
      for (let i = 0; i < 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        const isMajor = i % 24 === 0;
        const isQuarter = i % 8 === 0;
        const r0 = isMajor ? dialR : isQuarter ? outerR - R * 0.065 : outerR - R * 0.036;
        ctx.strokeStyle = isMajor
          ? 'rgba(254, 240, 138, 0.72)'
          : isQuarter
            ? 'rgba(230, 184, 76, 0.48)'
            : 'rgba(230, 184, 76, 0.24)';
        ctx.lineWidth = isMajor ? 1.65 : 0.85;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
        ctx.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
        ctx.stroke();
      }
      ctx.restore();

      // Sculpted 3D Brushed-Gold Outer Bezel Ring (metallic highlight-to-shadow gradient)
      const outerGold = ctx.createLinearGradient(
        cx - outerR,
        cy - outerR,
        cx + outerR,
        cy + outerR
      );
      outerGold.addColorStop(0, '#fffbeb');
      outerGold.addColorStop(0.24, '#f5d37a');
      outerGold.addColorStop(0.52, '#8a5d14');
      outerGold.addColorStop(0.78, '#e6b84c');
      outerGold.addColorStop(1, '#5c3d0a');
      ctx.strokeStyle = outerGold;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Fine recessed shadow groove right inside outer gold rim
      ctx.strokeStyle = 'rgba(2, 6, 16, 0.72)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR - 2.6, 0, Math.PI * 2);
      ctx.stroke();

      // Orbiting specular gold glint sweeping along the minted outer rim
      const glintA = elapsed * 0.55 - Math.PI * 0.75;
      const gx = cx + Math.cos(glintA) * outerR;
      const gy = cy + Math.sin(glintA) * outerR;
      const glintHalo = ctx.createRadialGradient(gx, gy, 0, gx, gy, R * 0.24);
      glintHalo.addColorStop(0, 'rgba(255, 253, 240, 0.92)');
      glintHalo.addColorStop(0.35, 'rgba(245, 211, 122, 0.36)');
      glintHalo.addColorStop(1, 'rgba(230, 184, 76, 0)');
      ctx.fillStyle = glintHalo;
      ctx.beginPath();
      ctx.arc(gx, gy, R * 0.24, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(245, 211, 122, 0.48)';
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.stroke();

      // Counter-rotating architectural 8-point treasury star inside dial
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(innerDialAngle);
      ctx.strokeStyle = 'rgba(245, 211, 122, 0.24)';
      ctx.lineWidth = 1.05;
      for (let sq = 0; sq < 2; sq++) {
        ctx.save();
        ctx.rotate((sq * Math.PI) / 4);
        const side = innerR * 1.414;
        ctx.strokeRect(-side / 2, -side / 2, side, side);
        ctx.restore();
      }
      ctx.restore();

      // Central Sculpted Balance of Fiscal Justice & Vault Shield Crest
      drawSovereignCrest(ctx, cx, cy, innerR, balanceSwing, elapsed);

      // Subtle Sovereign Engraved Sector Caption beneath the Seal
      const captionY = cy + outerR + Math.max(20, R * 0.13);
      ctx.save();
      ctx.font = `600 ${Math.max(10, Math.round(R * 0.056))}px "IBM Plex Sans", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(245, 211, 122, 0.72)';
      ctx.fillText(
        `${activeSector.code}  ·  ${activeSector.label}`,
        cx,
        captionY
      );
      ctx.restore();

      // 8. Front-Half of 3D-Tilted Coretax Verification Gyro-Rings (Depth Pass)
      drawGyroHalf(ctx, cx, cy, R, world.gyroRings, 'front');
    };

    handleResize();
    drawFrame(0);
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTime = 0;
    if (!prefersReducedMotion) {
      const tick = (now: number) => {
        if (now - lastTime >= 32) {
          const dt = lastTime ? Math.min(0.08, (now - lastTime) / 1000) : 0.032;
          lastTime = now;
          drawFrame(dt);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="tax-bg-canvas"
      className="tb-tax-canvas"
      aria-hidden="true"
    />
  );
}
