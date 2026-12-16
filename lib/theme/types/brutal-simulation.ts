export type BrutalShapeKind =
  | 'starburst'
  | 'block'
  | 'donut'
  | 'triangle'
  | 'bolt'
  | 'cross';

export type BrutalPattern = 'solid' | 'dots' | 'stripes';

export interface BrutalKineticShape {
  id: number;
  kind: BrutalShapeKind;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  size: number;
  angle: number;
  angularVel: number;
  bobAmpX: number;
  bobAmpY: number;
  bobSpeed: number;
  phase: number;
  popPhase: number;
  popSpeed: number;
  fill: string;
  pattern: BrutalPattern;
  shadowOffset: number;
}

export interface BrutalRibbon {
  x: number;
  y: number;
  width: number;
  amplitude: number;
  wavelength: number;
  angle: number;
  phase: number;
  speed: number;
  color: string;
}

export interface BrutalSpark {
  x: number;
  y: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  isSquare: boolean;
  fill: string;
}

export interface BrutalWorld {
  width: number;
  height: number;
  narrow: boolean;
  elapsed: number;
  stripeOffset: number;
  shapes: BrutalKineticShape[];
  ribbons: BrutalRibbon[];
  sparks: BrutalSpark[];
}

export const BRUTAL_PALETTE = ['#ffd23f', '#ff6b35', '#2ec4b6', '#ffffff'] as const;

interface ShapeAnchor {
  rx: number;
  ry: number;
  kind: BrutalShapeKind;
  sizeScale: number;
  fill: string;
  pattern: BrutalPattern;
}

const DESKTOP_ANCHORS: ShapeAnchor[] = [
  { rx: 0.08, ry: 0.16, kind: 'starburst', sizeScale: 1.15, fill: '#ffd23f', pattern: 'solid' },
  { rx: 0.92, ry: 0.18, kind: 'block', sizeScale: 1.05, fill: '#2ec4b6', pattern: 'dots' },
  { rx: 0.06, ry: 0.52, kind: 'donut', sizeScale: 0.95, fill: '#ff6b35', pattern: 'solid' },
  { rx: 0.94, ry: 0.54, kind: 'starburst', sizeScale: 1.05, fill: '#ff6b35', pattern: 'solid' },
  { rx: 0.11, ry: 0.85, kind: 'block', sizeScale: 1.1, fill: '#ffffff', pattern: 'stripes' },
  { rx: 0.88, ry: 0.84, kind: 'triangle', sizeScale: 1.05, fill: '#ffd23f', pattern: 'dots' },
  { rx: 0.21, ry: 0.11, kind: 'cross', sizeScale: 0.72, fill: '#2ec4b6', pattern: 'solid' },
  { rx: 0.79, ry: 0.11, kind: 'bolt', sizeScale: 0.85, fill: '#ffd23f', pattern: 'solid' },
  { rx: 0.23, ry: 0.9, kind: 'triangle', sizeScale: 0.78, fill: '#2ec4b6', pattern: 'solid' },
  { rx: 0.76, ry: 0.91, kind: 'donut', sizeScale: 0.82, fill: '#ffffff', pattern: 'solid' },
  { rx: 0.04, ry: 0.34, kind: 'bolt', sizeScale: 0.75, fill: '#ffd23f', pattern: 'solid' },
  { rx: 0.95, ry: 0.36, kind: 'cross', sizeScale: 0.76, fill: '#111111', pattern: 'solid' },
];

const MOBILE_ANCHORS: ShapeAnchor[] = [
  { rx: 0.11, ry: 0.13, kind: 'starburst', sizeScale: 0.95, fill: '#ffd23f', pattern: 'solid' },
  { rx: 0.89, ry: 0.14, kind: 'block', sizeScale: 0.85, fill: '#2ec4b6', pattern: 'dots' },
  { rx: 0.08, ry: 0.87, kind: 'triangle', sizeScale: 0.9, fill: '#ff6b35', pattern: 'solid' },
  { rx: 0.9, ry: 0.86, kind: 'donut', sizeScale: 0.88, fill: '#ffd23f', pattern: 'solid' },
  { rx: 0.93, ry: 0.48, kind: 'cross', sizeScale: 0.7, fill: '#2ec4b6', pattern: 'solid' },
  { rx: 0.07, ry: 0.5, kind: 'bolt', sizeScale: 0.72, fill: '#ff6b35', pattern: 'solid' },
];

function createShapes(
  width: number,
  height: number,
  rng: () => number
): BrutalKineticShape[] {
  const narrow = width < 640;
  const anchors = narrow ? MOBILE_ANCHORS : DESKTOP_ANCHORS;
  const baseUnit = narrow
    ? Math.max(22, Math.min(width, height) * 0.068)
    : Math.max(30, Math.min(width, height) * 0.056);

  return anchors.map((anchor, idx) => {
    const bx = anchor.rx * width;
    const by = anchor.ry * height;
    const spinDir = idx % 2 === 0 ? 1 : -1;
    const angularSpeed =
      anchor.kind === 'starburst'
        ? 0.34 * spinDir
        : anchor.kind === 'cross'
          ? 0.28 * spinDir
          : (0.08 + rng() * 0.12) * spinDir;

    return {
      id: idx,
      kind: anchor.kind,
      baseX: bx,
      baseY: by,
      x: bx,
      y: by,
      size: baseUnit * anchor.sizeScale,
      angle: (rng() - 0.5) * 0.9,
      angularVel: angularSpeed,
      bobAmpX: 5 + rng() * 8,
      bobAmpY: 8 + rng() * 11,
      bobSpeed: 0.75 + rng() * 0.65,
      phase: rng() * Math.PI * 2,
      popPhase: rng() * Math.PI * 2,
      popSpeed: 1.1 + rng() * 0.8,
      fill: anchor.fill,
      pattern: anchor.pattern,
      shadowOffset: narrow ? 4 : 6,
    };
  });
}

