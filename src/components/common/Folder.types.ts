import type { ReactNode } from 'react';

/**
 * Adapted from the standalone interactive folder component (D:\project\folder):
 * same shapes and spring physics, recoloured for the HV palette, with a compact
 * geometry for phones so each card's text stays clear of the card in front of it.
 */

/** One card inside the folder. */
export interface FolderItem {
  /** Unique identifier for stable React keys. */
  id: string;
  title: string;
  description: string;
  /** Mark shown with the title (the site passes its mono "01"…"04" numbers). */
  icon?: ReactNode;
}

export interface FolderProps {
  /** Large line on the front flap. Not a heading: the section keeps its own h2. */
  title: string;
  subtitle?: string;
  /** Front flap colour (6-digit hex). The back plate is derived a shade darker. */
  accentColor?: string;
  backPlateColor?: string;
  /** Text colour on the flap; must contrast with `accentColor`. */
  flapTextColor?: string;
  /** index 0 = backmost card (top of the open stack), last = frontmost. */
  items: FolderItem[];
  isOpen?: boolean;
  defaultOpen?: boolean;
  onToggle?: (nextOpen: boolean) => void;
  /** Small prompt above the flap title, e.g. "tap the folder". */
  hint?: string;
  /** Phone/tablet sizing: smaller type, taller card strips, shorter flap. */
  compact?: boolean;
  className?: string;
}

export interface FolderGeometry {
  flapHeight: number;
  tabHeight: number;
  /** How much of each open card shows above the next one. */
  cardVisibleStepPx: number;
  cardHeight: number;
  cardHoverLiftPx: number;
  closedBackPlateWidthRatio: number;
  openBackPlateWidthRatio: number;
  frontmostCardWidthRatio: number;
  backmostCardWidthRatio: number;
}

const BASE_GEOMETRY = {
  tabHeight: 16,
  cardHoverLiftPx: -6,
  closedBackPlateWidthRatio: 0.95,
  openBackPlateWidthRatio: 0.745,
  frontmostCardWidthRatio: 0.937,
  backmostCardWidthRatio: 0.788,
};

export const FOLDER_GEOMETRY: { regular: FolderGeometry; compact: FolderGeometry } = {
  regular: { ...BASE_GEOMETRY, flapHeight: 300, cardVisibleStepPx: 108, cardHeight: 170 },
  compact: { ...BASE_GEOMETRY, flapHeight: 220, cardVisibleStepPx: 128, cardHeight: 176 },
};

export const FOLDER_TOKENS = {
  colors: {
    /** Manila, so the folder reads as a paper file on the ink section. */
    frontFlap: '#E6D7B4',
    flapText: '#142A3B',
    backPlateFallback: '#B8AC90',
    specularHighlight: 'rgba(255, 255, 255, 0.45)',
  },
  physics: {
    cardSpring: { type: 'spring' as const, stiffness: 280, damping: 20, mass: 0.9 },
    backPlateSpring: { type: 'spring' as const, stiffness: 300, damping: 18, mass: 0.95 },
    flapSpring: { type: 'spring' as const, stiffness: 340, damping: 24, mass: 0.85 },
    hoverSpring: { type: 'spring' as const, stiffness: 420, damping: 26, mass: 0.7 },
    cardStaggerMs: 45,
    backPlateOpenDelayMs: 140,
  },
} as const;
