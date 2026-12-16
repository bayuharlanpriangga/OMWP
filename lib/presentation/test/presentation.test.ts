import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeReflowPositions,
  computeVisualOrder,
  measureBlockExpandedMetrics,
} from '../../page/present/present';

test('computeReflowPositions pushes down horizontally overlapping blocks below an expanded block', () => {
  const offsets = computeReflowPositions([
    { id: 'leftTop', x: 0, y: 100, w: 6, collapsedHeight: 60, extraExpandedHeight: 90 },
    { id: 'leftBottom', x: 0, y: 180, w: 6, collapsedHeight: 60, extraExpandedHeight: 0 },
    { id: 'rightColumn', x: 50, y: 180, w: 6, collapsedHeight: 60, extraExpandedHeight: 0 },
  ]);

  assert.equal(offsets.leftTop, 100);
  assert.equal(offsets.leftBottom, 270);
  assert.equal(offsets.rightColumn, 180);
});

test('computeReflowPositions prevents vertical overlap when upper blocks grow taller on narrower screens', () => {
  const offsets = computeReflowPositions([
    { id: 'header', x: 0, y: 0, w: 12, collapsedHeight: 140, extraExpandedHeight: 0 },
    { id: 'colLeft', x: 0, y: 90, w: 6, collapsedHeight: 160, extraExpandedHeight: 0 },
    { id: 'colRight', x: 50, y: 90, w: 6, collapsedHeight: 80, extraExpandedHeight: 0 },
    { id: 'leftFooter', x: 0, y: 200, w: 6, collapsedHeight: 60, extraExpandedHeight: 0 },
  ]);

  // Header grew to 140px -> both columns shift cleanly below header + 14px gap
  assert.equal(offsets.header, 0);
  assert.equal(offsets.colLeft, 154);
  assert.equal(offsets.colRight, 154);
  // Left footer cascades cleanly below colLeft (154 + 160 + 14 = 328)
  assert.equal(offsets.leftFooter, 328);
});

test('measureBlockExpandedMetrics measures net container growth for side-by-side expanded dropdowns without double-counting', () => {
  const ddLeft = { style: { display: '' }, openHeight: 120 };
  const ddRight = { style: { display: '' }, openHeight: 150 };
  const containerEl = {
    get offsetHeight() {
      const leftH = ddLeft.style.display === 'none' ? 0 : ddLeft.openHeight;
      const rightH = ddRight.style.display === 'none' ? 0 : ddRight.openHeight;
      // Side-by-side grid row grows only by max(leftH, rightH), not leftH + rightH
      return 180 + Math.max(leftH, rightH);
    },
    querySelectorAll() {
      return [ddLeft, ddRight] as unknown as NodeListOf<Element>;
    },
  };

  const metrics = measureBlockExpandedMetrics(containerEl);
  assert.equal(metrics.collapsedHeight, 180);
  assert.equal(metrics.extraExpandedHeight, 150);
  assert.equal(ddLeft.style.display, '');
  assert.equal(ddRight.style.display, '');

  const offsets = computeReflowPositions([
    { id: 'box3', x: 0, y: 0, w: 12, ...metrics },
    { id: 'box4', x: 0, y: 194, w: 12, collapsedHeight: 180, extraExpandedHeight: 0 },
  ]);
  assert.equal(offsets.box3, 0);
  // Box4 stays exactly 14px below expanded box3 (330 + 14 = 344), NOT 330 + 120 + 14
  assert.equal(offsets.box4, 344);
});

test('computeVisualOrder orders blocks top-to-bottom then left-to-right for mobile stacking', () => {
  const order = computeVisualOrder([
    { id: 'bottom', x: 0, y: 320 },
    { id: 'topRight', x: 60, y: 16 },
    { id: 'topLeft', x: 0, y: 8 },
    { id: 'mid', x: 10, y: 150 },
  ]);

  assert.equal(order.topLeft, 0);
  assert.equal(order.topRight, 1);
  assert.equal(order.mid, 2);
  assert.equal(order.bottom, 3);
});
