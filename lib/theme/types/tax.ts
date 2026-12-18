export type FiscalSectorId =
  | 'infrastruktur'
  | 'pendidikan'
  | 'kesehatan'
  | 'layanan';

export interface FiscalSector {
  id: FiscalSectorId;
  label: string;
  code: string;
  accent: string;
  glowRgba: string;
  angleOffset: number;
}

export interface CivicLandmark {
  id: string;
  kind: 'bridge' | 'university' | 'hospital' | 'tower' | 'parliament' | 'turbine';
  /** Normalized x position (0..1) across viewport width */
  nx: number;
  /** Relative scale factor */
  scale: number;
  /** Sector index this landmark belongs to (0..3) */
  sectorIndex: number;
  /** Current warm beacon illumination intensity (0..1) */
  pulse: number;
}

export interface FiscalStreamPacket {
  /** Landmark index targeted or sourced */
  landmarkIndex: number;
  /** Progress along Bezier arc (0..1) */
  progress: number;
  /** Speed in progress units / second */
  speed: number;
  /** 1 = outbound (treasury -> civic landmark), -1 = inbound (taxpayer node -> treasury) */
  direction: 1 | -1;
  /** Packet trail length in progress space */
  trail: number;
  /** Accent hex color */
  color: string;
}

export interface ComplianceNode {
  /** Normalized viewport x/y in peripheral left/right wings */
  nx: number;
  ny: number;
  phase: number;
  verifyTimer: number;
  verifyInterval: number;
  pulse: number;
  radius: number;
}

export interface GyroRing {
  radiusScale: number;
  eccentricity: number;
  tilt: number;
  tiltSpeed: number;
  nodeAngle: number;
  nodeSpeed: number;
  color: string;
}

export interface BullionMote {
  x: number;
  y: number;
  vy: number;
  vx: number;
  r: number;
  alpha: number;
  phase: number;
  tint: string;
}

export interface TaxWorld {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  sealRadius: number;
  elapsed: number;
  outerRosetteAngle: number;
  innerDialAngle: number;
  balanceSwing: number;
  activeSectorIndex: number;
  sectorTimer: number;
  sectorDuration: number;
  landmarks: CivicLandmark[];
  packets: FiscalStreamPacket[];
  complianceNodes: ComplianceNode[];
  gyroRings: GyroRing[];
  motes: BullionMote[];
}

export const FISCAL_SECTORS: FiscalSector[] = [
  {
    id: 'infrastruktur',
    label: 'INFRASTRUKTUR',
    code: 'APBN-01',
    accent: '#f5d37a',
    glowRgba: 'rgba(230, 184, 76, 0.28)',
    angleOffset: 0,
  },
  {
    id: 'pendidikan',
    label: 'PENDIDIKAN',
    code: 'APBN-02',
    accent: '#38bdf8',
    glowRgba: 'rgba(56, 189, 248, 0.25)',
    angleOffset: Math.PI * 0.5,
  },
  {
    id: 'kesehatan',
    label: 'KESEHATAN',
    code: 'APBN-03',
    accent: '#34d399',
    glowRgba: 'rgba(52, 211, 153, 0.25)',
    angleOffset: Math.PI,
  },
  {
    id: 'layanan',
    label: 'CORETAX DIGITAL',
    code: 'APBN-04',
    accent: '#60a5fa',
    glowRgba: 'rgba(96, 165, 250, 0.25)',
    angleOffset: Math.PI * 1.5,
  },
];

function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function computeTaxLayout(width: number, height: number) {
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  const minDim = Math.min(safeW, safeH);
  const sealRadius = Math.max(
    96,
    Math.min(225, minDim * (safeW < 640 ? 0.3 : 0.295))
  );
  return {
    centerX: safeW * 0.5,
    centerY: safeH * (safeW < 640 ? 0.43 : 0.44),
    sealRadius,
  };
}

