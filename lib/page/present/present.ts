import { stripMarkup } from '../../presentation/clear-markup-text';
import { clamp } from '../../presentation/utils';

export { clamp, stripMarkup };

export interface ReflowBoxInput {
  id: string;
  x: number;
  y: number;
  w: number;
  collapsedHeight: number;
  extraExpandedHeight: number;
}

export interface BlockExpandedMetrics {
  collapsedHeight: number;
  extraExpandedHeight: number;
}

/**
 * Measures a block element's true collapsed height and net vertical growth from
 * any expanded dropdowns or conclusions inside it. Synchronously hiding open
 * sub-panels (before paint) accounts accurately for side-by-side CSS Grid rows,
 * padding, and borders so adjacent open dropdowns never double-count growth.
 */
export function measureBlockExpandedMetrics(
  el: Pick<HTMLElement, 'offsetHeight' | 'querySelectorAll'>
): BlockExpandedMetrics {
  const currentHeight = Math.max(0, el.offsetHeight);
  const openNodes = Array.from(
    el.querySelectorAll('.card.open > .cb, .concl')
  ) as HTMLElement[];

  if (openNodes.length === 0) {
    return {
      collapsedHeight: currentHeight,
      extraExpandedHeight: 0,
    };
  }

  const prevDisplays = openNodes.map((node) => node.style.display);
  for (const node of openNodes) {
    node.style.display = 'none';
  }
  const collapsedHeight = Math.max(0, el.offsetHeight);
  for (let i = 0; i < openNodes.length; i++) {
    openNodes[i].style.display = prevDisplays[i];
  }

  return {
    collapsedHeight,
    extraExpandedHeight: Math.max(0, currentHeight - collapsedHeight),
  };
}

const MIN_VERTICAL_GAP = 14;
const X_OVERLAP_EPSILON = 0.25;

/**
 * Computes top offsets for free-positioned blocks so:
 * 1. Expanding dropdowns/conclusions push down blocks below them while preserving original spacing.
 * 2. Switching to narrower devices (where wrapped text increases block height) automatically
 *    pushes lower horizontally-overlapping blocks down so blocks never overlap each other.
 */
export function computeReflowPositions(
  items: ReflowBoxInput[],
  minGap = MIN_VERTICAL_GAP
): Record<string, number> {
  const sorted = items
    .map((it, idx) => {
      const wPct = (clamp(it.w, 1, 12) / 12) * 100;
      const x0 = clamp(it.x, 0, 100 - wPct);
      const x1 = x0 + wPct;
      const collapsedH = Math.max(0, it.collapsedHeight);
      const extraH = Math.max(0, it.extraExpandedHeight);
      return {
        ...it,
        idx,
        x0,
        x1,
        collapsedH,
        extraH,
        finalTop: Math.max(0, it.y),
        shift: 0,
      };
    })
    .sort((a, b) => a.y - b.y || a.x0 - b.x0 || a.idx - b.idx);

  const result: Record<string, number> = {};
  for (let i = 0; i < sorted.length; i++) {
    const curr = sorted[i];
    let targetTop = Math.max(0, curr.y);
    let maxShift = 0;

    for (let k = 0; k < i; k++) {
      const prev = sorted[k];
      const overlapsX =
        prev.x0 < curr.x1 - X_OVERLAP_EPSILON &&
        prev.x1 > curr.x0 + X_OVERLAP_EPSILON;
      if (!overlapsX) continue;

      const prevCollapsedBot = prev.y + prev.collapsedH;
      const prevFinalBot = prev.finalTop + prev.collapsedH + prev.extraH;

      // Preserve intentional spacing when an upper block shifts or expands
      if (curr.y >= prevCollapsedBot - 2) {
        const preservedShift = prev.shift + prev.extraH;
        if (preservedShift > maxShift) {
          maxShift = preservedShift;
        }
        targetTop = Math.max(targetTop, curr.y + preservedShift);
      }

      // Cross-device collision guard: never let an upper block overlap a lower block
      const minSafeTop = prevFinalBot + minGap;
      if (minSafeTop > targetTop) {
        targetTop = minSafeTop;
      }
    }

    curr.finalTop = targetTop;
    curr.shift = Math.max(maxShift, targetTop - Math.max(0, curr.y));
    result[curr.id] = Math.round(targetTop);
  }
  return result;
}

/**
 * Computes top-to-bottom, left-to-right visual reading order for stacked mobile layouts.
 */
export function computeVisualOrder(
  items: Array<{ id: string; x?: number; y?: number }>
): Record<string, number> {
  const sorted = items
    .map((it, idx) => ({
      id: it.id,
      x: it.x ?? 0,
      y: it.y ?? 0,
      idx,
    }))
    .sort((a, b) => {
      const rowDiff = Math.round(a.y / 28) - Math.round(b.y / 28);
      if (rowDiff !== 0) return rowDiff;
      if (Math.abs(a.x - b.x) > 0.5) return a.x - b.x;
      return a.y - b.y || a.idx - b.idx;
    });

  const order: Record<string, number> = {};
  sorted.forEach((it, idx) => {
    order[it.id] = idx;
  });
  return order;
}