function createRibbons(width: number, height: number): BrutalRibbon[] {
  const narrow = width < 640;
  if (narrow) {
    return [
      {
        x: width * 0.03,
        y: height * 0.28,
        width: width * 0.24,
        amplitude: 8,
        wavelength: 24,
        angle: -0.22,
        phase: 0,
        speed: 2.2,
        color: '#ff6b35',
      },
      {
        x: width * 0.74,
        y: height * 0.72,
        width: width * 0.24,
        amplitude: 8,
        wavelength: 24,
        angle: 0.2,
        phase: 1.6,
        speed: -2.0,
        color: '#2ec4b6',
      },
    ];
  }

  return [
    {
      x: width * 0.02,
      y: height * 0.68,
      width: Math.min(180, width * 0.14),
      amplitude: 11,
      wavelength: 30,
      angle: -0.28,
      phase: 0,
      speed: 2.4,
      color: '#ff6b35',
    },
    {
      x: width * 0.84,
      y: height * 0.3,
      width: Math.min(180, width * 0.14),
      amplitude: 11,
      wavelength: 30,
      angle: 0.24,
      phase: 1.8,
      speed: -2.2,
      color: '#2ec4b6',
    },
    {
      x: width * 0.83,
      y: height * 0.69,
      width: Math.min(150, width * 0.12),
      amplitude: 9,
      wavelength: 26,
      angle: -0.18,
      phase: 3.1,
      speed: 1.9,
      color: '#ffd23f',
    },
  ];
}

function createSparks(
  width: number,
  height: number,
  rng: () => number
): BrutalSpark[] {
  const count = width < 640 ? 12 : 24;
  return Array.from({ length: count }, (_, i) => {
    // Keep sparks mostly in the outer 24% left/right strips for slide clarity
    const leftSide = i % 2 === 0;
    const marginFrac = 0.02 + rng() * 0.2;
    const x = leftSide ? width * marginFrac : width * (1 - marginFrac);
    return {
      x,
      y: rng() * height,
      vy: -(12 + rng() * 18),
      size: 4 + rng() * 5,
      angle: rng() * Math.PI * 2,
      spin: (i % 2 === 0 ? 1 : -1) * (0.6 + rng() * 1.1),
      isSquare: i % 3 !== 0,
      fill: BRUTAL_PALETTE[i % BRUTAL_PALETTE.length],
    };
  });
}

export function createBrutalWorld(
  width: number,
  height: number,
  rng: () => number = Math.random
): BrutalWorld {
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  return {
    width: safeW,
    height: safeH,
    narrow: safeW < 640,
    elapsed: 0,
    stripeOffset: 0,
    shapes: createShapes(safeW, safeH, rng),
    ribbons: createRibbons(safeW, safeH),
    sparks: createSparks(safeW, safeH, rng),
  };
}

export function resizeBrutalWorld(
  world: BrutalWorld,
  width: number,
  height: number,
  rng: () => number = Math.random
) {
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  world.width = safeW;
  world.height = safeH;
  world.narrow = safeW < 640;
  world.shapes = createShapes(safeW, safeH, rng);
  world.ribbons = createRibbons(safeW, safeH);
  world.sparks = createSparks(safeW, safeH, rng);
}

export function stepBrutalWorld(
  world: BrutalWorld,
  dt: number,
  rng: () => number = Math.random
) {
  if (dt <= 0) return;
  const clampedDt = Math.min(0.08, dt);
  world.elapsed += clampedDt;
  world.stripeOffset = (world.stripeOffset + 26 * clampedDt) % 28;

  for (const s of world.shapes) {
    s.angle = (s.angle + s.angularVel * clampedDt) % (Math.PI * 2);
    s.popPhase = (s.popPhase + s.popSpeed * clampedDt) % (Math.PI * 2);
    s.x = s.baseX + Math.cos(world.elapsed * s.bobSpeed * 0.7 + s.phase) * s.bobAmpX;
    s.y = s.baseY + Math.sin(world.elapsed * s.bobSpeed + s.phase) * s.bobAmpY;
  }

  for (const r of world.ribbons) {
    r.phase = (r.phase + r.speed * clampedDt) % (Math.PI * 2);
  }

  for (const sp of world.sparks) {
    sp.y += sp.vy * clampedDt;
    sp.angle = (sp.angle + sp.spin * clampedDt) % (Math.PI * 2);
    if (sp.y < -14) {
      sp.y = world.height + 12;
      const leftSide = rng() < 0.5;
      const marginFrac = 0.02 + rng() * 0.2;
      sp.x = leftSide ? world.width * marginFrac : world.width * (1 - marginFrac);
    }
  }
}
