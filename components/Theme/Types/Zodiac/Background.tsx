'use client';

import React from 'react';
import {
  ELEMENT_PALETTES,
  ZODIAC_CONSTELLATIONS,
  createZodiacWorld,
  resizeZodiacWorld,
  stepZodiacWorld,
  type ArmillaryRing,
  type ZodiacWorld,
} from '@/lib/theme/types/zodiac-simulation';

const ROMAN_HOUSES = [
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
];

function drawZodiacGlyph(
  ctx: CanvasRenderingContext2D,
  index: number,
  x: number,
  y: number,
  size: number
) {
  const s = size * 0.46;
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();

  switch (index % 12) {
    case 0: // Aries
      ctx.moveTo(0, s * 0.9);
      ctx.lineTo(0, -s * 0.25);
      ctx.arc(-s * 0.45, -s * 0.35, s * 0.45, 0, Math.PI * 1.15, true);
      ctx.moveTo(0, -s * 0.25);
      ctx.arc(s * 0.45, -s * 0.35, s * 0.45, Math.PI, -Math.PI * 0.15, false);
      break;
    case 1: // Taurus
      ctx.arc(0, s * 0.25, s * 0.48, 0, Math.PI * 2);
      ctx.moveTo(-s * 0.55, -s * 0.72);
      ctx.quadraticCurveTo(0, -s * 0.05, s * 0.55, -s * 0.72);
      break;
    case 2: // Gemini
      ctx.moveTo(-s * 0.65, -s * 0.68);
      ctx.quadraticCurveTo(0, -s * 0.48, s * 0.65, -s * 0.68);
      ctx.moveTo(-s * 0.65, s * 0.68);
      ctx.quadraticCurveTo(0, s * 0.48, s * 0.65, s * 0.68);
      ctx.moveTo(-s * 0.26, -s * 0.56);
      ctx.lineTo(-s * 0.26, s * 0.56);
      ctx.moveTo(s * 0.26, -s * 0.56);
      ctx.lineTo(s * 0.26, s * 0.56);
      break;
    case 3: // Cancer
      ctx.arc(-s * 0.32, -s * 0.22, s * 0.25, 0, Math.PI * 2);
      ctx.moveTo(-s * 0.32, -s * 0.47);
      ctx.quadraticCurveTo(s * 0.28, -s * 0.56, s * 0.62, -s * 0.18);
      ctx.moveTo(s * 0.57, s * 0.22);
      ctx.arc(s * 0.32, s * 0.22, s * 0.25, 0, Math.PI * 2);
      ctx.moveTo(s * 0.32, s * 0.47);
      ctx.quadraticCurveTo(-s * 0.28, s * 0.56, -s * 0.62, s * 0.18);
      break;
    case 4: // Leo
      ctx.arc(-s * 0.38, s * 0.22, s * 0.24, 0, Math.PI * 2);
      ctx.moveTo(-s * 0.18, s * 0.1);
      ctx.bezierCurveTo(-s * 0.15, -s * 0.85, s * 0.55, -s * 0.72, s * 0.42, s * 0.25);
      ctx.quadraticCurveTo(s * 0.36, s * 0.78, s * 0.68, s * 0.58);
      break;
    case 5: // Virgo
      ctx.moveTo(-s * 0.64, -s * 0.55);
      ctx.lineTo(-s * 0.64, s * 0.48);
      ctx.moveTo(-s * 0.64, -s * 0.25);
      ctx.quadraticCurveTo(-s * 0.4, -s * 0.62, -s * 0.2, -s * 0.25);
      ctx.lineTo(-s * 0.2, s * 0.48);
      ctx.moveTo(-s * 0.2, -s * 0.25);
      ctx.quadraticCurveTo(s * 0.04, -s * 0.62, s * 0.24, -s * 0.25);
      ctx.lineTo(s * 0.24, s * 0.48);
      ctx.moveTo(s * 0.24, -s * 0.15);
      ctx.quadraticCurveTo(s * 0.72, -s * 0.35, s * 0.52, s * 0.3);
      ctx.quadraticCurveTo(s * 0.36, s * 0.68, s * 0.68, s * 0.72);
      break;
    case 6: // Libra
      ctx.moveTo(-s * 0.72, s * 0.55);
      ctx.lineTo(s * 0.72, s * 0.55);
      ctx.moveTo(-s * 0.72, s * 0.22);
      ctx.lineTo(-s * 0.34, s * 0.22);
      ctx.arc(0, s * 0.04, s * 0.36, Math.PI * 0.86, Math.PI * 0.14, false);
      ctx.lineTo(s * 0.72, s * 0.22);
      break;
    case 7: // Scorpius
      ctx.moveTo(-s * 0.66, -s * 0.55);
      ctx.lineTo(-s * 0.66, s * 0.45);
      ctx.moveTo(-s * 0.66, -s * 0.25);
      ctx.quadraticCurveTo(-s * 0.42, -s * 0.62, -s * 0.22, -s * 0.25);
      ctx.lineTo(-s * 0.22, s * 0.45);
      ctx.moveTo(-s * 0.22, -s * 0.25);
      ctx.quadraticCurveTo(s * 0.02, -s * 0.62, s * 0.22, -s * 0.25);
      ctx.lineTo(s * 0.22, s * 0.38);
      ctx.quadraticCurveTo(s * 0.24, s * 0.72, s * 0.64, s * 0.48);
      ctx.lineTo(s * 0.44, s * 0.42);
      ctx.moveTo(s * 0.64, s * 0.48);
      ctx.lineTo(s * 0.55, s * 0.7);
      break;
    case 8: // Sagittarius
      ctx.moveTo(-s * 0.62, s * 0.62);
      ctx.lineTo(s * 0.62, -s * 0.62);
      ctx.moveTo(s * 0.12, -s * 0.62);
      ctx.lineTo(s * 0.62, -s * 0.62);
      ctx.lineTo(s * 0.62, -s * 0.12);
      ctx.moveTo(-s * 0.38, -s * 0.02);
      ctx.lineTo(s * 0.02, s * 0.38);
      break;
    case 9: // Capricornus
      ctx.moveTo(-s * 0.65, -s * 0.45);
      ctx.lineTo(-s * 0.28, s * 0.45);
      ctx.lineTo(s * 0.08, -s * 0.32);
      ctx.quadraticCurveTo(s * 0.46, -s * 0.42, s * 0.48, s * 0.02);
      ctx.arc(s * 0.34, s * 0.34, s * 0.24, 0, Math.PI * 1.65);
      break;
    case 10: // Aquarius
      ctx.moveTo(-s * 0.68, -s * 0.24);
      ctx.lineTo(-s * 0.34, -s * 0.46);
      ctx.lineTo(0, -s * 0.18);
      ctx.lineTo(s * 0.34, -s * 0.46);
      ctx.lineTo(s * 0.68, -s * 0.24);
      ctx.moveTo(-s * 0.68, s * 0.3);
      ctx.lineTo(-s * 0.34, s * 0.08);
      ctx.lineTo(0, s * 0.36);
      ctx.lineTo(s * 0.34, s * 0.08);
      ctx.lineTo(s * 0.68, s * 0.3);
      break;
    default: // Pisces
      ctx.moveTo(-s * 0.48, -s * 0.66);
      ctx.quadraticCurveTo(-s * 0.05, 0, -s * 0.48, s * 0.66);
      ctx.moveTo(s * 0.48, -s * 0.66);
      ctx.quadraticCurveTo(s * 0.05, 0, s * 0.48, s * 0.66);
      ctx.moveTo(-s * 0.64, 0);
      ctx.lineTo(s * 0.64, 0);
      break;
  }

  ctx.stroke();
  ctx.restore();
}