export function createTaxWorld(width: number, height: number): TaxWorld {
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  const layout = computeTaxLayout(safeW, safeH);
  const rand = createSeededRandom(202604);

  const landmarks: CivicLandmark[] = [
    { id: 'bridge', kind: 'bridge', nx: 0.12, scale: 1.0, sectorIndex: 0, pulse: 0.25 },
    { id: 'university', kind: 'university', nx: 0.27, scale: 0.96, sectorIndex: 1, pulse: 0.15 },
    { id: 'parliament', kind: 'parliament', nx: 0.43, scale: 1.04, sectorIndex: 3, pulse: 0.2 },
    { id: 'hospital', kind: 'hospital', nx: 0.59, scale: 0.96, sectorIndex: 2, pulse: 0.18 },
    { id: 'tower', kind: 'tower', nx: 0.75, scale: 1.02, sectorIndex: 0, pulse: 0.22 },
    { id: 'turbine', kind: 'turbine', nx: 0.89, scale: 0.95, sectorIndex: 3, pulse: 0.16 },
  ];

  const packetColors = ['#f5d37a', '#38bdf8', '#34d399', '#e6b84c', '#60a5fa'];
  const packetCount = safeW < 640 ? 10 : 18;
  const packets: FiscalStreamPacket[] = Array.from(
    { length: packetCount },
    (_, i) => ({
      landmarkIndex: i % landmarks.length,
      progress: rand(),
      speed: 0.2 + rand() * 0.16,
      direction: i % 3 === 0 ? -1 : 1,
      trail: 0.1 + rand() * 0.08,
      color: packetColors[i % packetColors.length],
    })
  );

  // Peripheral Coretax digital verification nodes (strictly on left/right wings)
  const complianceNodes: ComplianceNode[] = [
    { nx: 0.08, ny: 0.24, phase: 0.4, verifyTimer: 1.2, verifyInterval: 4.8, pulse: 0.3, radius: 13 },
    { nx: 0.14, ny: 0.48, phase: 1.7, verifyTimer: 3.1, verifyInterval: 5.4, pulse: 0.1, radius: 11 },
    { nx: 0.07, ny: 0.68, phase: 2.9, verifyTimer: 0.6, verifyInterval: 6.1, pulse: 0.2, radius: 10 },
    { nx: 0.92, ny: 0.22, phase: 1.1, verifyTimer: 2.2, verifyInterval: 5.0, pulse: 0.4, radius: 13 },
    { nx: 0.86, ny: 0.47, phase: 3.8, verifyTimer: 4.0, verifyInterval: 5.8, pulse: 0.15, radius: 11 },
    { nx: 0.93, ny: 0.66, phase: 5.0, verifyTimer: 1.8, verifyInterval: 4.6, pulse: 0.25, radius: 10 },
  ];

  const gyroRings: GyroRing[] = [
    {
      radiusScale: 1.26,
      eccentricity: 0.34,
      tilt: -0.34,
      tiltSpeed: 0.032,
      nodeAngle: 0.4,
      nodeSpeed: 0.56,
      color: '#f5d37a',
    },
    {
      radiusScale: 1.42,
      eccentricity: 0.27,
      tilt: 0.48,
      tiltSpeed: -0.024,
      nodeAngle: 2.8,
      nodeSpeed: -0.44,
      color: '#38bdf8',
    },
    {
      radiusScale: 1.15,
      eccentricity: 0.44,
      tilt: 0.14,
      tiltSpeed: 0.018,
      nodeAngle: 4.7,
      nodeSpeed: 0.38,
      color: '#34d399',
    },
  ];

  const moteCount = safeW < 640 ? 28 : 54;
  const moteTints = ['#f5d37a', '#e6b84c', '#bae6fd', '#6ee7b7'];
  const motes: BullionMote[] = Array.from({ length: moteCount }, (_, i) => ({
    x: rand() * safeW,
    y: rand() * safeH,
    vy: -(7 + rand() * 14),
    vx: (rand() - 0.5) * 6,
    r: i % 8 === 0 ? 2.1 : 0.75 + rand() * 1.1,
    alpha: 0.22 + rand() * 0.46,
    phase: rand() * Math.PI * 2,
    tint: moteTints[i % moteTints.length],
  }));

  return {
    width: safeW,
    height: safeH,
    centerX: layout.centerX,
    centerY: layout.centerY,
    sealRadius: layout.sealRadius,
    elapsed: 0,
    outerRosetteAngle: 0,
    innerDialAngle: 0,
    balanceSwing: 0,
    activeSectorIndex: 0,
    sectorTimer: 0,
    sectorDuration: 6.5,
    landmarks,
    packets,
    complianceNodes,
    gyroRings,
    motes,
  };
}

