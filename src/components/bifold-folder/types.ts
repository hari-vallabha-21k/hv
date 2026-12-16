import type { ReactNode } from 'react';

export interface FolderItem {
  /** Unique identifier for the collectible/document inside the pocket */
  id: string;
  /** Accessible label or title for the item */
  label: string;
  /** Optional vertical/horizontal archival text or caption */
  caption?: string;
  /** Optional sub-caption (e.g., origin, year, code) */
  subcaption?: string;
  /** Resting rotation in degrees when the folder is open */
  rotation?: number;
  /** Horizontal offset in px relative to pocket center */
  offsetX?: number;
  /** Vertical offset in px relative to pocket baseline */
  offsetY?: number;
  /** Primary paper/card background color */
  paperColor?: string;
  /** Accent color for stamp print or badge */
  accentColor?: string;
  /** Visual variant for built-in clean-room document or stamp artwork */
  variant?: 'certificate' | 'filing' | 'sparrow' | 'transit' | 'custom';
  /** Optional status stamp/badge label on license documents (e.g. "VERIFIED") */
  badgeText?: string;
  /** Optional image URL if rendering a photographic or custom graphic item */
  imageSrc?: string;
  /** Optional custom render function for full consumer control */
  render?: (ctx: { isOpen: boolean; isHovered: boolean }) => ReactNode;
}

export interface FolderTheme {
  /** Exterior front cover fill (left & right doors) */
  doorOuter: string;
  /** Interior door lining fill visible after swinging past 90° */
  doorInner: string;
  /** Deep recessed interior backplate behind items */
  backplate: string;
  /** Front interior pocket surface */
  pocket: string;
  /** Top edge highlight on the interior pocket */
  pocketHighlight: string;
  /** Cast shadow gradient above the pocket lip */
  pocketShadow: string;
  /** Primary cover typography color */
  textPrimary: string;
  /** Secondary cover subtitle color */
  textSecondary: string;
  /** Emblem fill color */
  emblem: string;
  /** Magnetic snap grommet ring border */
  snapRing: string;
  /** Magnetic snap grommet inner well */
  snapWell: string;
  /** Ambient resting shadow color */
  shadowColor: string;
}

export interface FolderPhysics {
  /** Maximum settled opening angle in degrees (default: 130) */
  openAngle?: number;
  /** Spring stiffness when opening (default: 215) */
  openStiffness?: number;
  /** Spring damping when opening (default: 21) */
  openDamping?: number;
  /** Spring mass when opening (default: 1) */
  openMass?: number;
  /** Spring stiffness when closing (default: 330) */
  closeStiffness?: number;
  /** Spring damping when closing (default: 32) */
  closeDamping?: number;
}

export type FolderSize = 'sm' | 'md' | 'lg';
export type FolderTrigger = 'hover' | 'click' | 'both';

export interface BifoldFolderProps {
  /** Cover title shown bottom-left in monospace */
  title?: string;
  /** Subtitle shown beneath title; defaults to zero-padded item count (e.g. "02 total") */
  countLabel?: string;
  /** Items stored inside the interior pocket */
  items?: FolderItem[];
  /** Custom top-left emblem; defaults to 6-petal archival asterisk */
  emblem?: ReactNode;
  /** Partial theme override merged into default archival emerald palette */
  theme?: Partial<FolderTheme>;
  /** Partial physics override for door & item springs */
  physics?: FolderPhysics;
  /** Preset size or explicit width in px */
  size?: FolderSize | number;
  /** Interaction mode: hover, click-to-toggle, or hover + click-to-pin */
  trigger?: FolderTrigger;
  /** Controlled open state */
  open?: boolean;
  /** Default open state for uncontrolled usage */
  defaultOpen?: boolean;
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Callback when an item inside the pocket is clicked while open */
  onItemClick?: (item: FolderItem) => void;
  /** Optional className applied to root wrapper */
  className?: string;
}
