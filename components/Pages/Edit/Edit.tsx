'use client';

import React from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bold,
  BookOpen,
  ChevronDown,
  Copy,
  Download,
  Eye,
  FileCode2,
  FileJson,
  FolderOpen,
  ImagePlus,
  Italic,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Underline,
  Upload,
} from 'lucide-react';
import {
  BLOCK_NAMES,
  CONTAINER_ADD_BLOCK_TYPES,
  MODAL_ADD_BLOCK_TYPES,
  PAGE_CONTENT_EDITOR_LABELS,
  SLIDE_ADD_BLOCK_TYPES,
  TEXT_ALIGN_OPTIONS,
  TEXT_SIZE_OPTIONS,
} from '@/lib/data/page-content-editor';
import {
  createBlock,
  createChartBlock,
  getSlideTitle,
} from '@/lib/core/pages/edit/edit';
import { formatChartEditorTitle } from '@/lib/core/pages/presentation/chart';
import type {
  Block,
  ChartType,
  Deck,
  Slide,
  TextAlign,
} from '@/lib/types/deck';
import { ChartBlockEditor } from './Chart/Chart';
import { PageEditChartModal } from './Chart/Modal';
import { TableBlockEditor } from './Table/Table';
import { PageContentEditorGuide } from './Guides';
import { MarkupText } from './Markup/Text';

