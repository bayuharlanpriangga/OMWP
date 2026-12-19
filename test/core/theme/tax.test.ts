import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FISCAL_SECTORS,
  createTaxWorld,
  evalQuadraticBezier,
  resizeTaxWorld,
  stepTaxWorld,
} from '../../../lib/core/theme/tax';

test('tax simulation initializes vault layout, civic landmarks, packets, and gyro rings cleanly', () => {
  const world = createTaxWorld(1440, 900);
  assert.equal(world.width, 1440);
  assert.equal(world.height, 900);
  assert.ok(world.sealRadius >= 96 && world.sealRadius <= 225);
  assert.equal(world.landmarks.length, 6);
  assert.equal(world.gyroRings.length, 3);
  assert.ok(world.packets.length >= 10);
  assert.ok(world.complianceNodes.length === 6);
  assert.equal(FISCAL_SECTORS.length, 4);
});

test('tax simulation advances rosettes, cycles fiscal sectors, and triggers landmark pulses', () => {
  const world = createTaxWorld(1280, 720);
  const startAngle = world.outerRosetteAngle;
  const startSector = world.activeSectorIndex;

  // Step through slightly more than one full sector duration (6.5s)
  for (let i = 0; i < 80; i++) {
    stepTaxWorld(world, 0.09);
  }

  assert.notEqual(world.outerRosetteAngle, startAngle);
  assert.equal(world.activeSectorIndex, (startSector + 1) % FISCAL_SECTORS.length);
  assert.ok(
    world.landmarks.every((lm) => lm.pulse >= 0.12 && lm.pulse <= 1),
    'All civic landmark pulses stay bounded'
  );
});

test('tax simulation handles resize and quadratic Bezier interpolation accurately', () => {
  const world = createTaxWorld(1440, 900);
  resizeTaxWorld(world, 390, 844);
  assert.equal(world.width, 390);
  assert.equal(world.height, 844);
  assert.ok(world.motes.every((m) => m.x >= 0 && m.x <= 390 && m.y >= 0 && m.y <= 844));

  const start = evalQuadraticBezier(0, 0, 50, 100, 100, 0, 0);
  const mid = evalQuadraticBezier(0, 0, 50, 100, 100, 0, 0.5);
  const end = evalQuadraticBezier(0, 0, 50, 100, 100, 0, 1);
  assert.deepEqual(start, { x: 0, y: 0 });
  assert.deepEqual(mid, { x: 50, y: 50 });
  assert.deepEqual(end, { x: 100, y: 0 });
});
