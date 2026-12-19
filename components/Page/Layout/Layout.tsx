'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Move, Scaling } from 'lucide-react';
import {
  clamp,
  computeAlignmentGuides,
  computeNudgePosition,
  type AlignmentGuideLine,
  type RectPx,
} from '@/lib/core/page/layout/layout';
import {
  computeReflowPositions,
  computeVisualOrder,
} from '@/lib/core/page/present/present';
import type { Block, Slide, ThemeId } from '@/lib/types/deck';
import { SlideBlockContent } from '../../Presentation/Presentation';

export interface PageLayoutEditorHandle {
  nudgeAndShowGuides: (
    block: Block,
    dir: 'u' | 'd' | 'l' | 'r'
  ) => { x: number; y: number } | null;
  showResizeGuides: (block: Block, nextW: number) => void;
  clearGuides: () => void;
}

interface PageLayoutEditorProps {
  slide: Slide;
  theme: ThemeId;
  selectedBlockId: string | null;
  actionRef?: React.RefObject<PageLayoutEditorHandle | null>;
  onSelectBlock: (blockId: string | null) => void;
  onUpdateBlocksLayout: (blocks: Block[]) => void;
}

const NOOP = () => {};

export function PageLayoutEditor({
  slide,
  theme,
  selectedBlockId,
  actionRef,
  onSelectBlock,
  onUpdateBlocksLayout,
}: PageLayoutEditorProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [guideState, setGuideState] = React.useState<{
    slideId: string;
    guides: AlignmentGuideLine[];
  }>({ slideId: slide.id, guides: [] });
  const guideTimerRef = React.useRef<number | null>(null);
  const dragStateRef = React.useRef<{
    kind: 'move' | 'resize';
    blockId: string;
    activated: boolean;
    startX: number;
    startY: number;
    startScrollY: number;
    origX: number;
    origY: number;
    origW: number;
    rootWidth: number;
    colWidth: number;
    activeWidth: number;
    activeHeight: number;
    otherRects: RectPx[];
    latestBlocks: Block[];
  } | null>(null);
  const dragEndedAtRef = React.useRef<number>(0);

  const alignmentGuides =
    guideState.slideId === slide.id ? guideState.guides : [];

  const clearGuideTimer = React.useCallback(() => {
    if (guideTimerRef.current !== null) {
      window.clearTimeout(guideTimerRef.current);
      guideTimerRef.current = null;
    }
  }, []);

  const setGuides = React.useCallback(
    (guides: AlignmentGuideLine[], autoHideMs?: number) => {
      clearGuideTimer();
      setGuideState({ slideId: slide.id, guides });
      if (autoHideMs && guides.length > 0) {
        guideTimerRef.current = window.setTimeout(() => {
          setGuideState((prev) =>
            prev.slideId === slide.id ? { slideId: slide.id, guides: [] } : prev
          );
          guideTimerRef.current = null;
        }, autoHideMs);
      }
    },
    [clearGuideTimer, slide.id]
  );

  React.useEffect(() => {
    return () => clearGuideTimer();
  }, [clearGuideTimer]);

  const measureCanvasBlocks = React.useCallback(
    (targetId: string, fallbackW: number) => {
      const root = rootRef.current;
      if (!root) return null;
      const rootWidth = root.offsetWidth || 1;
      const blockEls = Array.from(root.children).filter((el) =>
        el.classList.contains('blk')
      ) as HTMLElement[];

      let foundTarget = false;
      let activeWidth = (fallbackW / 12) * rootWidth;
      let activeHeight = 60;
      const otherRects: RectPx[] = [];

      for (const el of blockEls) {
        const id = el.dataset.id;
        if (!id) continue;
        if (id === targetId) {
          foundTarget = true;
          activeWidth = el.offsetWidth || activeWidth;
          activeHeight = el.offsetHeight || activeHeight;
        } else {
          otherRects.push({
            id,
            left: el.offsetLeft,
            top: el.offsetTop,
            width: el.offsetWidth,
            height: el.offsetHeight,
          });
        }
      }

      if (!foundTarget) return null;
      return { rootWidth, activeWidth, activeHeight, otherRects };
    },
    []
  );

  React.useImperativeHandle(
    actionRef,
    () => ({
      nudgeAndShowGuides(block, dir) {
        const measured = measureCanvasBlocks(block.id, block.w);
        const maxPct = 100 - (block.w / 12) * 100;
        const curX = clamp(block.x ?? 0, 0, maxPct);
        const curY = Math.max(0, Math.round(block.y ?? 0));

        if (!measured) {
          const rawX =
            dir === 'l'
              ? clamp(curX - 1, 0, maxPct)
              : dir === 'r'
                ? clamp(curX + 1, 0, maxPct)
                : curX;
          const rawY =
            dir === 'u'
              ? Math.max(0, curY - 10)
              : dir === 'd'
                ? curY + 10
                : curY;
          return { x: Number(rawX.toFixed(2)), y: rawY };
        }

        const { rootWidth, activeWidth, activeHeight, otherRects } = measured;
        const result = computeNudgePosition({
          id: block.id,
          x: curX,
          y: curY,
          w: block.w,
          dir,
          rootWidth,
          activeWidth,
          activeHeight,
          otherRects,
        });

        setGuides(result.guides, 1800);
        return { x: result.x, y: result.y };
      },

      showResizeGuides(block, nextW) {
        window.requestAnimationFrame(() => {
          const measured = measureCanvasBlocks(block.id, nextW);
          if (!measured) return;
          const { rootWidth, activeHeight, otherRects } = measured;
          const leftPx =
            (clamp(block.x ?? 0, 0, 100 - (nextW / 12) * 100) / 100) *
            rootWidth;
          const res = computeAlignmentGuides(
            {
              id: block.id,
              left: leftPx,
              top: block.y ?? 0,
              width: (nextW / 12) * rootWidth,
              height: activeHeight,
            },
            otherRects,
            {
              allowSnapX: false,
              allowSnapY: false,
              snapThreshold: 8,
              canvasWidth: rootWidth,
            }
          );
          setGuides(res.guides, 1800);
        });
      },

      clearGuides() {
        setGuides([]);
      },
    }),
    [measureCanvasBlocks, setGuides]
  );

  const isFree =
    slide.blocks.length > 0 && slide.blocks.every((b) => b.y != null);

  const visualOrder = React.useMemo(
    () => (isFree ? computeVisualOrder(slide.blocks) : null),
    [isFree, slide.blocks]
  );

  const onUpdateLayoutRef = React.useRef(onUpdateBlocksLayout);
  React.useEffect(() => {
    onUpdateLayoutRef.current = onUpdateBlocksLayout;
  }, [onUpdateBlocksLayout]);

  const onSelectBlockRef = React.useRef(onSelectBlock);
  React.useEffect(() => {
    onSelectBlockRef.current = onSelectBlock;
  }, [onSelectBlock]);

  const applyLayoutGeometry = React.useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    if (slide.blocks.length === 0) {
      root.style.height = '';
      return;
    }

    const isMobile = window.innerWidth < 640;
    const children = Array.from(root.children).filter((el) =>
      el.classList.contains('blk')
    ) as HTMLElement[];

    if (!isFree || isMobile) {
      root.style.height = '';
      children.forEach((el) => {
        if (isMobile) el.style.top = '';
      });
      return;
    }

    const isActivelyDragging = Boolean(dragStateRef.current?.activated);
    const resolvedTops =
      !isActivelyDragging && root.offsetWidth > 0
        ? computeReflowPositions(
            slide.blocks
              .map((b) => {
                const el = children.find((c) => c.dataset.id === b.id);
                if (!el || b.y == null) return null;
                return {
                  id: b.id,
                  x: b.x ?? 0,
                  y: b.y,
                  w: b.w,
                  collapsedHeight: el.offsetHeight,
                  extraExpandedHeight: 0,
                };
              })
              .filter((x): x is NonNullable<typeof x> => x !== null)
          )
        : null;

    let bottom = 0;
    let didResolveOverlap = false;
    const nextBlocks = resolvedTops
      ? slide.blocks.map((b) => {
          const el = children.find((c) => c.dataset.id === b.id);
          const storedY = Math.max(0, Math.round(b.y ?? 0));
          const resolvedY = resolvedTops[b.id] ?? storedY;
          if (el) {
            el.style.top = `${resolvedY}px`;
            bottom = Math.max(bottom, resolvedY + el.offsetHeight);
          }
          if (b.y != null && resolvedY !== storedY) {
            didResolveOverlap = true;
            return { ...b, y: resolvedY };
          }
          return b;
        })
      : null;

    if (!nextBlocks) {
      for (const b of slide.blocks) {
        const el = children.find((c) => c.dataset.id === b.id);
        if (!el) continue;
        const top = Math.max(0, b.y ?? 0);
        el.style.top = `${top}px`;
        bottom = Math.max(bottom, top + el.offsetHeight);
      }
    }

    root.style.height = `${bottom + 80}px`;

    if (didResolveOverlap && nextBlocks) {
      onUpdateLayoutRef.current(nextBlocks);
    }
  }, [slide.blocks, isFree]);

  const applyLayoutGeometryRef = React.useRef(applyLayoutGeometry);
  React.useEffect(() => {
    applyLayoutGeometryRef.current = applyLayoutGeometry;
  }, [applyLayoutGeometry]);

  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (slide.blocks.length === 0) {
      root.style.height = '';
      return;
    }

    const isMobile = window.innerWidth < 640;
    const needsPlacement = slide.blocks.some((b) => b.y == null);
    if (needsPlacement && !isMobile && root.offsetWidth > 0) {
      const rw = root.offsetWidth || 1;
      const offsetTop = slide.vc ? root.offsetTop : 0;
      let maxBottom = 0;
      const children = Array.from(root.children).filter((el) =>
        el.classList.contains('blk')
      ) as HTMLElement[];

      let didChange = false;
      const updated = slide.blocks.map((b) => {
        const el = children.find((c) => c.dataset.id === b.id);
        if (!el) return b;
        if (b.y != null) {
          maxBottom = Math.max(maxBottom, b.y + el.offsetHeight);
          return b;
        }
        didChange = true;
        if (slide.blocks.every((x) => x.y == null)) {
          const xPct = Number(((el.offsetLeft / rw) * 100).toFixed(2));
          const yPx = Math.round(el.offsetTop + offsetTop);
          const wCols = clamp(
            Math.round(((el.offsetWidth / rw) * 24) / 2),
            1,
            12
          );
          maxBottom = Math.max(maxBottom, yPx + el.offsetHeight);
          return { ...b, x: xPct, y: yPx, w: wCols };
        }
        const yPx = Math.round(maxBottom + 16);
        maxBottom = yPx + el.offsetHeight;
        return { ...b, x: 0, y: yPx };
      });

      if (didChange) {
        onUpdateLayoutRef.current(updated);
      }
      return;
    }

    applyLayoutGeometry();
  }, [slide, applyLayoutGeometry]);

  React.useEffect(() => {
    let rafId: number | null = null;
    const scheduleGeometry = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        applyLayoutGeometry();
      });
    };

    window.addEventListener('resize', scheduleGeometry);
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(scheduleGeometry);
    }

    let ro: ResizeObserver | null = null;
    const root = rootRef.current;
    if (root && typeof ResizeObserver !== 'undefined') {
      let lastRootWidth = root.offsetWidth;
      ro = new ResizeObserver((entries) => {
        let shouldUpdate = false;
        for (const entry of entries) {
          if (entry.target === root) {
            const nextWidth = Math.round(entry.contentRect.width);
            if (nextWidth !== lastRootWidth) {
              lastRootWidth = nextWidth;
              shouldUpdate = true;
            }
          } else {
            shouldUpdate = true;
          }
        }
        if (shouldUpdate) {
          scheduleGeometry();
        }
      });
      ro.observe(root);
      Array.from(root.children).forEach((el) => {
        if (el.classList.contains('blk')) ro?.observe(el);
      });
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', scheduleGeometry);
      ro?.disconnect();
    };
  }, [applyLayoutGeometry, slide.id, slide.blocks.length]);

  React.useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const d = dragStateRef.current;
      if (!d) return;

      if (!d.activated) {
        if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 4) {
          return;
        }
        d.activated = true;
        onSelectBlockRef.current(d.blockId);
      }

      const scrollEl = rootRef.current?.closest('.pres-scroll') as HTMLElement | null;
      if (scrollEl) {
        const sr = scrollEl.getBoundingClientRect();
        if (e.clientY < sr.top + 48) scrollEl.scrollBy(0, -12);
        else if (e.clientY > sr.bottom - 48) scrollEl.scrollBy(0, 12);
      } else {
        if (e.clientY < 90) window.scrollBy(0, -12);
        else if (e.clientY > window.innerHeight - 90) window.scrollBy(0, 12);
      }

      if (d.kind === 'resize') {
        const raw = d.origW + (e.clientX - d.startX) / d.colWidth;
        const nextW = clamp(Math.round(raw * 4) / 4, 1, 12);
        const activeEl = rootRef.current
          ? (Array.from(rootRef.current.children).find(
              (el) =>
                el.classList.contains('blk') &&
                (el as HTMLElement).dataset.id === d.blockId
            ) as HTMLElement | undefined)
          : undefined;
        const resizedLeft =
          (clamp(d.origX, 0, 100 - (nextW / 12) * 100) / 100) * d.rootWidth;
        const resizedWidth = (nextW / 12) * d.rootWidth;
        const resizedHeight = activeEl?.offsetHeight || d.activeHeight;
        const res = computeAlignmentGuides(
          {
            id: d.blockId,
            left: resizedLeft,
            top: d.origY,
            width: resizedWidth,
            height: resizedHeight,
          },
          d.otherRects,
          {
            allowSnapX: false,
            allowSnapY: false,
            snapThreshold: 8,
            canvasWidth: d.rootWidth,
          }
        );
        setGuides(res.guides);
        const clampedX = Number(
          clamp(d.origX, 0, 100 - (nextW / 12) * 100).toFixed(2)
        );
        d.latestBlocks = d.latestBlocks.map((b) =>
          b.id === d.blockId ? { ...b, w: nextW, x: clampedX } : b
        );
        onUpdateLayoutRef.current(d.latestBlocks);
      } else {
        const currentScrollY = scrollEl ? scrollEl.scrollTop : window.scrollY;
        const maxPct = 100 - (d.origW / 12) * 100;
        const rawNextX = clamp(
          d.origX + ((e.clientX - d.startX) / d.rootWidth) * 100,
          0,
          maxPct
        );
        const rawNextY = Math.max(
          0,
          Math.round(
            d.origY + e.clientY - d.startY + currentScrollY - d.startScrollY
          )
        );
        const res = computeAlignmentGuides(
          {
            id: d.blockId,
            left: (rawNextX / 100) * d.rootWidth,
            top: rawNextY,
            width: d.activeWidth,
            height: d.activeHeight,
          },
          d.otherRects,
          {
            snapThreshold: 6,
            canvasWidth: d.rootWidth,
            maxLeft: (maxPct / 100) * d.rootWidth,
          }
        );
        const nextX = Number(
          clamp((res.snappedLeft / d.rootWidth) * 100, 0, maxPct).toFixed(2)
        );
        const nextY = Math.max(0, Math.round(res.snappedTop));
        setGuides(res.guides);
        d.latestBlocks = d.latestBlocks.map((b) =>
          b.id === d.blockId ? { ...b, x: nextX, y: nextY } : b
        );
        onUpdateLayoutRef.current(d.latestBlocks);
      }
    };

    const onPointerUp = () => {
      const d = dragStateRef.current;
      if (!d) return;
      dragStateRef.current = null;
      if (!d.activated) return;
      dragEndedAtRef.current = Date.now();
      setGuides([]);
      applyLayoutGeometryRef.current();
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      dragStateRef.current = null;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [setGuides]);

  const startDrag = (
    e: React.PointerEvent,
    kind: 'move' | 'resize',
    block: Block,
    immediate = true
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (!isFree || window.innerWidth < 640) return;
    if (immediate) {
      e.preventDefault();
      e.stopPropagation();
    }
    clearGuideTimer();
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const measured = measureCanvasBlocks(block.id, block.w);
    const rootWidth = measured?.rootWidth ?? (root.offsetWidth || 1);
    const activeWidth = measured?.activeWidth ?? (block.w / 12) * rootWidth;
    const activeHeight = measured?.activeHeight ?? 60;
    const otherRects = measured?.otherRects ?? [];

    const scrollEl = root.closest('.pres-scroll') as HTMLElement | null;
    dragStateRef.current = {
      kind,
      blockId: block.id,
      activated: immediate,
      startX: e.clientX,
      startY: e.clientY,
      startScrollY: scrollEl ? scrollEl.scrollTop : window.scrollY,
      origX: clamp(block.x ?? 0, 0, 100 - (block.w / 12) * 100),
      origY: Math.max(0, Math.round(block.y ?? 0)),
      origW: block.w,
      rootWidth,
      colWidth: Math.max(1, rect.width / 12),
      activeWidth,
      activeHeight,
      otherRects,
      latestBlocks: slide.blocks,
    };
  };

  const handleSelectBoxChild = React.useCallback(
    (childId: string, e: React.MouseEvent) => {
      e.stopPropagation();
      if (Date.now() - dragEndedAtRef.current < 250) return;
      onSelectBlock(childId);
    },
    [onSelectBlock]
  );

  let ddCounter = 0;

  return (
    <motion.section
      key={slide.id}
      initial={{ opacity: 0.96 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: theme === 'default' ? 0.22 : 0.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`slide ${slide.vc && !isFree ? 'vc' : ''}`}
      onClick={() => {
        setGuides([]);
        onSelectBlock(null);
      }}
    >
      <div
        ref={rootRef}
        data-testid="slide-canvas"
        className={`cv root ${
          isFree ? 'free max-sm:!flex max-sm:!flex-col max-sm:!gap-3.5 max-sm:!h-auto' : ''
        } lay`}
      >
        {slide.blocks.length === 0 && (
          <div className="col-span-12 flex flex-col items-center justify-center min-h-[260px] text-center px-4 opacity-60">
            <p className="text-base font-medium m-0">Slide masih kosong.</p>
            <p className="text-sm mt-1 m-0">
              Tambahkan komponen lewat mode Isi terlebih dahulu.
            </p>
          </div>
        )}
        {slide.blocks.map((b) => {
          const ddNumber = b.t === 'dd' ? ++ddCounter : 0;
          const isSelected = selectedBlockId === b.id;
          const freeStyle: React.CSSProperties =
            isFree && b.y != null
              ? ({
                  left: `${clamp(b.x ?? 0, 0, 100 - (b.w / 12) * 100)}%`,
                  top: `${b.y}px`,
                  width: `${(b.w / 12) * 100}%`,
                  '--mob-ord': visualOrder?.[b.id] ?? 0,
                } as React.CSSProperties)
              : {
                  gridColumn: `span ${clamp(Math.round(b.w), 1, 12)}`,
                };

          return (
            <div
              key={b.id}
              data-id={b.id}
              style={freeStyle}
              className={`blk max-sm:!static max-sm:!w-full ${
                isSelected ? 'sel' : ''
              }`}
              onPointerDown={(e) => {
                if (e.pointerType === 'touch') return;
                const target = e.target as HTMLElement | null;
                if (target?.closest('.mv, .rz')) return;
                startDrag(e, 'move', b, false);
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (Date.now() - dragEndedAtRef.current < 250) return;
                onSelectBlock(b.id);
              }}
            >
              <SlideBlockContent
                block={b}
                ddNumber={ddNumber}
                live={false}
                theme={theme}
                selectedBlockId={selectedBlockId}
                onSelectBoxChild={handleSelectBoxChild}
                onTermClick={NOOP}
                onModalClick={NOOP}
                onImageZoom={NOOP}
              />

              {isSelected && (
                <>
                  <button
                    type="button"
                    className="mv"
                    aria-label="Geser posisi blok"
                    onPointerDown={(e) => startDrag(e, 'move', b)}
                  >
                    <Move className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="rz"
                    aria-label="Ubah lebar blok"
                    onPointerDown={(e) => startDrag(e, 'resize', b)}
                  >
                    <Scaling className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="wb">{b.w}/12</span>
                </>
              )}
            </div>
          );
        })}

        {alignmentGuides.map((g, idx) => (
          <div
            key={`${g.orientation}-${g.kind}-${g.position}-${idx}`}
            data-testid="alignment-guide"
            data-orientation={g.orientation}
            data-kind={g.kind}
            aria-hidden="true"
            className={`align-guide ${
              g.orientation === 'horizontal'
                ? 'align-guide-h'
                : 'align-guide-v'
            } align-guide-${g.kind}`}
            style={
              g.orientation === 'horizontal'
                ? {
                    left: `${g.start}px`,
                    top: `${g.position}px`,
                    width: `${Math.max(0, g.end - g.start)}px`,
                  }
                : {
                    top: `${g.start}px`,
                    left: `${g.position}px`,
                    height: `${Math.max(0, g.end - g.start)}px`,
                  }
            }
          />
        ))}
      </div>
    </motion.section>
  );
}