interface PageContentEditorProps {
  deck: Deck;
  slideIndex: number;
  onSelectSlide: (idx: number) => void;
  onAddSlide: () => void;
  onDuplicateSlide: () => void;
  onDeleteSlide: () => void;
  onMoveSlide: (delta: -1 | 1) => void;
  onSlideHeaderTitleChange: (title: string) => void;
  onUpdateBlock: (blockId: string, updater: (b: Block) => Block) => void;
  onAddBlock: (block: Block, targetOwnerId?: string) => void;
  onDeleteBlock: (blockId: string, hasChildren: boolean) => void;
  onExportHtml: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onImportHtml: (htmlText: string) => boolean;
  onResetDeck: () => void;
  onToast: (message: string) => void;
}

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const result = reader.result as string;
      if (/svg|gif/i.test(file.type)) {
        if (file.size > 1_500_000) {
          reject(new Error('File SVG/GIF terlalu besar (maks 1,5 MB).'));
          return;
        }
        resolve(result);
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung browser ini.'));
      img.onload = () => {
        const scale = Math.min(1, 2000 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        const keepAlpha = /png|webp/i.test(file.type);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        if (!keepAlpha) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(
          keepAlpha
            ? canvas.toDataURL('image/webp', 0.9)
            : canvas.toDataURL('image/jpeg', 0.85)
        );
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

function RichMarkupTextarea({
  blockId,
  value,
  placeholder,
  align,
  isBold,
  isItalic,
  isUnderline,
  sizeClass,
  onChange,
  onToggleBold,
  onToggleItalic,
  onToggleUnderline,
  onChangeAlign,
  onChangeSize,
  allowWholeBlockStyle,
}: {
  blockId: string;
  value: string;
  placeholder: string;
  align?: TextAlign;
  isBold?: boolean;
  isItalic?: boolean;
  isUnderline?: boolean;
  sizeClass?: string;
  onChange: (val: string) => void;
  onToggleBold?: () => void;
  onToggleItalic?: () => void;
  onToggleUnderline?: () => void;
  onChangeAlign?: (a: TextAlign) => void;
  onChangeSize?: (s: 's' | 'm' | 'l' | 'xl') => void;
  allowWholeBlockStyle: boolean;
}) {
  const [showTools, setShowTools] = React.useState(false);
  const [showPreview, setShowPreview] = React.useState(false);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const wrapSelection = (before: string, after: string, fallbackText: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChange(value + before + fallbackText + after);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const selected = value.slice(start, end) || fallbackText;
    const next =
      value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(next);
    window.requestAnimationFrame(() => {
      el.focus();
      const cursor = start + before.length + selected.length;
      el.setSelectionRange(start + before.length, cursor);
    });
  };

  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            className={`pbtn sm ${showTools ? 'on' : ''}`}
            onClick={() => setShowTools((v) => !v)}
          >
            {PAGE_CONTENT_EDITOR_LABELS.rte.formatTextButton}
          </button>
          <button
            type="button"
            className="pbtn sm"
            onClick={() =>
              wrapSelection('[[', ']]', PAGE_CONTENT_EDITOR_LABELS.rte.aiTermFallback)
            }
            title={PAGE_CONTENT_EDITOR_LABELS.rte.aiTermTitle}
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>{PAGE_CONTENT_EDITOR_LABELS.rte.aiTermButton}</span>
          </button>
          <button
            type="button"
            className="pbtn sm"
            onClick={() =>
              wrapSelection('[[[', ']]]', PAGE_CONTENT_EDITOR_LABELS.rte.modalFallback)
            }
            title={PAGE_CONTENT_EDITOR_LABELS.rte.modalTitle}
          >
            <span>{PAGE_CONTENT_EDITOR_LABELS.rte.modalButton}</span>
          </button>
        </div>

        <button
          type="button"
          className={`pbtn sm ${showPreview ? 'on' : ''}`}
          onClick={() => setShowPreview((v) => !v)}
          aria-pressed={showPreview}
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{PAGE_CONTENT_EDITOR_LABELS.rte.previewButton}</span>
        </button>
      </div>

      {showTools && (
        <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg border border-current/20 bg-black/5">
          <button
            type="button"
            className={`pbtn sm ${allowWholeBlockStyle && isBold ? 'on' : ''}`}
            onClick={() => {
              const el = textareaRef.current;
              const hasSel = el && el.selectionStart !== el.selectionEnd;
              if (hasSel)
                wrapSelection('**', '**', PAGE_CONTENT_EDITOR_LABELS.rte.selectionFallback);
              else if (allowWholeBlockStyle && onToggleBold) onToggleBold();
              else wrapSelection('**', '**', PAGE_CONTENT_EDITOR_LABELS.rte.boldFallback);
            }}
            aria-label={PAGE_CONTENT_EDITOR_LABELS.rte.boldAriaLabel}
            title={PAGE_CONTENT_EDITOR_LABELS.rte.boldAriaLabel}
          >
            <Bold className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`pbtn sm ${allowWholeBlockStyle && isItalic ? 'on' : ''}`}
            onClick={() => {
              const el = textareaRef.current;
              const hasSel = el && el.selectionStart !== el.selectionEnd;
              if (hasSel)
                wrapSelection('*', '*', PAGE_CONTENT_EDITOR_LABELS.rte.selectionFallback);
              else if (allowWholeBlockStyle && onToggleItalic) onToggleItalic();
              else wrapSelection('*', '*', PAGE_CONTENT_EDITOR_LABELS.rte.italicFallback);
            }}
            aria-label={PAGE_CONTENT_EDITOR_LABELS.rte.italicAriaLabel}
            title={PAGE_CONTENT_EDITOR_LABELS.rte.italicAriaLabel}
          >
            <Italic className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`pbtn sm ${allowWholeBlockStyle && isUnderline ? 'on' : ''}`}
            onClick={() => {
              const el = textareaRef.current;
              const hasSel = el && el.selectionStart !== el.selectionEnd;
              if (hasSel)
                wrapSelection('__', '__', PAGE_CONTENT_EDITOR_LABELS.rte.selectionFallback);
              else if (allowWholeBlockStyle && onToggleUnderline) onToggleUnderline();
              else wrapSelection('__', '__', PAGE_CONTENT_EDITOR_LABELS.rte.underlineFallback);
            }}
            aria-label={PAGE_CONTENT_EDITOR_LABELS.rte.underlineAriaLabel}
            title={PAGE_CONTENT_EDITOR_LABELS.rte.underlineAriaLabel}
          >
            <Underline className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {TEXT_SIZE_OPTIONS.map((sz) => (
            <button
              key={sz}
              type="button"
              className={`pbtn sm ${
                allowWholeBlockStyle && sizeClass === sz ? 'on' : ''
              }`}
              onClick={() => {
                const el = textareaRef.current;
                const hasSel = el && el.selectionStart !== el.selectionEnd;
                if (hasSel)
                  wrapSelection(
                    `{${sz}}`,
                    `{/${sz}}`,
                    PAGE_CONTENT_EDITOR_LABELS.rte.selectionFallback
                  );
                else if (allowWholeBlockStyle && onChangeSize) onChangeSize(sz);
                else
                  wrapSelection(
                    `{${sz}}`,
                    `{/${sz}}`,
                    PAGE_CONTENT_EDITOR_LABELS.rte.selectionFallback
                  );
              }}
            >
              {sz.toUpperCase()}
            </button>
          ))}

          {onChangeAlign && (
            <>
              <button
                type="button"
                className={`pbtn sm ${align === 'l' ? 'on' : ''}`}
                onClick={() => onChangeAlign('l')}
                aria-label={TEXT_ALIGN_OPTIONS[0].label}
              >
                <AlignLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`pbtn sm ${align === 'c' ? 'on' : ''}`}
                onClick={() => onChangeAlign('c')}
                aria-label={TEXT_ALIGN_OPTIONS[1].label}
              >
                <AlignCenter className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`pbtn sm ${align === 'r' ? 'on' : ''}`}
                onClick={() => onChangeAlign('r')}
                aria-label={TEXT_ALIGN_OPTIONS[2].label}
              >
                <AlignRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}

      <textarea
        ref={textareaRef}
        id={`rte-${blockId}`}
        rows={3}
        className="ptarea leading-relaxed"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {showPreview && (
        <div className="p-3 rounded-lg border border-current/20 bg-[var(--card)] text-sm">
          <div className="text-xs font-mono opacity-60 mb-1">
            {PAGE_CONTENT_EDITOR_LABELS.rte.previewHeading}
          </div>
          {value ? (
            <div
              className={`${allowWholeBlockStyle && isBold ? 'bd' : ''} ${
                allowWholeBlockStyle && isItalic ? 'it' : ''
              } ${allowWholeBlockStyle && isUnderline ? 'ul' : ''}`}
            >
              <MarkupText text={value} live={false} />
            </div>
          ) : (
            <span className="italic opacity-55">
              {PAGE_CONTENT_EDITOR_LABELS.rte.emptyPreview}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function IoActionPopover({
  label,
  icon,
  importLabel,
  exportLabel,
  active = false,
  onImport,
  onExport,
}: {
  label: string;
  icon: React.ReactNode;
  importLabel: string;
  exportLabel: string;
  active?: boolean;
  onImport: () => void;
  onExport: () => void;
}) {
  const popoverId = React.useId();
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popoverRef = React.useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = React.useState(false);

  const positionFallback = React.useCallback(() => {
    const trigger = triggerRef.current;
    const pop = popoverRef.current;
    if (!trigger || !pop) return;
    if (typeof CSS !== 'undefined' && CSS.supports('position-area', 'block-end')) {
      return;
    }
    const tr = trigger.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    const gap = 6;
    const fitsBelow = tr.bottom + gap + pr.height <= window.innerHeight - 8;
    const top = fitsBelow
      ? tr.bottom + gap
      : Math.max(8, tr.top - gap - pr.height);
    const left = Math.max(
      8,
      Math.min(tr.left, window.innerWidth - pr.width - 8)
    );
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }, []);

  React.useEffect(() => {
    const pop = popoverRef.current;
    if (!pop) return;
    const onToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      const open = toggleEvent.newState === 'open';
      setIsOpen(open);
      if (open) {
        positionFallback();
      }
    };
    pop.addEventListener('toggle', onToggle);
    return () => pop.removeEventListener('toggle', onToggle);
  }, [positionFallback]);

  React.useEffect(() => {
    if (!isOpen) return;
    if (typeof CSS !== 'undefined' && CSS.supports('position-area', 'block-end')) {
      return;
    }
    window.addEventListener('resize', positionFallback);
    window.addEventListener('scroll', positionFallback, true);
    return () => {
      window.removeEventListener('resize', positionFallback);
      window.removeEventListener('scroll', positionFallback, true);
    };
  }, [isOpen, positionFallback]);

  const closePopover = () => {
    popoverRef.current?.hidePopover?.();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`pbtn ${isOpen || active ? 'on' : ''}`}
        aria-expanded={isOpen}
        popoverTarget={popoverId}
      >
        {icon}
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        className="io-popover"
      >
        <button
          type="button"
          className="io-popover-item"
          onClick={() => {
            closePopover();
            onImport();
          }}
        >
          <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{importLabel}</span>
        </button>
        <button
          type="button"
          className="io-popover-item"
          onClick={() => {
            closePopover();
            onExport();
          }}
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{exportLabel}</span>
        </button>
      </div>
    </>
  );
}

export function PageContentEditor({
  deck,
  slideIndex,
  onSelectSlide,
  onAddSlide,
  onDuplicateSlide,
  onDeleteSlide,
  onMoveSlide,
  onSlideHeaderTitleChange,
  onUpdateBlock,
  onAddBlock,
  onDeleteBlock,
  onExportHtml,
  onExportJson,
  onImportJson,
  onImportHtml,
  onResetDeck,
  onToast,
}: PageContentEditorProps) {
  const slide: Slide = deck.slides[slideIndex];
  const jsonInputRef = React.useRef<HTMLInputElement>(null);
  const htmlInputRef = React.useRef<HTMLInputElement>(null);
  const imgInputRef = React.useRef<HTMLInputElement>(null);
  const [showHtmlImport, setShowHtmlImport] = React.useState(false);
  const [pastedHtml, setPastedHtml] = React.useState('');
  const [guideOpen, setGuideOpen] = React.useState(false);
  const [chartPickerState, setChartPickerState] = React.useState<
    | { kind: 'add'; ownerId?: string }
    | { kind: 'change-type'; blockId: string; currentType: ChartType }
    | null
  >(null);
  const pendingImgTargetRef = React.useRef<{
    kind: 'add' | 'replace';
    id?: string;
  } | null>(null);

  const pickImage = (target: { kind: 'add' | 'replace'; id?: string }) => {
    pendingImgTargetRef.current = target;
    if (imgInputRef.current) {
      imgInputRef.current.value = '';
      imgInputRef.current.click();
    }
  };

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const target = pendingImgTargetRef.current;
    if (!file || !target) return;
    try {
      const dataUrl = await compressImageFile(file);
      if (target.kind === 'add') {
        const block = createBlock('img');
        if (block.t === 'img') block.src = dataUrl;
        onAddBlock(block, target.id);
      } else if (target.id) {
        onUpdateBlock(target.id, (b) =>
          b.t === 'img' ? { ...b, src: dataUrl } : b
        );
      }
    } catch (err) {
      onToast(
        err instanceof Error
          ? err.message
          : 'Gambar gagal dibaca oleh browser.'
      );
    }
  };

  const renderAddButtons = (
    ownerId: string | undefined,
    types: Array<Block['t']>,
    extraClass = 'mt-3'
  ) => (
    <div className={`flex flex-wrap gap-2 ${extraClass}`}>
      {types.map((t) => (
        <button
          key={t}
          type="button"
          className="pbtn sm"
          onClick={() => {
            if (t === 'img') {
              pickImage({ kind: 'add', id: ownerId });
            } else if (t === 'chart') {
              setChartPickerState({ kind: 'add', ownerId });
            } else {
              onAddBlock(createBlock(t), ownerId);
            }
          }}
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{BLOCK_NAMES[t]}</span>
        </button>
      ))}
    </div>
  );

  const renderBlockList = (list: Block[]): React.ReactNode => {
    let ddCount = 0;
    let titleCount = 0;
    return list.map((item) =>
      renderBlockEditor(
        item,
        item.t === 'dd' ? ++ddCount : 0,
        item.t === 'title' ? ++titleCount : 0
      )
    );
  };

  const renderBlockEditor = (
    b: Block,
    ddNumber = 1,
    titleNumber = 1
  ): React.ReactNode => {
    const editorBlockTitle =
      b.t === 'chart' ? formatChartEditorTitle(b.chartType) : BLOCK_NAMES[b.t];
    return (
      <div key={b.id} className="ec space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="text-sm">{editorBlockTitle}</strong>
          <div className="flex items-center gap-1.5">
            {b.t === 'chart' && (
              <button
                type="button"
                className="pbtn sm"
                onClick={() =>
                  setChartPickerState({
                    kind: 'change-type',
                    blockId: b.id,
                    currentType: b.chartType,
                  })
                }
              >
                <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PAGE_CONTENT_EDITOR_LABELS.chart.changeTypeButton}</span>
              </button>
            )}
            <button
              type="button"
              className="pbtn sm"
              onClick={() =>
                onDeleteBlock(
                  b.id,
                  b.t === 'box' && b.children.length > 0
                )
              }
              aria-label={`${PAGE_CONTENT_EDITOR_LABELS.block.deleteAriaPrefix} ${editorBlockTitle}`}
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{PAGE_CONTENT_EDITOR_LABELS.block.deleteButton}</span>
            </button>
          </div>
        </div>

        {b.t === 'text' && (
          <RichMarkupTextarea
            blockId={b.id}
            value={b.text}
            placeholder={PAGE_CONTENT_EDITOR_LABELS.block.textPlaceholder}
            align={b.align}
            isBold={b.b}
            isItalic={b.i}
            isUnderline={b.u}
            sizeClass={b.size}
            allowWholeBlockStyle={true}
            onChange={(val) =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'text' ? { ...prev, text: val } : prev
              )
            }
            onToggleBold={() =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'text' ? { ...prev, b: !prev.b } : prev
              )
            }
            onToggleItalic={() =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'text' ? { ...prev, i: !prev.i } : prev
              )
            }
            onToggleUnderline={() =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'text' ? { ...prev, u: !prev.u } : prev
              )
            }
            onChangeAlign={(al) =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'text' ? { ...prev, align: al } : prev
              )
            }
            onChangeSize={(sz) =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'text' ? { ...prev, size: sz } : prev
              )
            }
          />
        )}

        {b.t === 'title' && (
          <div className="space-y-2">
            <input
              type="text"
              className={`pinput-bt ${b.align ? `a-${b.align}` : ''}`}
              placeholder={PAGE_CONTENT_EDITOR_LABELS.block.titlePlaceholder}
              aria-label={`${PAGE_CONTENT_EDITOR_LABELS.block.titleAriaPrefix} ${titleNumber}`}
              value={b.text}
              onChange={(e) => {
                const val = e.target.value;
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'title' ? { ...prev, text: val } : prev
                );
              }}
            />
            <div className="flex flex-wrap items-center gap-1.5">
              {TEXT_ALIGN_OPTIONS.map(({ value, label }) => {
                const Icon =
                  value === 'l'
                    ? AlignLeft
                    : value === 'c'
                      ? AlignCenter
                      : AlignRight;
                return (
                  <button
                    key={value}
                    type="button"
                    className={`pbtn sm ${(b.align || 'l') === value ? 'on' : ''}`}
                    onClick={() =>
                      onUpdateBlock(b.id, (prev) =>
                        prev.t === 'title' ? { ...prev, align: value } : prev
                      )
                    }
                    aria-label={label}
                    title={label}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {b.t === 'point' && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                className="pinput !w-20 sm:!w-24 shrink-0 text-center font-bold"
                placeholder="•"
                aria-label={PAGE_CONTENT_EDITOR_LABELS.block.pointBadgeAria}
                title={PAGE_CONTENT_EDITOR_LABELS.block.pointBadgeTitle}
                value={b.badge ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateBlock(b.id, (prev) =>
                    prev.t === 'point' ? { ...prev, badge: val } : prev
                  );
                }}
              />
              <span className="text-xs opacity-70">
                {PAGE_CONTENT_EDITOR_LABELS.block.pointBadgeHint}
              </span>
            </div>
            <RichMarkupTextarea
              blockId={b.id}
              value={b.text}
              placeholder={PAGE_CONTENT_EDITOR_LABELS.block.pointTextPlaceholder}
              align={b.align || 'l'}
              allowWholeBlockStyle={false}
              onChange={(val) =>
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'point' ? { ...prev, text: val } : prev
                )
              }
              onChangeAlign={(al) =>
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'point' ? { ...prev, align: al } : prev
                )
              }
            />
          </div>
        )}

        {b.t === 'dd' && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                className="pinput !w-20 sm:!w-24 shrink-0 text-center font-bold"
                placeholder={String(ddNumber)}
                aria-label={PAGE_CONTENT_EDITOR_LABELS.block.ddBadgeAria}
                title={PAGE_CONTENT_EDITOR_LABELS.block.ddBadgeTitle}
                value={b.badge ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateBlock(b.id, (prev) =>
                    prev.t === 'dd' ? { ...prev, badge: val } : prev
                  );
                }}
              />
              <input
                type="text"
                className="pinput flex-1 min-w-0 font-semibold"
                placeholder={PAGE_CONTENT_EDITOR_LABELS.block.ddTitlePlaceholder}
                aria-label={PAGE_CONTENT_EDITOR_LABELS.block.ddTitleAria}
                value={b.text}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateBlock(b.id, (prev) =>
                    prev.t === 'dd' ? { ...prev, text: val } : prev
                  );
                }}
              />
            </div>
            <RichMarkupTextarea
              blockId={b.id}
              value={b.detail}
              placeholder={PAGE_CONTENT_EDITOR_LABELS.block.ddDetailPlaceholder}
              align={b.align || 'l'}
              allowWholeBlockStyle={false}
              onChange={(val) =>
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'dd' ? { ...prev, detail: val } : prev
                )
              }
              onChangeAlign={(al) =>
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'dd' ? { ...prev, align: al } : prev
                )
              }
            />
          </div>
        )}

        {b.t === 'img' && (
          <div className="space-y-2">
            {b.src && (
              <div className="im-frame im-frame-preview">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={b.src}
                  alt={b.alt || PAGE_CONTENT_EDITOR_LABELS.block.imgPreviewAlt}
                  className="im"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="pbtn sm"
                onClick={() => pickImage({ kind: 'replace', id: b.id })}
              >
                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {b.src
                    ? PAGE_CONTENT_EDITOR_LABELS.block.imgReplaceButton
                    : PAGE_CONTENT_EDITOR_LABELS.block.imgPickButton}
                </span>
              </button>
            </div>
            <input
              type="text"
              className="pinput text-sm"
              placeholder={PAGE_CONTENT_EDITOR_LABELS.block.imgAltPlaceholder}
              aria-label={PAGE_CONTENT_EDITOR_LABELS.block.imgAltAria}
              value={b.alt}
              onChange={(e) => {
                const val = e.target.value;
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'img' ? { ...prev, alt: val } : prev
                );
              }}
            />
          </div>
        )}

        {b.t === 'box' && (
          <div className="space-y-3">
            <input
              type="text"
              className="pinput-bt"
              placeholder={PAGE_CONTENT_EDITOR_LABELS.block.boxTitlePlaceholder}
              aria-label={PAGE_CONTENT_EDITOR_LABELS.block.boxTitleAria}
              value={b.title}
              onChange={(e) => {
                const val = e.target.value;
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'box' ? { ...prev, title: val } : prev
                );
              }}
            />
            <div className="space-y-3 pl-2">
              {renderBlockList(b.children)}
            </div>
            {renderAddButtons(b.id, CONTAINER_ADD_BLOCK_TYPES)}
          </div>
        )}

        {b.t === 'table' && (
          <TableBlockEditor
            block={b}
            onUpdate={(updater) =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'table' ? updater(prev) : prev
              )
            }
          />
        )}

        {b.t === 'chart' && (
          <ChartBlockEditor
            block={b}
            onUpdate={(updater) =>
              onUpdateBlock(b.id, (prev) =>
                prev.t === 'chart' ? updater(prev) : prev
              )
            }
          />
        )}

        {b.t === 'concl' && (
          <div className="space-y-2">
            <input
              type="text"
              className="pinput font-semibold"
              placeholder={PAGE_CONTENT_EDITOR_LABELS.block.conclLabelPlaceholder}
              aria-label={PAGE_CONTENT_EDITOR_LABELS.block.conclLabelAria}
              value={b.label}
              onChange={(e) => {
                const val = e.target.value;
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'concl' ? { ...prev, label: val } : prev
                );
              }}
            />
            <RichMarkupTextarea
              blockId={b.id}
              value={b.text}
              placeholder={PAGE_CONTENT_EDITOR_LABELS.block.conclTextPlaceholder}
              align={b.align || 'l'}
              allowWholeBlockStyle={false}
              onChange={(val) =>
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'concl' ? { ...prev, text: val } : prev
                )
              }
              onChangeAlign={(al) =>
                onUpdateBlock(b.id, (prev) =>
                  prev.t === 'concl' ? { ...prev, align: al } : prev
                )
              }
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="space-y-5">
      <input
        ref={imgInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageFile}
      />
      <input
        ref={jsonInputRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onImportJson(f);
          e.target.value = '';
        }}
      />
      <input
        ref={htmlInputRef}
        type="file"
        accept=".html,.htm,text/html"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) {
            const text = await f.text();
            if (onImportHtml(text)) {
              setShowHtmlImport(false);
              setPastedHtml('');
            }
          }
          e.target.value = '';
        }}
      />

      {/* Slide switcher strip */}
      <div className="flex flex-wrap items-center gap-2">
        {deck.slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`pbtn sm min-w-[40px] ${idx === slideIndex ? 'on' : ''}`}
            onClick={() => onSelectSlide(idx)}
            title={getSlideTitle(s)}
            aria-label={`${PAGE_CONTENT_EDITOR_LABELS.slide.selectSlideAriaPrefix} ${idx + 1}: ${getSlideTitle(s)}`}
          >
            {idx + 1}
          </button>
        ))}
        <button type="button" className="pbtn sm" onClick={onAddSlide}>
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{PAGE_CONTENT_EDITOR_LABELS.slide.addSlideButton}</span>
        </button>
      </div>

      {/* Slide actions above presentation title & slide name */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="pbtn sm w-[34px] h-[34px] !p-0"
          disabled={slideIndex <= 0}
          onClick={() => onMoveSlide(-1)}
          aria-label={PAGE_CONTENT_EDITOR_LABELS.slide.movePrevAria}
          title={PAGE_CONTENT_EDITOR_LABELS.slide.movePrevAria}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="pbtn sm w-[34px] h-[34px] !p-0"
          disabled={slideIndex >= deck.slides.length - 1}
          onClick={() => onMoveSlide(1)}
          aria-label={PAGE_CONTENT_EDITOR_LABELS.slide.moveNextAria}
          title={PAGE_CONTENT_EDITOR_LABELS.slide.moveNextAria}
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="pbtn sm h-[34px]"
          onClick={onDuplicateSlide}
        >
          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{PAGE_CONTENT_EDITOR_LABELS.slide.duplicateButton}</span>
        </button>
        <button
          type="button"
          className="pbtn sm h-[34px]"
          onClick={onDeleteSlide}
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{PAGE_CONTENT_EDITOR_LABELS.slide.deleteSlideButton}</span>
        </button>
        <button
          type="button"
          className="pbtn sm w-[34px] h-[34px] !p-0 ml-auto"
          onClick={() => setGuideOpen(true)}
          aria-label={PAGE_CONTENT_EDITOR_LABELS.slide.guideAria}
          title={PAGE_CONTENT_EDITOR_LABELS.slide.guideAria}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Per-slide Header Title */}
      <div>
        <label
          htmlFor="slide-header-title-input"
          className="block text-sm font-bold mb-1"
        >
          {PAGE_CONTENT_EDITOR_LABELS.slide.headerTitlePrefix} (
          {PAGE_CONTENT_EDITOR_LABELS.slide.headerTitlePagePrefix}{' '}
          {slideIndex + 1})
        </label>
        <input
          id="slide-header-title-input"
          type="text"
          className="pinput"
          placeholder={PAGE_CONTENT_EDITOR_LABELS.slide.headerTitlePlaceholder}
          value={
            typeof slide.headerTitle === 'string'
              ? slide.headerTitle
              : deck.title
          }
          onChange={(e) => onSlideHeaderTitleChange(e.target.value)}
        />
      </div>

      {/* Add component buttons directly below presentation title */}
      {renderAddButtons(undefined, SLIDE_ADD_BLOCK_TYPES, 'mt-0')}

      {/* Blocks */}
      <div className="pt-2">
        <h2 className="text-xl font-bold mb-3">
          {PAGE_CONTENT_EDITOR_LABELS.slide.sectionTitle}
        </h2>
        <div className="space-y-3">
          {renderBlockList(slide.blocks)}
        </div>
        {slide.blocks.length === 0 && (
          <p className="text-sm opacity-70 mt-2">
            {PAGE_CONTENT_EDITOR_LABELS.slide.emptySlideMessage}
          </p>
        )}
      </div>

      {/* Auto-detected Modals section */}
      {(slide.modals || []).length > 0 && (
        <div className="pt-4 border-t border-current/15 space-y-3">
          <div>
            <h2 className="text-xl font-bold m-0">
              {PAGE_CONTENT_EDITOR_LABELS.modals.sectionTitle}
            </h2>
          </div>
          <div className="space-y-4">
            {(slide.modals || []).map((m) => (
              <div key={m.id} className="card box space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider opacity-65">
                  {PAGE_CONTENT_EDITOR_LABELS.modals.itemBadge}
                </div>
                <div className="bt">
                  {m.title || (
                    <span className="italic opacity-55">
                      {PAGE_CONTENT_EDITOR_LABELS.modals.untitledLabel}
                    </span>
                  )}
                </div>
                <div className="space-y-3">
                  {renderBlockList(m.children)}
                </div>
                {m.children.length === 0 && (
                  <p className="text-xs opacity-70 m-0">
                    {PAGE_CONTENT_EDITOR_LABELS.modals.emptyModalMessage}
                  </p>
                )}
                {renderAddButtons(m.id, MODAL_ADD_BLOCK_TYPES)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Export / Import */}
      <div className="pt-4 border-t border-current/15 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <IoActionPopover
              label={PAGE_CONTENT_EDITOR_LABELS.io.htmlButton}
              icon={<FileCode2 className="w-4 h-4" aria-hidden="true" />}
              importLabel={PAGE_CONTENT_EDITOR_LABELS.io.importOption}
              exportLabel={PAGE_CONTENT_EDITOR_LABELS.io.exportOption}
              active={showHtmlImport}
              onImport={() => setShowHtmlImport(true)}
              onExport={onExportHtml}
            />
            <IoActionPopover
              label={PAGE_CONTENT_EDITOR_LABELS.io.jsonButton}
              icon={<FileJson className="w-4 h-4" aria-hidden="true" />}
              importLabel={PAGE_CONTENT_EDITOR_LABELS.io.importOption}
              exportLabel={PAGE_CONTENT_EDITOR_LABELS.io.exportOption}
              onImport={() => jsonInputRef.current?.click()}
              onExport={onExportJson}
            />
          </div>
          <button type="button" className="pbtn" onClick={onResetDeck}>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{PAGE_CONTENT_EDITOR_LABELS.io.resetDeckButton}</span>
          </button>
        </div>

        {showHtmlImport && (
          <div className="ec space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-sm">
                {PAGE_CONTENT_EDITOR_LABELS.io.htmlImportHeading}
              </strong>
              <button
                type="button"
                className="pbtn sm"
                onClick={() => htmlInputRef.current?.click()}
              >
                <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PAGE_CONTENT_EDITOR_LABELS.io.pickHtmlFileButton}</span>
              </button>
            </div>
            <textarea
              rows={5}
              className="ptarea font-mono text-xs leading-relaxed"
              placeholder={PAGE_CONTENT_EDITOR_LABELS.io.pasteHtmlPlaceholder}
              aria-label={PAGE_CONTENT_EDITOR_LABELS.io.pasteHtmlAria}
              value={pastedHtml}
              onChange={(e) => setPastedHtml(e.target.value)}
            />
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                className="pbtn sm"
                onClick={() => {
                  setShowHtmlImport(false);
                  setPastedHtml('');
                }}
              >
                {PAGE_CONTENT_EDITOR_LABELS.io.cancelButton}
              </button>
              <button
                type="button"
                className="pbtn sm on"
                disabled={!pastedHtml.trim()}
                onClick={() => {
                  if (onImportHtml(pastedHtml)) {
                    setShowHtmlImport(false);
                    setPastedHtml('');
                  }
                }}
              >
                {PAGE_CONTENT_EDITOR_LABELS.io.applyHtmlButton}
              </button>
            </div>
          </div>
        )}

      </div>

      <PageContentEditorGuide open={guideOpen} onClose={() => setGuideOpen(false)} />
      <PageEditChartModal
        open={chartPickerState !== null}
        mode={chartPickerState?.kind ?? 'add'}
        initialType={
          chartPickerState?.kind === 'change-type'
            ? chartPickerState.currentType
            : 'column'
        }
        onClose={() => setChartPickerState(null)}
        onConfirm={(chosenType) => {
          if (!chartPickerState) return;
          if (chartPickerState.kind === 'add') {
            onAddBlock(createChartBlock(chosenType), chartPickerState.ownerId);
          } else {
            onUpdateBlock(chartPickerState.blockId, (prev) =>
              prev.t === 'chart' ? { ...prev, chartType: chosenType } : prev
            );
          }
          setChartPickerState(null);
        }}
      />
    </section>
  );
}