function drawStarburst(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number,
  eightPoint = false
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.2, y - r * 0.2);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * 0.2, y + r * 0.2);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * 0.2, y + r * 0.2);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - r * 0.2, y - r * 0.2);
  ctx.closePath();
  ctx.fill();

  if (eightPoint) {
    const diag = r * 0.56;
    ctx.beginPath();
    ctx.moveTo(x - diag, y - diag);
    ctx.lineTo(x, y - r * 0.14);
    ctx.lineTo(x + diag, y - diag);
    ctx.lineTo(x + r * 0.14, y);
    ctx.lineTo(x + diag, y + diag);
    ctx.lineTo(x, y + r * 0.14);
    ctx.lineTo(x - diag, y + diag);
    ctx.lineTo(x - r * 0.14, y);
    ctx.closePath();
    ctx.globalAlpha = alpha * 0.65;
    ctx.fill();
  }
  ctx.restore();
}

function drawArmillaryHalf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  wheelRadius: number,
  rings: ArmillaryRing[],
  half: 'back' | 'front'
) {
  const startA = half === 'back' ? Math.PI : 0;
  const endA = half === 'back' ? Math.PI * 2 : Math.PI;

  for (const ring of rings) {
    const rx = wheelRadius * ring.radiusScale;
    const ry = rx * ring.eccentricity;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ring.tilt);

    // Soft glowing elliptical arc
    ctx.strokeStyle = ring.color;
    ctx.globalAlpha = half === 'front' ? 0.34 : 0.16;
    ctx.lineWidth = half === 'front' ? 1.5 : 1.0;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, startA, endA);
    ctx.stroke();

    // Fine dashed twin track on front half
    if (half === 'front') {
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 0.8;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.97, ry * 0.97, 0, startA, endA);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Orbiting luminous star-bead on this armillary ring
    const normAngle = ((ring.nodeAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const inFront = normAngle >= 0 && normAngle <= Math.PI;
    if ((half === 'front' && inFront) || (half === 'back' && !inFront)) {
      const nx = Math.cos(normAngle) * rx;
      const ny = Math.sin(normAngle) * ry;
      const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, 14);
      glow.addColorStop(0, ring.color);
      glow.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.globalAlpha = half === 'front' ? 0.85 : 0.4;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(nx, ny, 14, 0, Math.PI * 2);
      ctx.fill();

      drawStarburst(ctx, nx, ny, half === 'front' ? 5.5 : 3.5, '#faf6eb', half === 'front' ? 0.95 : 0.55);
    }

    ctx.restore();
  }
}

