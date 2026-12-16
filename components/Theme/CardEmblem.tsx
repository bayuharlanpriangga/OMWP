'use client';

import React from 'react';
import type { ThemeId } from '@/lib/deck-types';
import { AiCardEmblem } from './Types/Ai/Card';
import { AquariumCardEmblem } from './Types/Aquarium/Card';
import { AstronomiCardEmblem } from './Types/Astronomi/Card';
import { BrutalCardEmblem } from './Types/Brutal/Card';
import { CyberpunkCardEmblem } from './Types/Cyberpunk/Card';
import { DefaultCardEmblem } from './Types/Default/Card';
import { DetectiveCardEmblem } from './Types/Detective/Card';
import { DinoCardEmblem } from './Types/Dino/Card';
import { GhostCardEmblem } from './Types/Ghost/Card';
import { HackerCardEmblem } from './Types/Hacker/Card';
import { HalloweenCardEmblem } from './Types/Halloween/Card';
import { JokerCardEmblem } from './Types/Joker/Card';
import { PixelCardEmblem } from './Types/Pixel/Card';
import { SummerCardEmblem } from './Types/Summer/Card';
import { TarotCardEmblem } from './Types/Tarot/Card';
import { TaxCardEmblem } from './Types/Tax/Card';
import { ZodiacCardEmblem } from './Types/Zodiac/Card';

interface ThemeCardEmblemProps {
  theme?: ThemeId;
  variant?: 'box' | 'dd' | 'chart';
}

const CARD_EMBLEM_BY_THEME: Record<ThemeId, React.ComponentType> = {
  default: DefaultCardEmblem,
  brutal: BrutalCardEmblem,
  cyberpunk: CyberpunkCardEmblem,
  hacker: HackerCardEmblem,
  astronomi: AstronomiCardEmblem,
  ghost: GhostCardEmblem,
  halloween: HalloweenCardEmblem,
  aquarium: AquariumCardEmblem,
  detective: DetectiveCardEmblem,
  summer: SummerCardEmblem,
  pixel: PixelCardEmblem,
  dino: DinoCardEmblem,
  zodiac: ZodiacCardEmblem,
  tarot: TarotCardEmblem,
  joker: JokerCardEmblem,
  ai: AiCardEmblem,
  tax: TaxCardEmblem,
};

export function ThemeCardEmblem({
  theme = 'default',
  variant = 'box',
}: ThemeCardEmblemProps) {
  const variantClass =
    variant === 'dd'
      ? 'card-emblem card-emblem-dd'
      : variant === 'chart'
        ? 'card-emblem card-emblem-chart'
        : 'card-emblem';

  const Emblem = CARD_EMBLEM_BY_THEME[theme] ?? DefaultCardEmblem;

  return (
    <span className={variantClass} aria-hidden="true">
      <Emblem />
    </span>
  );
}
