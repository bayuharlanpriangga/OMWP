'use client';

import React from 'react';
import {
  createBrutalWorld,
  resizeBrutalWorld,
  stepBrutalWorld,
  type BrutalKineticShape,
  type BrutalRibbon,
  type BrutalWorld,
} from '@/lib/theme/types/brutal-simulation';

const INK = '#111111';

function traceShapePath(ctx: CanvasRenderingContext2D, shape: BrutalKineticShape) {
  const s = shape.size;
  ctx.beginPath();

  switch (shape.kind) {
    case 'starburst': {
      const spikes = 10;
      const outer = s * 0.92;
      const inner = s * 0.48;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const a = (i / (spikes * 2)) * Math.PI * 2;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    }
    case 'block': {
      const w = s * 1.32;
      const h = s * 0.96;
      const r = Math.min(10, s * 0.22);
      ctx.roundRect(-w / 2, -h / 2, w, h, r);
      break;
    }
    case 'donut': {
      ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2);
      break;
    }
    case 'triangle': {
      const r = s * 0.85;
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    }
    case 'bolt': {
      const k = s * 0.72;
      ctx.moveTo(k * 0.14, -k);
      ctx.lineTo(-k * 0.58, k * 0.1);
      ctx.lineTo(-k * 0.04, k * 0.1);
      ctx.lineTo(-k * 0.24, k);
      ctx.lineTo(k * 0.58, -k * 0.12);
      ctx.lineTo(k * 0.04, -k * 0.12);
      ctx.closePath();
      break;
    }
    case 'cross': {
      const arm = s * 0.74;
      const thick = s * 0.28;
      ctx.moveTo(-thick, -arm);
      ctx.lineTo(thick, -arm);
      ctx.lineTo(thick, -thick);
      ctx.lineTo(arm, -thick);
      ctx.lineTo(arm, thick);
      ctx.lineTo(thick, thick);
      ctx.lineTo(thick, arm);
      ctx.lineTo(-thick, arm);
      ctx.lineTo(-thick, thick);
      ctx.lineTo(-arm, thick);
      ctx.lineTo(-arm, -thick);
      ctx.lineTo(-thick, -thick);
      ctx.closePath();
      break;
    }
  }
}

