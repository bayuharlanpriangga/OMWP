export type ZodiacElement = 'IGNIS' | 'TERRA' | 'AER' | 'AQUA';

export interface ZodiacElementPalette {
  primary: string;
  secondary: string;
  glowRgba: string;
  beamRgba: string;
  starTint: string;
}

export const ELEMENT_PALETTES: Record<ZodiacElement, ZodiacElementPalette> = {
  IGNIS: {
    primary: '#fde047',
    secondary: '#fb923c',
    glowRgba: 'rgba(251, 146, 60, 0.28)',
    beamRgba: 'rgba(253, 224, 71, 0.34)',
    starTint: '#fef08a',
  },
  TERRA: {
    primary: '#f5c84c',
    secondary: '#34d399',
    glowRgba: 'rgba(52, 211, 153, 0.24)',
    beamRgba: 'rgba(245, 200, 76, 0.3)',
    starTint: '#d1fae5',
  },
  AER: {
    primary: '#93c5fd',
    secondary: '#c084fc',
    glowRgba: 'rgba(139, 92, 246, 0.28)',
    beamRgba: 'rgba(147, 197, 253, 0.32)',
    starTint: '#e0f2fe',
  },
  AQUA: {
    primary: '#67e8f9',
    secondary: '#a78bfa',
    glowRgba: 'rgba(56, 189, 248, 0.28)',
    beamRgba: 'rgba(103, 232, 249, 0.32)',
    starTint: '#cffafe',
  },
};

export interface ZodiacStarPoint {
  x: number; // Normalized [-1, 1] local constellation coordinate
  y: number;
  mag: number; // Brightness weight [0.4, 1]
}

export interface ZodiacConstellationDef {
  id: string;
  name: string;
  element: ZodiacElement;
  symbol: string;
  stars: ZodiacStarPoint[];
  edges: Array<[number, number]>;
}

export interface SkyStar {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tint: string;
}

export interface StardustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  color: string;
}

export interface ArmillaryRing {
  tilt: number; // In-plane rotation angle (rad)
  eccentricity: number; // Vertical squash factor (0.18..0.48)
  radiusScale: number; // Multiplier on wheelRadius
  phase: number; // Ring tick rotation
  speed: number; // Ring spin rad/s
  nodeAngle: number; // Orbiting star bead angle
  nodeSpeed: number; // Bead speed rad/s
  color: string;
}

export interface BackgroundConstellation {
  constellationIndex: number;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  phase: number;
}

export interface PlanetBody {
  id: string;
  name: string;
  orbitRatio: number; // Fraction of wheelRadius
  angle: number;
  angularSpeed: number; // rad/s
  radius: number;
  color: string;
  hasRing?: boolean;
}

export interface CelestialAspect {
  planetA: string;
  planetB: string;
  kind: 'conjunction' | 'sextile' | 'trine';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  strength: number; // 0..1
}

export interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
  tint: string;
}

export interface ZodiacWorld {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  wheelRadius: number;
  elapsed: number;
  wheelAngle: number;
  innerRingAngle: number;
  auroraPhase: number;
  pulsePhase: number;
  activeHouseIndex: number;
  houseTimer: number;
  houseDuration: number;
  stars: SkyStar[];
  stardust: StardustMote[];
  armillaryRings: ArmillaryRing[];
  bgConstellations: BackgroundConstellation[];
  planets: PlanetBody[];
  aspects: CelestialAspect[];
  meteors: ShootingStar[];
}