export function ThemeTypesZodiac() {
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

    let world: ZodiacWorld = createZodiacWorld(
      Math.max(320, window.innerWidth),
      Math.max(240, window.innerHeight)
    );

    const buildStaticAtlas = () => {
      if (!bgCtx || world.width <= 0 || world.height <= 0) return;
      bgCanvas.width = world.width;
      bgCanvas.height = world.height;

      const { width: w, height: h, centerX: cx, centerY: cy, wheelRadius: r } = world;

      // 1. Deep nocturnal royal-cosmos backdrop gradient
      const sky = bgCtx.createLinearGradient(0, 0, w, h);
      sky.addColorStop(0, '#040715');
      sky.addColorStop(0.38, '#0b1335');
      sky.addColorStop(0.72, '#121846');
      sky.addColorStop(1, '#050818');
      bgCtx.fillStyle = sky;
      bgCtx.fillRect(0, 0, w, h);

      // 2. Diagonal Milky Way nebula band (layered sapphire, amethyst, and stardust-gold clouds)
      const nebulaClouds: Array<[number, number, number, string]> = [
        [w * 0.14, h * 0.82, Math.max(w, h) * 0.42, 'rgba(67, 56, 202, 0.24)'],
        [w * 0.36, h * 0.58, Math.max(w, h) * 0.44, 'rgba(79, 70, 229, 0.2)'],
        [w * 0.58, h * 0.38, Math.max(w, h) * 0.46, 'rgba(109, 40, 217, 0.18)'],
        [w * 0.82, h * 0.18, Math.max(w, h) * 0.38, 'rgba(37, 99, 235, 0.22)'],
        [cx, cy, r * 2.1, 'rgba(49, 46, 129, 0.32)'],
        [cx - r * 0.35, cy + r * 0.15, r * 1.4, 'rgba(245, 200, 76, 0.11)'],
        [w * 0.2, h * 0.22, Math.max(w, h) * 0.34, 'rgba(30, 64, 175, 0.22)'],
      ];

      for (const [gx, gy, gr, gc] of nebulaClouds) {
        const rg = bgCtx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        rg.addColorStop(0, gc);
        rg.addColorStop(0.55, gc.replace(/[\d.]+\)$/, '0.06)'));
        rg.addColorStop(1, 'rgba(4, 7, 21, 0)');
        bgCtx.fillStyle = rg;
        bgCtx.fillRect(0, 0, w, h);
      }

      // Milky Way fine stardust ribbon speckles (deterministic pseudo-random so no resize flicker)
      let seed = 1337;
      const nextRand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };
      const dustCount = w < 640 ? 110 : 240;
      for (let i = 0; i < dustCount; i++) {
        const t = nextRand();
        const spread = (nextRand() - 0.5) * Math.min(w, h) * 0.42;
        const dx = t * w + spread * 0.35;
        const dy = h * (0.94 - t * 0.86) + spread * 0.55;
        const dr = 0.4 + nextRand() * 1.05;
        bgCtx.fillStyle =
          i % 4 === 0
            ? 'rgba(253, 224, 71, 0.22)'
            : i % 3 === 0
              ? 'rgba(196, 181, 253, 0.22)'
              : 'rgba(224, 242, 254, 0.2)';
        bgCtx.beginPath();
        bgCtx.arc(dx, dy, dr, 0, Math.PI * 2);
        bgCtx.fill();
      }

      // 3. Celestial atlas coordinate meridian arcs & ecliptic curve
      bgCtx.strokeStyle = 'rgba(245, 200, 76, 0.09)';
      bgCtx.lineWidth = 1;
      for (const scale of [1.58, 2.1, 2.75]) {
        bgCtx.beginPath();
        bgCtx.arc(cx, cy, r * scale, 0, Math.PI * 2);
        bgCtx.stroke();
      }

      bgCtx.strokeStyle = 'rgba(147, 197, 253, 0.1)';
      bgCtx.setLineDash([5, 9]);
      bgCtx.beginPath();
      bgCtx.moveTo(0, h * 0.84);
      bgCtx.quadraticCurveTo(w * 0.45, h * 0.44, w, h * 0.12);
      bgCtx.stroke();
      bgCtx.setLineDash([]);

      // Subtle engraved observatory corner crosshairs
      bgCtx.strokeStyle = 'rgba(245, 200, 76, 0.16)';
      bgCtx.lineWidth = 1;
      const m = 22;
      const len = 18;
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
      canvas.width = w;
      canvas.height = h;
      resizeZodiacWorld(world, w, h);
      buildStaticAtlas();
    };

    const drawFrame = (dt: number) => {
      if (!prefersReducedMotion && dt > 0) {
        stepZodiacWorld(world, dt);
      }

      if (bgCtx) {
        ctx.drawImage(bgCanvas, 0, 0);
      }

      const {
        width: w,
        height: h,
        centerX: cx,
        centerY: cy,
        wheelRadius: R,
        elapsed,
        wheelAngle,
        innerRingAngle,
        auroraPhase,
        pulsePhase,
      } = world;

      const activeIdx = world.activeHouseIndex;
      const activeConst = ZODIAC_CONSTELLATIONS[activeIdx];
      const palette = ELEMENT_PALETTES[activeConst?.element ?? 'IGNIS'];
      const houseProgress = Math.min(1, world.houseTimer / world.houseDuration);

      // 1. Soft Drifting Cosmic Aurora Waves across the sky
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let band = 0; band < 2; band++) {
        const yBase = band === 0 ? h * 0.24 : h * 0.66;
        const grad = ctx.createLinearGradient(0, yBase - 140, w, yBase + 140);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(
          0.3,
          band === 0 ? 'rgba(99, 102, 241, 0.13)' : 'rgba(139, 92, 246, 0.11)'
        );
        grad.addColorStop(0.65, palette.glowRgba.replace(/[\d.]+\)$/, '0.12)'));
        grad.addColorStop(1, 'rgba(245, 200, 76, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        const steps = 10;
        for (let s = 0; s <= steps; s++) {
          const sx = (s / steps) * w;
          const wave =
            Math.sin(s * 0.72 + auroraPhase + band * 2.1) * 42 +
            Math.cos(s * 0.45 - auroraPhase * 0.8) * 22;
          ctx.lineTo(sx, yBase + wave);
        }
        ctx.lineTo(w, yBase + 165);
        ctx.lineTo(0, yBase + 165);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Twinkling deep sky starfield
      for (const s of world.stars) {
        const twinkle = 0.58 + 0.42 * Math.sin(elapsed * s.speed + s.phase);
        const alpha = Math.max(0.16, Math.min(0.98, s.baseAlpha * twinkle));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r >= 1.8) {
          drawStarburst(ctx, s.x, s.y, s.r * 3.4, s.tint, alpha * 0.82);
        }
      }
      ctx.globalAlpha = 1;

      // 3. Rising Stardust Motes
      for (const d of world.stardust) {
        const shimmer = 0.55 + 0.45 * Math.sin(elapsed * 2.4 + d.phase);
        ctx.globalAlpha = d.alpha * shimmer;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 4. Living Background Constellations across left & upper sky
      for (const bgc of world.bgConstellations) {
        const def = ZODIAC_CONSTELLATIONS[bgc.constellationIndex % 12];
        const breath = 0.22 + 0.14 * Math.sin(elapsed * 0.85 + bgc.phase);
        ctx.save();
        ctx.translate(bgc.x, bgc.y);
        ctx.rotate(bgc.rotation + Math.sin(elapsed * 0.25 + bgc.phase) * 0.03);
        ctx.strokeStyle = `rgba(229, 193, 88, ${(breath * 0.72).toFixed(2)})`;
        ctx.lineWidth = 1;
        for (const [ai, bi] of def.edges) {
          const sa = def.stars[ai];
          const sb = def.stars[bi];
          ctx.beginPath();
          ctx.moveTo(sa.x * bgc.scale, sa.y * bgc.scale);
          ctx.lineTo(sb.x * bgc.scale, sb.y * bgc.scale);
          ctx.stroke();
        }
        for (const st of def.stars) {
          drawStarburst(
            ctx,
            st.x * bgc.scale,
            st.y * bgc.scale,
            2.6 + st.mag * 2.4,
            '#fef3c7',
            breath * 1.45
          );
        }
        ctx.restore();
      }

      // 5. Brilliant Shooting Stars with luminous head flare
      for (const m of world.meteors) {
        const ratio = Math.max(0, m.life / m.maxLife);
        const tx = m.x - m.vx * m.length;
        const ty = m.y - m.vy * m.length;
        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * ratio).toFixed(2)})`);
        grad.addColorStop(0.28, m.tint);
        grad.addColorStop(1, 'rgba(245, 200, 76, 0)');
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        drawStarburst(ctx, m.x, m.y, 7 * ratio, '#ffffff', 0.9 * ratio);
        ctx.restore();
      }

      // 6. Elemental Cosmic Aura behind the Grand Astrolabe
      const auraPulse = 1 + 0.05 * Math.sin(elapsed * 1.6);
      const auraGrad = ctx.createRadialGradient(
        cx,
        cy,
        R * 0.15,
        cx,
        cy,
        R * 1.55 * auraPulse
      );
      auraGrad.addColorStop(0, palette.glowRgba);
      auraGrad.addColorStop(0.55, 'rgba(67, 56, 202, 0.14)');
      auraGrad.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.55 * auraPulse, 0, Math.PI * 2);
      ctx.fill();

      // 7. Back-half of 3D-tilted Armillary Gyro-Rings
      drawArmillaryHalf(ctx, cx, cy, R, world.armillaryRings, 'back');

      // 8. Grand Celestial Astrolabe & 12 Zodiac Medallions
      const outerR = R * 1.08;
      const bezelR = R * 1.03;
      const midR = R * 0.84;
      const romanR = R * 0.77;
      const innerR = R * 0.48;
      const sectorSpan = (Math.PI * 2) / 12;
      const activeSectorAngle = wheelAngle + activeIdx * sectorSpan;

      // Active house luminous spotlight cone
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(
        cx,
        cy,
        outerR,
        activeSectorAngle - sectorSpan * 0.5,
        activeSectorAngle + sectorSpan * 0.5
      );
      ctx.closePath();
      const wedgeGrad = ctx.createRadialGradient(cx, cy, innerR * 0.25, cx, cy, outerR);
      wedgeGrad.addColorStop(0, 'rgba(245, 200, 76, 0.04)');
      wedgeGrad.addColorStop(0.65, palette.glowRgba);
      wedgeGrad.addColorStop(1, palette.beamRgba);
      ctx.fillStyle = wedgeGrad;
      ctx.fill();
      ctx.restore();

      // Outer gilded double bezel + subtle inner dial rings
      ctx.strokeStyle = 'rgba(245, 200, 76, 0.58)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(253, 224, 71, 0.25)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(cx, cy, bezelR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(245, 200, 76, 0.42)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, midR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(147, 197, 253, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.stroke();

      // Cardinal astrolabe compass pointers (North, East, South, West)
      ctx.save();
      ctx.translate(cx, cy);
      for (let c = 0; c < 4; c++) {
        ctx.save();
        ctx.rotate((c * Math.PI) / 2);
        ctx.fillStyle = 'rgba(245, 200, 76, 0.65)';
        ctx.beginPath();
        ctx.moveTo(0, -outerR - 11);
        ctx.lineTo(4.5, -outerR + 2);
        ctx.lineTo(-4.5, -outerR + 2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // 72-step engraved degree ticks + 12 house dividers
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(wheelAngle);
      for (let i = 0; i < 72; i++) {
        const ang = (i / 72) * Math.PI * 2;
        const isHouseBound = i % 6 === 0;
        const rStart = isHouseBound ? midR : outerR - R * 0.042;
        ctx.strokeStyle = isHouseBound
          ? 'rgba(245, 200, 76, 0.45)'
          : 'rgba(245, 200, 76, 0.22)';
        ctx.lineWidth = isHouseBound ? 1.25 : 0.8;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * rStart, Math.sin(ang) * rStart);
        ctx.lineTo(Math.cos(ang) * outerR, Math.sin(ang) * outerR);
        ctx.stroke();
      }
      ctx.restore();

      // 12 Roman Numeral House Markers + Sculpted Zodiac Medallions
      const glyphOrbitR = (outerR + midR) * 0.5;
      const glyphSize = Math.max(13, R * 0.095);
      const medR = Math.max(11, R * 0.072);

      ctx.font = `600 ${Math.max(8, Math.round(R * 0.04))}px Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < 12; i++) {
        const ang = wheelAngle + i * sectorSpan;
        const gx = cx + Math.cos(ang) * glyphOrbitR;
        const gy = cy + Math.sin(ang) * glyphOrbitR;
        const rx = cx + Math.cos(ang) * romanR;
        const ry = cy + Math.sin(ang) * romanR;
        const isAct = i === activeIdx;

        // Roman numeral
        ctx.fillStyle = isAct ? palette.primary : 'rgba(203, 213, 225, 0.42)';
        ctx.fillText(ROMAN_HOUSES[i], rx, ry);

        // Medallion backing circle
        ctx.save();
        if (isAct) {
          const mGlow = ctx.createRadialGradient(gx, gy, 0, gx, gy, medR * 2.3);
          mGlow.addColorStop(0, palette.beamRgba);
          mGlow.addColorStop(1, 'rgba(5, 8, 22, 0)');
          ctx.fillStyle = mGlow;
          ctx.beginPath();
          ctx.arc(gx, gy, medR * 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = isAct ? 'rgba(18, 28, 72, 0.92)' : 'rgba(7, 11, 28, 0.72)';
        ctx.strokeStyle = isAct ? palette.primary : 'rgba(245, 200, 76, 0.38)';
        ctx.lineWidth = isAct ? 1.8 : 0.9;
        ctx.beginPath();
        ctx.arc(gx, gy, isAct ? medR * 1.15 : medR * 0.92, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = isAct ? '#ffffff' : 'rgba(245, 200, 76, 0.74)';
        ctx.lineWidth = isAct ? 2.0 : 1.25;
        drawZodiacGlyph(ctx, i, gx, gy, isAct ? glyphSize * 1.12 : glyphSize * 0.94);
      }

      // 9. Counter-rotating Sacred Geometry Mandala (12-point star + lunar phase nodes)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(innerRingAngle);
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.18)';
      ctx.lineWidth = 1;
      for (let tri = 0; tri < 4; tri++) {
        ctx.beginPath();
        for (let v = 0; v < 3; v++) {
          const va = (v / 3) * Math.PI * 2 + (tri * Math.PI) / 6;
          const vx = Math.cos(va) * midR * 0.92;
          const vy = Math.sin(va) * midR * 0.92;
          if (v === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.stroke();
      }
      // 4 subtle lunar node pearls on the inner sacred ring
      for (let n = 0; n < 4; n++) {
        const na = (n * Math.PI) / 2;
        const nx = Math.cos(na) * innerR;
        const ny = Math.sin(na) * innerR;
        ctx.fillStyle = n % 2 === 0 ? '#fde047' : '#e0f2fe';
        ctx.beginPath();
        ctx.arc(nx, ny, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 10. Planetary Orbits, Comet Trails, Geometric Aspects, and Sculpted Planets
      for (const p of world.planets) {
        const pr = p.orbitRatio * R;
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.13)';
        ctx.lineWidth = 0.85;
        ctx.setLineDash([3, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, pr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Geometric planetary aspects with glowing midpoint diamond
      for (const asp of world.aspects) {
        const isGoldAspect = asp.kind === 'trine' || asp.kind === 'conjunction';
        ctx.strokeStyle = isGoldAspect
          ? `rgba(253, 224, 71, ${(0.28 + 0.42 * asp.strength).toFixed(2)})`
          : `rgba(147, 197, 253, ${(0.24 + 0.36 * asp.strength).toFixed(2)})`;
        ctx.lineWidth = isGoldAspect ? 1.45 : 1.05;
        ctx.beginPath();
        ctx.moveTo(asp.x1, asp.y1);
        ctx.lineTo(asp.x2, asp.y2);
        ctx.stroke();

        if (asp.strength > 0.55) {
          const mx = (asp.x1 + asp.x2) * 0.5;
          const my = (asp.y1 + asp.y2) * 0.5;
          drawStarburst(
            ctx,
            mx,
            my,
            4.2 * asp.strength,
            isGoldAspect ? '#fef08a' : '#e0f2fe',
            0.75 * asp.strength
          );
        }
      }

      // Planets with graceful fading orbital light trails
      for (const p of world.planets) {
        const pr = p.orbitRatio * R;
        const dir = p.angularSpeed >= 0 ? 1 : -1;
        const trailSegments = 10;
        const trailSpan = 0.52;
        for (let t = 0; t < trailSegments; t++) {
          const f0 = t / trailSegments;
          const f1 = (t + 1) / trailSegments;
          const a0 = p.angle - dir * f0 * trailSpan;
          const a1 = p.angle - dir * f1 * trailSpan;
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = (1 - f0) * 0.42;
          ctx.lineWidth = Math.max(0.8, p.radius * 0.42 * (1 - f0));
          ctx.beginPath();
          ctx.arc(cx, cy, pr, a0, a1, dir > 0);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        const px = cx + Math.cos(p.angle) * pr;
        const py = cy + Math.sin(p.angle) * pr;

        const halo = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 3.2);
        halo.addColorStop(0, `${p.color}88`);
        halo.addColorStop(0.45, `${p.color}28`);
        halo.addColorStop(1, 'rgba(5, 8, 22, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, p.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();

        if (p.hasRing) {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(-0.35);
          ctx.scale(1, 0.36);
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(0, 0, p.radius * 1.95, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 3D sphere shading
        const sphere = ctx.createRadialGradient(
          px - p.radius * 0.35,
          py - p.radius * 0.35,
          p.radius * 0.1,
          px,
          py,
          p.radius
        );
        sphere.addColorStop(0, '#ffffff');
        sphere.addColorStop(0.45, p.color);
        sphere.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = sphere;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (p.id === 'sol') {
          drawStarburst(
            ctx,
            px,
            py,
            p.radius * (2.1 + 0.25 * Math.sin(elapsed * 3.2)),
            '#fef08a',
            0.65,
            true
          );
        }
      }

      // 11. Active Zodiac Constellation Heart (dual-pass bloom + traveling starlight pulses)
      const constScale = innerR * 0.82;
      const traceProgress = prefersReducedMotion
        ? 1
        : Math.min(1, houseProgress * 2.5);
      const fadeEnvelope = prefersReducedMotion
        ? 1
        : houseProgress < 0.08
          ? houseProgress / 0.08
          : houseProgress > 0.88
            ? (1 - houseProgress) / 0.12
            : 1;

      if (activeConst && fadeEnvelope > 0.02) {
        ctx.save();
        ctx.globalAlpha = fadeEnvelope;

        const edgeCount = activeConst.edges.length;
        const drawnEdges = traceProgress * edgeCount;

        for (let eIdx = 0; eIdx < edgeCount; eIdx++) {
          const [aIdx, bIdx] = activeConst.edges[eIdx];
          const sa = activeConst.stars[aIdx];
          const sb = activeConst.stars[bIdx];
          const segT = Math.max(0, Math.min(1, drawnEdges - eIdx));
          if (segT <= 0) continue;

          const ax = cx + sa.x * constScale;
          const ay = cy + sa.y * constScale;
          const bx = cx + sb.x * constScale;
          const by = cy + sb.y * constScale;
          const ex = ax + (bx - ax) * segT;
          const ey = ay + (by - ay) * segT;

          // Outer luminous bloom filament
          ctx.strokeStyle = palette.beamRgba;
          ctx.lineWidth = 5.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          // Crisp inner starlight filament
          ctx.strokeStyle = '#fef9c3';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          // Traveling starlight energy bead once edge is traced
          if (segT >= 0.99 && !prefersReducedMotion) {
            const pPos = (pulsePhase + eIdx * 0.23) % 1;
            const lx = ax + (bx - ax) * pPos;
            const ly = ay + (by - ay) * pPos;
            drawStarburst(ctx, lx, ly, 4.4, '#ffffff', 0.95 * fadeEnvelope);
          }
        }

        // High-magnitude constellation stars with 8-point diffraction spikes
        for (const st of activeConst.stars) {
          const sx = cx + st.x * constScale;
          const sy = cy + st.y * constScale;
          const pulse = 0.86 + 0.16 * Math.sin(elapsed * 3.8 + st.x * 5);
          const starGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 15 * st.mag);
          starGlow.addColorStop(0, palette.beamRgba);
          starGlow.addColorStop(1, 'rgba(5, 8, 22, 0)');
          ctx.fillStyle = starGlow;
          ctx.beginPath();
          ctx.arc(sx, sy, 15 * st.mag, 0, Math.PI * 2);
          ctx.fill();

          drawStarburst(
            ctx,
            sx,
            sy,
            (5.2 + st.mag * 4.8) * pulse,
            '#ffffff',
            fadeEnvelope,
            st.mag >= 0.85
          );
        }

        // Engraved Celestial Nameplate below the astrolabe
        const labelY = cy + outerR + Math.max(22, R * 0.125);
        const labelText = `✦  ${activeConst.name} · ${activeConst.element}  ✦`;
        ctx.font = `700 ${Math.max(11, Math.round(R * 0.062))}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = palette.primary;
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#faf6eb';
        ctx.fillText(labelText, cx, labelY);
        ctx.shadowBlur = 0;

        ctx.restore();
      }

      // 12. Front-half of 3D-tilted Armillary Gyro-Rings (true depth pass)
      drawArmillaryHalf(ctx, cx, cy, R, world.armillaryRings, 'front');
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
      data-testid="zodiac-bg-canvas"
      className="tb-zodiac-canvas"
      aria-hidden="true"
    />
  );
}