function drawKineticShape(
  ctx: CanvasRenderingContext2D,
  shape: BrutalKineticShape,
  reducedMotion: boolean
) {
  const popWave = reducedMotion ? 0 : Math.pow(Math.max(0, Math.sin(shape.popPhase)), 6);
  const scale = 1 + popWave * 0.09;
  const off = shape.shadowOffset;

  ctx.save();
  ctx.translate(shape.x, shape.y);
  ctx.scale(scale, scale);

  // 1. Crisp hard offset neo-brutalist ink shadow (not rotated offset — true top-left light source)
  ctx.save();
  ctx.translate(off, off);
  ctx.rotate(shape.angle);
  traceShapePath(ctx, shape);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();

  // 2. Main shape fill + optional graphic halftone/stripe pattern
  ctx.save();
  ctx.rotate(shape.angle);
  traceShapePath(ctx, shape);
  ctx.fillStyle = shape.fill;
  ctx.fill();

  if (shape.pattern !== 'solid') {
    ctx.save();
    ctx.clip();
    if (shape.pattern === 'dots') {
      ctx.fillStyle = 'rgba(17, 17, 17, 0.22)';
      const step = 9;
      for (let px = -shape.size; px <= shape.size; px += step) {
        for (let py = -shape.size; py <= shape.size; py += step) {
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (shape.pattern === 'stripes') {
      ctx.strokeStyle = 'rgba(17, 17, 17, 0.22)';
      ctx.lineWidth = 3;
      for (let d = -shape.size * 2; d <= shape.size * 2; d += 11) {
        ctx.beginPath();
        ctx.moveTo(d, -shape.size);
        ctx.lineTo(d + shape.size, shape.size);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Thick black ink outline
  traceShapePath(ctx, shape);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Donut inner punch-out ring with cream core + ink border
  if (shape.kind === 'donut') {
    ctx.beginPath();
    ctx.arc(0, 0, shape.size * 0.29, 0, Math.PI * 2);
    ctx.fillStyle = '#fff4d6';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  // Starburst inner pop ring
  if (shape.kind === 'starburst') {
    ctx.beginPath();
    ctx.arc(0, 0, shape.size * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

function drawKineticRibbon(ctx: CanvasRenderingContext2D, ribbon: BrutalRibbon) {
  ctx.save();
  ctx.translate(ribbon.x, ribbon.y);
  ctx.rotate(ribbon.angle);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const steps = 18;
  const traceWave = (offsetX: number, offsetY: number) => {
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const px = (i / steps) * ribbon.width;
      const py =
        Math.sin((px / ribbon.wavelength) * Math.PI * 2 + ribbon.phase) *
        ribbon.amplitude;
      if (i === 0) ctx.moveTo(px + offsetX, py + offsetY);
      else ctx.lineTo(px + offsetX, py + offsetY);
    }
  };

  // Hard offset shadow stroke
  traceWave(4, 4);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 9;
  ctx.stroke();

  // Outer ink border stroke
  traceWave(0, 0);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 9;
  ctx.stroke();

  // Inner vibrant ribbon fill
  traceWave(0, 0);
  ctx.strokeStyle = ribbon.color;
  ctx.lineWidth = 4.6;
  ctx.stroke();

  ctx.restore();
}

function drawCornerStripes(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  stripeOffset: number,
  narrow: boolean
) {
  const barW = narrow ? 110 : 185;
  const barH = narrow ? 14 : 18;
  const step = 14;

  const drawBar = (x: number, y: number, bg: string) => {
    ctx.save();
    // Hard offset shadow
    ctx.fillStyle = INK;
    ctx.fillRect(x + 4, y + 4, barW, barH);

    // Clipped scrolling diagonal stripes
    ctx.beginPath();
    ctx.rect(x, y, barW, barH);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = INK;
    for (let sx = -barH - step * 2; sx < barW + barH + step * 2; sx += step * 2) {
      const px = x + sx + (stripeOffset % (step * 2));
      ctx.beginPath();
      ctx.moveTo(px, y + barH);
      ctx.lineTo(px + step, y + barH);
      ctx.lineTo(px + step + barH, y);
      ctx.lineTo(px + barH, y);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(x, y, barW, barH);
    ctx.restore();
  };

  // Top-left & bottom-right animated hazard/graphic accent strips tucked in margins
  drawBar(18, narrow ? 58 : 74, '#ffd23f');
  drawBar(w - barW - 18, h - (narrow ? 74 : 92), '#2ec4b6');
}

export function ThemeTypesBrutal() {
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

    let world: BrutalWorld = createBrutalWorld(
      Math.max(320, window.innerWidth),
      Math.max(240, window.innerHeight)
    );

    const buildStaticPaper = () => {
      if (!bgCtx || world.width <= 0 || world.height <= 0) return;
      bgCanvas.width = world.width;
      bgCanvas.height = world.height;

      const { width: w, height: h } = world;

      // 1. Warm Neo-Brutalist cream paper base
      bgCtx.fillStyle = '#fff4d6';
      bgCtx.fillRect(0, 0, w, h);

      // 2. Crisp architectural dot-grid
      const spacing = w < 640 ? 24 : 28;
      bgCtx.fillStyle = 'rgba(17, 17, 17, 0.14)';
      for (let gx = spacing / 2; gx < w; gx += spacing) {
        for (let gy = spacing / 2; gy < h; gy += spacing) {
          bgCtx.beginPath();
          bgCtx.arc(gx, gy, 1.35, 0, Math.PI * 2);
          bgCtx.fill();
        }
      }

      // 3. Subtle graphic poster framing lines & printmaker registration marks
      bgCtx.strokeStyle = 'rgba(17, 17, 17, 0.12)';
      bgCtx.lineWidth = 1.5;
      bgCtx.strokeRect(12, 12, w - 24, h - 24);

      const marks: Array<[number, number]> = [
        [28, 28],
        [w - 28, 28],
        [28, h - 28],
        [w - 28, h - 28],
      ];
      bgCtx.strokeStyle = 'rgba(17, 17, 17, 0.28)';
      bgCtx.lineWidth = 1.8;
      for (const [mx, my] of marks) {
        bgCtx.beginPath();
        bgCtx.moveTo(mx - 7, my);
        bgCtx.lineTo(mx + 7, my);
        bgCtx.moveTo(mx, my - 7);
        bgCtx.lineTo(mx, my + 7);
        bgCtx.stroke();
      }
    };

    const handleResize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      canvas.width = w;
      canvas.height = h;
      resizeBrutalWorld(world, w, h);
      buildStaticPaper();
    };

    const drawFrame = (dt: number) => {
      if (!prefersReducedMotion && dt > 0) {
        stepBrutalWorld(world, dt);
      }

      if (bgCtx) {
        ctx.drawImage(bgCanvas, 0, 0);
      }

      // 1. Floating bold neo-brutalist margin confetti/sparks
      for (const sp of world.sparks) {
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.angle);
        ctx.fillStyle = sp.fill;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        if (sp.isSquare) {
          ctx.fillRect(-sp.size / 2, -sp.size / 2, sp.size, sp.size);
          ctx.strokeRect(-sp.size / 2, -sp.size / 2, sp.size, sp.size);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, sp.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Kinetic striped ticker bars tucked at margins
      drawCornerStripes(ctx, world.width, world.height, world.stripeOffset, world.narrow);

      // 3. Undulating thick-stroked zigzag/wave ribbons
      for (const r of world.ribbons) {
        drawKineticRibbon(ctx, r);
      }

      // 4. Perimeter-framed kinetic pop shapes with hard offset shadows
      for (const shape of world.shapes) {
        drawKineticShape(ctx, shape, prefersReducedMotion);
      }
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
      data-testid="brutal-bg-canvas"
      className="tb-brutal-canvas"
      aria-hidden="true"
    />
  );
}
