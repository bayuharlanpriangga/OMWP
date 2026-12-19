'use client';

import React from 'react';
import { Check, Palette } from 'lucide-react';
import type { WorkspaceMode } from '@/lib/types/deck';
import { PageFullscreen } from '../Page/Fullscreen/Fullscreen';

interface TopBarProps {
  title: string;
  mode: WorkspaceMode;
  onModeChange: (mode: WorkspaceMode) => void;
  onToast: (message: string) => void;
  onOpenThemes: () => void;
}

export function TopBar({
  title,
  mode,
  onModeChange,
  onToast,
  onOpenThemes,
}: TopBarProps) {
  const isEdit = mode === 'edit';
  const isLayout = mode === 'layout';

  return (
    <header className="pres-top">
      <div className="pres-brand" title={title || 'Presentasi'}>
        {title || 'Presentasi'}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Mode editor"
        >
          <button
            type="button"
            aria-label={isEdit ? 'Keluar mode edit' : 'Edit'}
            title={isEdit ? 'Keluar mode edit' : 'Edit'}
            aria-pressed={isEdit}
            className={`pbtn sm ${isEdit ? 'on w-[34px] !px-0' : ''}`}
            onClick={() => onModeChange(isEdit ? 'present' : 'edit')}
          >
            {isEdit ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <span>Edit</span>
            )}
          </button>
          <button
            type="button"
            aria-label={isLayout ? 'Keluar mode layout' : 'Layout'}
            title={isLayout ? 'Keluar mode layout' : 'Layout'}
            aria-pressed={isLayout}
            className={`pbtn sm ${isLayout ? 'on w-[34px] !px-0' : ''}`}
            onClick={() => onModeChange(isLayout ? 'present' : 'layout')}
          >
            {isLayout ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <span>Layout</span>
            )}
          </button>
        </div>

        {mode === 'present' && <PageFullscreen onToast={onToast} />}

        <button
          type="button"
          className="pbtn sm max-md:w-[34px] max-md:!px-0"
          onClick={onOpenThemes}
          aria-label="Pilih tema presentasi"
          title="Tema"
        >
          <Palette className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden md:inline">Tema</span>
        </button>
      </div>
    </header>
  );
}