export const ZODIAC_CONSTELLATIONS: ZodiacConstellationDef[] = [
  {
    id: 'aries',
    name: 'ARIES',
    element: 'IGNIS',
    symbol: '♈',
    stars: [
      { x: -0.62, y: -0.22, mag: 0.95 },
      { x: -0.1, y: -0.05, mag: 0.85 },
      { x: 0.38, y: 0.14, mag: 0.72 },
      { x: 0.62, y: 0.34, mag: 0.62 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  {
    id: 'taurus',
    name: 'TAURUS',
    element: 'TERRA',
    symbol: '♉',
    stars: [
      { x: -0.68, y: -0.45, mag: 0.72 },
      { x: -0.15, y: -0.08, mag: 0.98 }, // Aldebaran
      { x: -0.24, y: 0.22, mag: 0.68 },
      { x: 0.08, y: 0.26, mag: 0.7 },
      { x: 0.56, y: -0.35, mag: 0.82 },
      { x: 0.68, y: 0.16, mag: 0.75 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 1],
      [1, 4],
      [3, 5],
    ],
  },
  {
    id: 'gemini',
    name: 'GEMINI',
    element: 'AER',
    symbol: '♊',
    stars: [
      { x: -0.36, y: -0.64, mag: 0.96 }, // Castor
      { x: 0.32, y: -0.58, mag: 0.98 }, // Pollux
      { x: -0.28, y: -0.1, mag: 0.75 },
      { x: 0.26, y: -0.04, mag: 0.78 },
      { x: -0.42, y: 0.52, mag: 0.74 },
      { x: 0.36, y: 0.58, mag: 0.76 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [2, 4],
      [1, 3],
      [3, 5],
      [2, 3],
    ],
  },
  {
    id: 'cancer',
    name: 'CANCER',
    element: 'AQUA',
    symbol: '♋',
    stars: [
      { x: -0.05, y: -0.62, mag: 0.72 },
      { x: 0.02, y: -0.04, mag: 0.88 },
      { x: -0.44, y: 0.48, mag: 0.74 },
      { x: 0.46, y: 0.44, mag: 0.76 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
    ],
  },
  {
    id: 'leo',
    name: 'LEO',
    element: 'IGNIS',
    symbol: '♌',
    stars: [
      { x: -0.45, y: -0.58, mag: 0.72 },
      { x: -0.64, y: -0.28, mag: 0.8 },
      { x: -0.42, y: -0.04, mag: 0.84 },
      { x: -0.38, y: 0.42, mag: 1.0 }, // Regulus
      { x: 0.28, y: 0.34, mag: 0.78 },
      { x: 0.34, y: -0.06, mag: 0.82 },
      { x: 0.7, y: 0.14, mag: 0.92 }, // Denebola
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 2],
      [5, 6],
      [4, 6],
    ],
  },
  {
    id: 'virgo',
    name: 'VIRGO',
    element: 'TERRA',
    symbol: '♍',
    stars: [
      { x: -0.6, y: -0.24, mag: 0.74 },
      { x: -0.18, y: -0.14, mag: 0.82 },
      { x: 0.18, y: -0.46, mag: 0.76 },
      { x: 0.18, y: 0.14, mag: 0.85 },
      { x: -0.24, y: 0.56, mag: 1.0 }, // Spica
      { x: 0.62, y: 0.28, mag: 0.72 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
      [3, 5],
    ],
  },
  {
    id: 'libra',
    name: 'LIBRA',
    element: 'AER',
    symbol: '♎',
    stars: [
      { x: 0.0, y: -0.58, mag: 0.92 },
      { x: -0.52, y: -0.04, mag: 0.88 },
      { x: 0.52, y: -0.04, mag: 0.84 },
      { x: -0.36, y: 0.54, mag: 0.72 },
      { x: 0.38, y: 0.52, mag: 0.74 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
    ],
  },
  {
    id: 'scorpius',
    name: 'SCORPIUS',
    element: 'AQUA',
    symbol: '♏',
    stars: [
      { x: -0.58, y: -0.46, mag: 0.82 },
      { x: -0.44, y: -0.16, mag: 0.78 },
      { x: -0.2, y: -0.22, mag: 1.0 }, // Antares
      { x: -0.02, y: 0.12, mag: 0.76 },
      { x: 0.14, y: 0.52, mag: 0.74 },
      { x: 0.48, y: 0.54, mag: 0.82 },
      { x: 0.58, y: 0.24, mag: 0.86 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    id: 'sagittarius',
    name: 'SAGITTARIUS',
    element: 'IGNIS',
    symbol: '♐',
    stars: [
      { x: -0.46, y: -0.14, mag: 0.84 },
      { x: -0.04, y: -0.54, mag: 0.88 },
      { x: 0.04, y: -0.06, mag: 0.92 },
      { x: 0.48, y: -0.22, mag: 0.8 },
      { x: 0.42, y: 0.34, mag: 0.82 },
      { x: -0.22, y: 0.42, mag: 0.76 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 2],
    ],
  },
  {
    id: 'capricornus',
    name: 'CAPRICORNUS',
    element: 'TERRA',
    symbol: '♑',
    stars: [
      { x: -0.62, y: -0.32, mag: 0.88 },
      { x: -0.04, y: -0.18, mag: 0.76 },
      { x: 0.6, y: -0.36, mag: 0.9 },
      { x: 0.28, y: 0.22, mag: 0.8 },
      { x: -0.16, y: 0.44, mag: 0.78 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  {
    id: 'aquarius',
    name: 'AQUARIUS',
    element: 'AER',
    symbol: '♒',
    stars: [
      { x: -0.54, y: -0.34, mag: 0.85 },
      { x: -0.18, y: -0.46, mag: 0.88 },
      { x: 0.14, y: -0.1, mag: 0.8 },
      { x: 0.56, y: -0.18, mag: 0.76 },
      { x: -0.12, y: 0.36, mag: 0.74 },
      { x: 0.42, y: 0.48, mag: 0.82 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
      [4, 5],
    ],
  },
  {
    id: 'pisces',
    name: 'PISCES',
    element: 'AQUA',
    symbol: '♓',
    stars: [
      { x: -0.56, y: -0.42, mag: 0.78 },
      { x: -0.32, y: -0.02, mag: 0.74 },
      { x: -0.06, y: 0.48, mag: 0.9 }, // Alrescha vertex
      { x: 0.34, y: 0.16, mag: 0.76 },
      { x: 0.58, y: -0.24, mag: 0.84 },
      { x: 0.42, y: -0.44, mag: 0.76 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 3],
    ],
  },
];

export function getZodiacLayout(width: number, height: number) {
  const narrow = width < 640;
  const centerX = narrow ? width * 0.5 : width * 0.72;
  const centerY = narrow ? height * 0.46 : height * 0.47;
  const wheelRadius = narrow
    ? Math.max(132, Math.min(width * 0.41, height * 0.27))
    : Math.max(210, Math.min(width * 0.29, height * 0.41));
  return { narrow, centerX, centerY, wheelRadius };
}

function createStarfield(
  width: number,
  height: number,
  rng: () => number
): SkyStar[] {
  const count = width < 640 ? 95 : 170;
  const tints = ['#faf6eb', '#fde047', '#cbd5e1', '#fef3c7', '#93c5fd', '#c4b5fd'];
  return Array.from({ length: count }, (_, i) => ({
    x: rng() * width,
    y: rng() * height,
    r: i % 10 === 0 ? 2.1 : i % 3 === 0 ? 1.35 : 0.8,
    baseAlpha: 0.38 + rng() * 0.58,
    phase: rng() * Math.PI * 2,
    speed: 0.9 + rng() * 2.1,
    tint: tints[i % tints.length],
  }));
}

function createStardust(
  width: number,
  height: number,
  rng: () => number
): StardustMote[] {
  const count = width < 640 ? 22 : 42;
  const colors = ['#fde047', '#f5c84c', '#93c5fd', '#c4b5fd', '#fef3c7'];
  return Array.from({ length: count }, (_, i) => ({
    x: rng() * width,
    y: rng() * height,
    vx: (rng() - 0.5) * 6,
    vy: -(7 + rng() * 14),
    r: 1.0 + rng() * 1.9,
    alpha: 0.25 + rng() * 0.5,
    phase: rng() * Math.PI * 2,
    color: colors[i % colors.length],
  }));
}

function createArmillaryRings(rng: () => number): ArmillaryRing[] {
  return [
    {
      tilt: -0.42,
      eccentricity: 0.28,
      radiusScale: 1.24,
      phase: rng() * Math.PI * 2,
      speed: 0.08,
      nodeAngle: rng() * Math.PI * 2,
      nodeSpeed: 0.42,
      color: '#f5c84c',
    },
    {
      tilt: 0.54,
      eccentricity: 0.34,
      radiusScale: 1.34,
      phase: rng() * Math.PI * 2,
      speed: -0.065,
      nodeAngle: rng() * Math.PI * 2,
      nodeSpeed: -0.34,
      color: '#93c5fd',
    },
    {
      tilt: 0.08,
      eccentricity: 0.21,
      radiusScale: 1.44,
      phase: rng() * Math.PI * 2,
      speed: 0.045,
      nodeAngle: rng() * Math.PI * 2,
      nodeSpeed: 0.26,
      color: '#c4b5fd',
    },
  ];
}

function createBackgroundConstellations(
  width: number,
  height: number,
  rng: () => number
): BackgroundConstellation[] {
  const narrow = width < 640;
  if (narrow) {
    return [
      {
        constellationIndex: 4,
        x: width * 0.22,
        y: height * 0.16,
        scale: Math.min(width, height) * 0.14,
        rotation: -0.18,
        phase: rng() * Math.PI * 2,
      },
      {
        constellationIndex: 7,
        x: width * 0.78,
        y: height * 0.82,
        scale: Math.min(width, height) * 0.14,
        rotation: 0.22,
        phase: rng() * Math.PI * 2,
      },
    ];
  }

  return [
    {
      constellationIndex: 1,
      x: width * 0.16,
      y: height * 0.24,
      scale: Math.min(width, height) * 0.125,
      rotation: -0.22,
      phase: rng() * Math.PI * 2,
    },
    {
      constellationIndex: 6,
      x: width * 0.34,
      y: height * 0.72,
      scale: Math.min(width, height) * 0.115,
      rotation: 0.18,
      phase: rng() * Math.PI * 2,
    },
    {
      constellationIndex: 10,
      x: width * 0.12,
      y: height * 0.76,
      scale: Math.min(width, height) * 0.11,
      rotation: 0.1,
      phase: rng() * Math.PI * 2,
    },
    {
      constellationIndex: 2,
      x: width * 0.42,
      y: height * 0.18,
      scale: Math.min(width, height) * 0.095,
      rotation: -0.14,
      phase: rng() * Math.PI * 2,
    },
  ];
}

function createPlanets(rng: () => number): PlanetBody[] {
  return [
    {
      id: 'sol',
      name: 'Sol',
      orbitRatio: 0.27,
      angle: rng() * Math.PI * 2,
      angularSpeed: 0.2,
      radius: 7.2,
      color: '#fde047',
    },
    {
      id: 'luna',
      name: 'Luna',
      orbitRatio: 0.39,
      angle: rng() * Math.PI * 2,
      angularSpeed: -0.29,
      radius: 4.8,
      color: '#f8fafc',
    },
    {
      id: 'venus',
      name: 'Venus',
      orbitRatio: 0.51,
      angle: rng() * Math.PI * 2,
      angularSpeed: 0.145,
      radius: 4.7,
      color: '#f5c84c',
    },
    {
      id: 'mars',
      name: 'Mars',
      orbitRatio: 0.63,
      angle: rng() * Math.PI * 2,
      angularSpeed: 0.105,
      radius: 4.5,
      color: '#fb7185',
    },
    {
      id: 'jupiter',
      name: 'Jupiter',
      orbitRatio: 0.74,
      angle: rng() * Math.PI * 2,
      angularSpeed: 0.064,
      radius: 6.2,
      color: '#e5b887',
      hasRing: true,
    },
  ];
}

export function computePlanetaryAspects(world: ZodiacWorld): CelestialAspect[] {
  const out: CelestialAspect[] = [];
  const { centerX, centerY, wheelRadius, planets } = world;
  const targets: Array<{ deg: number; kind: CelestialAspect['kind']; orb: number }> = [
    { deg: 0, kind: 'conjunction', orb: 14 },
    { deg: 60, kind: 'sextile', orb: 10 },
    { deg: 120, kind: 'trine', orb: 12 },
  ];

  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      const a = planets[i];
      const b = planets[j];
      const rawDeg = (Math.abs(a.angle - b.angle) * 180) / Math.PI;
      const wrapped = rawDeg % 360;
      const diffDeg = wrapped > 180 ? 360 - wrapped : wrapped;

      for (const target of targets) {
        const delta = Math.abs(diffDeg - target.deg);
        if (delta <= target.orb) {
          const ra = a.orbitRatio * wheelRadius;
          const rb = b.orbitRatio * wheelRadius;
          out.push({
            planetA: a.id,
            planetB: b.id,
            kind: target.kind,
            x1: centerX + Math.cos(a.angle) * ra,
            y1: centerY + Math.sin(a.angle) * ra,
            x2: centerX + Math.cos(b.angle) * rb,
            y2: centerY + Math.sin(b.angle) * rb,
            strength: Math.max(0.15, 1 - delta / target.orb),
          });
          break;
        }
      }
    }
  }
  return out;
}

export function createZodiacWorld(
  width: number,
  height: number,
  rng: () => number = Math.random
): ZodiacWorld {
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  const { centerX, centerY, wheelRadius } = getZodiacLayout(safeW, safeH);

  const world: ZodiacWorld = {
    width: safeW,
    height: safeH,
    centerX,
    centerY,
    wheelRadius,
    elapsed: 0,
    wheelAngle: rng() * Math.PI * 2,
    innerRingAngle: rng() * Math.PI * 2,
    auroraPhase: rng() * Math.PI * 2,
    pulsePhase: 0,
    activeHouseIndex: Math.floor(rng() * ZODIAC_CONSTELLATIONS.length),
    houseTimer: 0,
    houseDuration: 6.5,
    stars: createStarfield(safeW, safeH, rng),
    stardust: createStardust(safeW, safeH, rng),
    armillaryRings: createArmillaryRings(rng),
    bgConstellations: createBackgroundConstellations(safeW, safeH, rng),
    planets: createPlanets(rng),
    aspects: [],
    meteors: [],
  };
  world.aspects = computePlanetaryAspects(world);
  return world;
}

export function resizeZodiacWorld(
  world: ZodiacWorld,
  width: number,
  height: number,
  rng: () => number = Math.random
) {
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  const { centerX, centerY, wheelRadius } = getZodiacLayout(safeW, safeH);
  world.width = safeW;
  world.height = safeH;
  world.centerX = centerX;
  world.centerY = centerY;
  world.wheelRadius = wheelRadius;
  world.stars = createStarfield(safeW, safeH, rng);
  world.stardust = createStardust(safeW, safeH, rng);
  world.bgConstellations = createBackgroundConstellations(safeW, safeH, rng);
  world.aspects = computePlanetaryAspects(world);
}

export function stepZodiacWorld(
  world: ZodiacWorld,
  dt: number,
  rng: () => number = Math.random
) {
  if (dt <= 0) return;
  const clampedDt = Math.min(0.08, dt);
  world.elapsed += clampedDt;
  world.wheelAngle = (world.wheelAngle + 0.042 * clampedDt) % (Math.PI * 2);
  world.innerRingAngle = (world.innerRingAngle - 0.062 * clampedDt) % (Math.PI * 2);
  world.auroraPhase = (world.auroraPhase + 0.24 * clampedDt) % (Math.PI * 2);
  world.pulsePhase = (world.pulsePhase + 0.42 * clampedDt) % 1;

  world.houseTimer += clampedDt;
  if (world.houseTimer >= world.houseDuration) {
    world.houseTimer -= world.houseDuration;
    world.activeHouseIndex =
      (world.activeHouseIndex + 1) % ZODIAC_CONSTELLATIONS.length;
  }

  for (const ring of world.armillaryRings) {
    ring.phase = (ring.phase + ring.speed * clampedDt) % (Math.PI * 2);
    ring.nodeAngle = (ring.nodeAngle + ring.nodeSpeed * clampedDt) % (Math.PI * 2);
  }

  for (const s of world.stars) {
    s.x -= 4.8 * clampedDt;
    if (s.x < -4) s.x = world.width + 4;
  }

  for (const d of world.stardust) {
    d.x += (d.vx + Math.sin(world.elapsed * 0.9 + d.phase) * 5.5) * clampedDt;
    d.y += d.vy * clampedDt;
    if (d.y < -12) {
      d.y = world.height + 10;
      d.x = rng() * world.width;
    }
    if (d.x < -12) d.x = world.width + 10;
    if (d.x > world.width + 12) d.x = -10;
  }

  for (const p of world.planets) {
    p.angle = (p.angle + p.angularSpeed * clampedDt) % (Math.PI * 2);
  }
  world.aspects = computePlanetaryAspects(world);

  // Brilliant celestial shooting stars
  if (world.meteors.length < 2 && rng() < 0.34 * clampedDt) {
    const tints = ['#fef08a', '#e0f2fe', '#f5c84c', '#ddd6fe'];
    const fromRight = rng() > 0.72;
    world.meteors.push({
      x: fromRight ? world.width * (0.45 + rng() * 0.5) : rng() * world.width * 0.7,
      y: rng() * world.height * 0.34,
      vx: fromRight ? -(260 + rng() * 170) : 260 + rng() * 170,
      vy: 95 + rng() * 80,
      life: 0.85,
      maxLife: 0.85,
      length: 0.24 + rng() * 0.12,
      tint: tints[Math.floor(rng() * tints.length)],
    });
  }

  for (let i = world.meteors.length - 1; i >= 0; i--) {
    const m = world.meteors[i];
    m.x += m.vx * clampedDt;
    m.y += m.vy * clampedDt;
    m.life -= clampedDt;
    if (m.life <= 0) {
      world.meteors.splice(i, 1);
    }
  }
}