export function resizeTaxWorld(
  world: TaxWorld,
  width: number,
  height: number
): void {
  const prevW = Math.max(1, world.width);
  const prevH = Math.max(1, world.height);
  const safeW = Math.max(320, width);
  const safeH = Math.max(240, height);
  const layout = computeTaxLayout(safeW, safeH);

  const sx = safeW / prevW;
  const sy = safeH / prevH;

  world.width = safeW;
  world.height = safeH;
  world.centerX = layout.centerX;
  world.centerY = layout.centerY;
  world.sealRadius = layout.sealRadius;

  for (const mote of world.motes) {
    mote.x = ((mote.x * sx) % safeW + safeW) % safeW;
    mote.y = ((mote.y * sy) % safeH + safeH) % safeH;
  }
}

export function stepTaxWorld(world: TaxWorld, dtSeconds: number): void {
  const dt = Math.max(0, Math.min(0.1, dtSeconds));
  if (dt <= 0) return;

  world.elapsed += dt;
  world.outerRosetteAngle = (world.outerRosetteAngle + dt * 0.055) % (Math.PI * 2);
  world.innerDialAngle = (world.innerDialAngle - dt * 0.085) % (Math.PI * 2);
  world.balanceSwing = Math.sin(world.elapsed * 0.95) * 0.075;

  // Cycle active fiscal allocation sector
  world.sectorTimer += dt;
  if (world.sectorTimer >= world.sectorDuration) {
    world.sectorTimer -= world.sectorDuration;
    world.activeSectorIndex = (world.activeSectorIndex + 1) % FISCAL_SECTORS.length;
  }

  // Decay landmark illumination smoothly
  for (const lm of world.landmarks) {
    lm.pulse = Math.max(0.12, lm.pulse - dt * 0.42);
  }

  // Advance revenue stream packets along Bezier civic arcs
  for (const pkt of world.packets) {
    pkt.progress += pkt.speed * dt;
    if (pkt.progress >= 1) {
      pkt.progress -= 1;
      const targetLm = world.landmarks[pkt.landmarkIndex];
      if (targetLm && pkt.direction === 1) {
        targetLm.pulse = 1;
      }
      pkt.landmarkIndex = (pkt.landmarkIndex + 1) % world.landmarks.length;
    }
  }

  // Pulse Coretax verification nodes
  for (const node of world.complianceNodes) {
    node.verifyTimer += dt;
    if (node.verifyTimer >= node.verifyInterval) {
      node.verifyTimer -= node.verifyInterval;
      node.pulse = 1;
    } else {
      node.pulse = Math.max(0, node.pulse - dt * 0.65);
    }
  }

  // Advance 3D gyroscopic verification rings
  for (const ring of world.gyroRings) {
    ring.tilt += ring.tiltSpeed * dt;
    ring.nodeAngle = (ring.nodeAngle + ring.nodeSpeed * dt) % (Math.PI * 2);
  }

  // Drift fine bullion dust motes upward
  for (const mote of world.motes) {
    mote.y += mote.vy * dt;
    mote.x += (mote.vx + Math.sin(world.elapsed * 0.9 + mote.phase) * 5) * dt;
    if (mote.y < -10) {
      mote.y = world.height + 10;
    }
    if (mote.x < -12) mote.x = world.width + 12;
    else if (mote.x > world.width + 12) mote.x = -12;
  }
}

export function evalQuadraticBezier(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
): { x: number; y: number } {
  const m = 1 - t;
  return {
    x: m * m * x0 + 2 * m * t * cx + t * t * x1,
    y: m * m * y0 + 2 * m * t * cy + t * t * y1,
  };
}
