import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createBrutalWorld,
  resizeBrutalWorld,
  stepBrutalWorld,
} from '../../../lib/core/theme/brutal';

test('createBrutalWorld initializes perimeter kinetic shapes, ribbons, and sparks responsively', () => {
  const desktop = createBrutalWorld(1440, 900, () => 0.4);
  assert.equal(desktop.narrow, false);
  assert.equal(desktop.shapes.length, 12);
  assert.equal(desktop.ribbons.length, 3);
  assert.equal(desktop.sparks.length, 24);

  const mobile = createBrutalWorld(390, 844, () => 0.4);
  assert.equal(mobile.narrow, true);
  assert.equal(mobile.shapes.length, 6);
  assert.equal(mobile.ribbons.length, 2);
  assert.equal(mobile.sparks.length, 12);
});

test('stepBrutalWorld animates shape angles, bob positions, ribbons, stripes, and wraps sparks', () => {
  const world = createBrutalWorld(1280, 720, () => 0.35);
  const startAngle = world.shapes[0].angle;
  const startRibbonPhase = world.ribbons[0].phase;
  const startStripe = world.stripeOffset;
  world.sparks[0].y = -13;

  for (let i = 0; i < 20; i++) {
    stepBrutalWorld(world, 0.04, () => 0.25);
  }

  assert.notEqual(world.shapes[0].angle, startAngle);
  assert.notEqual(world.ribbons[0].phase, startRibbonPhase);
  assert.notEqual(world.stripeOffset, startStripe);
  assert.ok(world.sparks[0].y > 0 && world.sparks[0].y <= world.height + 12);
});

test('resizeBrutalWorld updates viewport dimensions and shape counts', () => {
  const world = createBrutalWorld(1280, 720, () => 0.5);
  resizeBrutalWorld(world, 390, 844, () => 0.5);
  assert.equal(world.width, 390);
  assert.equal(world.narrow, true);
  assert.equal(world.shapes.length, 6);
});
