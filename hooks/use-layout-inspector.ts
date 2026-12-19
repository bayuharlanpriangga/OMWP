'use client';

import React from 'react';
import {
  clamp,
  findBlockInSlide,
  moveBlockInParent,
  updateBlockInSlide,
} from '@/lib/core/pages/presentation/presentation';
import type { Slide, TextAlign, TextSize, WorkspaceMode } from '@/lib/types/deck';
import type { PageLayoutEditorHandle } from '@/components/Pages/Layout/Layout';

export function useLayoutInspector({
  mode,
  currentSlide,
  updateCurrentSlide,
}: {
  mode: WorkspaceMode;
  currentSlide: Slide;
  updateCurrentSlide: (updater: (s: Slide) => Slide) => void;
}) {
  const [selectedBlockId, setSelectedBlockId] = React.useState<string | null>(
    null
  );
  const canvasActionRef = React.useRef<PageLayoutEditorHandle | null>(null);

  const selectedInfo =
    mode === 'layout' && selectedBlockId
      ? findBlockInSlide(currentSlide, selectedBlockId)
      : null;

  const nudgeSelected = React.useCallback(
    (dir: 'u' | 'd' | 'l' | 'r') => {
      if (!selectedInfo) return;
      const b = selectedInfo.block;
      if (b.y == null) return;
      const nextPos = canvasActionRef.current?.nudgeAndShowGuides(b, dir);
      updateCurrentSlide((s) =>
        updateBlockInSlide(s, b.id, (prev) => {
          if (nextPos) {
            return { ...prev, x: nextPos.x, y: nextPos.y };
          }
          const curY = prev.y ?? 0;
          const curX = prev.x ?? 0;
          if (dir === 'u') return { ...prev, y: Math.max(0, curY - 10) };
          if (dir === 'd') return { ...prev, y: curY + 10 };
          if (dir === 'l')
            return { ...prev, x: Number(Math.max(0, curX - 1).toFixed(2)) };
          return {
            ...prev,
            x: Number(
              Math.min(100 - (prev.w / 12) * 100, curX + 1).toFixed(2)
            ),
          };
        })
      );
    },
    [selectedInfo, updateCurrentSlide]
  );

  const resizeSelected = React.useCallback(
    (delta: number) => {
      if (!selectedInfo) return;
      const b = selectedInfo.block;
      const snapWidth = (val: number) =>
        clamp(Math.round(val * 4) / 4, 1, 12);
      const nextW = snapWidth(b.w + delta);
      updateCurrentSlide((s) =>
        updateBlockInSlide(s, b.id, (prev) => {
          const w = snapWidth(prev.w + delta);
          const maxPct = 100 - (w / 12) * 100;
          return {
            ...prev,
            w,
            ...(prev.x != null
              ? { x: Number(clamp(prev.x, 0, maxPct).toFixed(2)) }
              : {}),
          };
        })
      );
      if (selectedInfo.parentKind === 'slide') {
        canvasActionRef.current?.showResizeGuides(b, nextW);
      }
    },
    [selectedInfo, updateCurrentSlide]
  );

  const moveOrderSelected = React.useCallback(
    (delta: -1 | 1) => {
      if (!selectedInfo) return;
      updateCurrentSlide((s) => moveBlockInParent(s, selectedInfo.block.id, delta));
    },
    [selectedInfo, updateCurrentSlide]
  );

  const setSelectedTextProp = React.useCallback(
    (patch: {
      size?: TextSize;
      b?: boolean;
      i?: boolean;
      u?: boolean;
      align?: TextAlign;
    }) => {
      if (
        !selectedInfo ||
        (selectedInfo.block.t !== 'text' &&
          selectedInfo.block.t !== 'title' &&
          selectedInfo.block.t !== 'point')
      ) {
        return;
      }
      updateCurrentSlide((s) =>
        updateBlockInSlide(s, selectedInfo.block.id, (prev) => {
          if (prev.t === 'text') return { ...prev, ...patch };
          if ((prev.t === 'title' || prev.t === 'point') && patch.align) {
            return { ...prev, align: patch.align };
          }
          return prev;
        })
      );
    },
    [selectedInfo, updateCurrentSlide]
  );

  const deselectAndClearGuides = React.useCallback(() => {
    canvasActionRef.current?.clearGuides();
    setSelectedBlockId(null);
  }, []);

  return {
    selectedBlockId,
    setSelectedBlockId,
    canvasActionRef,
    selectedInfo,
    nudgeSelected,
    resizeSelected,
    moveOrderSelected,
    setSelectedTextProp,
    deselectAndClearGuides,
  };
}
