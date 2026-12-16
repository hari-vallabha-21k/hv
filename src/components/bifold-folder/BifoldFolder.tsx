import React, { useCallback, useState } from 'react';
import { motion, useReducedMotion, type Transition } from 'motion/react';
import { LicenseDocumentArtwork } from './LicenseDocumentArtwork';
import { StampArtwork } from './StampArtwork';
import type {
  BifoldFolderProps,
  FolderItem,
  FolderSize,
  FolderTheme,
} from './types';

export const DEFAULT_FOLDER_THEME: FolderTheme = {
  doorOuter: '#0F2A4A',
  doorInner: '#0C233E',
  backplate: '#091B30',
  pocket: '#14355C',
  pocketHighlight: '#1E4675',
  pocketShadow: 'rgba(5, 14, 28, 0.72)',
  textPrimary: '#F8FAFC',
  textSecondary: 'rgba(248, 250, 252, 0.76)',
  emblem: '#F8FAFC',
  snapRing: 'rgba(255, 255, 255, 0.16)',
  snapWell: '#08182C',
  shadowColor: 'rgba(9, 25, 48, 0.30)',
};

export const DEFAULT_LICENSE_ITEMS: FolderItem[] = [
  {
    id: 'doc-registrations',
    label: 'GST & MSME / Udyam Registration Filing',
    caption: 'REG. FILING',
    subcaption: 'GST · MSME · PF/ESI',
    badgeText: 'FILED',
    variant: 'filing',
    rotation: 10,
    offsetX: 22,
    offsetY: 12,
    paperColor: '#F3F0E8',
    accentColor: '#0F2A4A',
  },
  {
    id: 'doc-licence',
    label: 'Trade & FSSAI Compliance Licence',
    caption: 'LICENCE',
    subcaption: 'FSSAI · LABOUR · TRADE',
    badgeText: 'APPROVED',
    variant: 'certificate',
    rotation: -3.5,
    offsetX: -10,
    offsetY: 0,
    paperColor: '#FCFBF7',
    accentColor: '#0F2A4A',
  },
];

export const DEFAULT_FOLDER_ITEMS = DEFAULT_LICENSE_ITEMS;

const SIZE_WIDTH_MAP: Record<FolderSize, number> = {
  sm: 232,
  md: 280,
  lg: 320,
};

/**
 * Clean monochrome silhouette of the HV Consultancy logo (two crescent swooshes + stylized HV monogram).
 */
function HvLogoSilhouette({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 162 100"
      className="h-full w-full"
      fill={color}
      aria-hidden="true"
    >
      {/* Outer crescent swoosh */}
      <path d="M77 39C59 17 31 3 12 10C-3 16 1 43 22 68C44 93 74 102 95 92C97 91 97 89 95 90C77 95 52 83 34 61C16 39 14 20 27 15C40 10 60 22 75 40C76 41 78 40 77 39Z" />
      {/* Inner crescent swoosh */}
      <path d="M86 46C70 27 47 18 35 24C25 29 28 50 44 70C60 88 82 94 99 86C101 85 100 83 98 84C83 89 64 81 49 63C35 46 34 32 43 28C53 24 70 33 84 47C85 48 87 47 86 46Z" />
      {/* Stylized H left stem + teardrop loop (evenodd cutout) */}
      <path
        fillRule="evenodd"
        d="M94 35H103L94 58L89 70C85 77 77 79 69 77C62 75 61 67 66 60C70 55 78 55 86 55L94 35ZM84 61.5C78 61.5 72 62.5 70.5 66.5C69.5 69.5 72 72 76.5 71.5C80.5 71 83 67 84 61.5Z"
      />
      {/* Stylized H right stem & connecting crossbar */}
      <path d="M111 38H120L108 72H99L111 38Z" />
      <path d="M83 56.5H132L130.5 61.5H81.5L83 56.5Z" />
      {/* Stylized V + right wing */}
      <path d="M121 47H129.5L130 64.5L146 47H155L132.5 72H122.5L121 47Z" />
      <path d="M138 56.5H160L158.5 61.5H135L138 56.5Z" />
    </svg>
  );
}

/** Concentric magnetic snap grommet placed symmetrically on each door */
function SnapGrommet({
  ringColor,
  wellColor,
  subtle = false,
}: {
  ringColor: string;
  wellColor: string;
  subtle?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex items-center justify-center rounded-full"
      style={{
        width: '4.64cqw',
        height: '4.64cqw',
        border: `1px solid ${ringColor}`,
        backgroundColor: subtle ? 'rgba(4, 30, 22, 0.45)' : wellColor,
        boxShadow: subtle
          ? 'inset 0 1px 1px rgba(0,0,0,0.35)'
          : 'inset 0 1px 2px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.2)',
        opacity: subtle ? 0.62 : 0.9,
      }}
    >
      <div
        className="rounded-full"
        style={{
          width: '2.14cqw',
          height: '2.14cqw',
          border: `1px solid ${ringColor}`,
          backgroundColor: 'rgba(0, 0, 0, 0.25)',
        }}
      />
    </div>
  );
}

export function BifoldFolder({
  title = 'Licence dossier',
  countLabel,
  items = DEFAULT_LICENSE_ITEMS,
  emblem,
  theme: themeOverride,
  physics,
  size = 'md',
  trigger = 'both',
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  onItemClick,
  className = '',
}: BifoldFolderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(defaultOpen);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled
    ? controlledOpen
    : trigger === 'hover'
      ? isHovered
      : trigger === 'click'
        ? uncontrolledOpen
        : isPinned || isHovered;

  const palette: FolderTheme = {
    ...DEFAULT_FOLDER_THEME,
    ...themeOverride,
  };

  const folderWidth =
    typeof size === 'number' ? size : SIZE_WIDTH_MAP[size];

  const openAngle = prefersReducedMotion ? 32 : (physics?.openAngle ?? 130);

  const doorTransition: Transition = prefersReducedMotion
    ? { duration: 0.2, ease: 'easeOut' }
    : isOpen
      ? {
          type: 'spring',
          stiffness: physics?.openStiffness ?? 215,
          damping: physics?.openDamping ?? 21,
          mass: physics?.openMass ?? 1,
        }
      : {
          type: 'spring',
          stiffness: physics?.closeStiffness ?? 330,
          damping: physics?.closeDamping ?? 32,
          mass: 0.9,
        };

  const formattedCount =
    countLabel ?? `${String(items.length).padStart(2, '0')} total`;

  const setOpenState = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const handleMouseEnter = () => {
    if (trigger === 'click') return;
    setIsHovered(true);
    if (!isControlled && !isPinned) {
      onOpenChange?.(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === 'click') return;
    setIsHovered(false);
    setHoveredItemId(null);
    if (!isControlled && !isPinned) {
      onOpenChange?.(false);
    }
  };

  const handleClick = () => {
    if (trigger === 'hover') return;
    if (trigger === 'click') {
      setOpenState(!isOpen);
      return;
    }
    // "both": clicking pins/unpins open state (vital for touch devices)
    const nextPinned = !isPinned;
    setIsPinned(nextPinned);
    setOpenState(nextPinned);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (trigger === 'hover') return;
      handleClick();
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      setIsHovered(false);
      setIsPinned(false);
      setOpenState(false);
    }
  };

  const cornerRadius = '3.57cqw';

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{
        width: `min(${folderWidth}px, calc(100vw - 3rem))`,
        aspectRatio: '387 / 464',
        containerType: 'inline-size',
      }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label={`${title}, ${formattedCount}. ${
          isOpen ? 'Folder open' : 'Folder closed'
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="relative h-full w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/60 focus-visible:ring-offset-4"
        style={{
          borderRadius: cornerRadius,
        }}
      >
        {/* Ambient resting shadow (flat 2D layer) */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          animate={{
            opacity: isOpen ? 0.52 : 0.95,
            scale: isOpen ? 0.96 : 1,
          }}
          transition={doorTransition}
          style={{
            borderRadius: cornerRadius,
            boxShadow: `0 18px 38px -12px ${palette.shadowColor}, 0 6px 14px -6px ${palette.shadowColor}`,
            zIndex: 0,
          }}
        />

        {/* Interior Backplate (flat 2D layer — never 3D-rasterized so documents stay razor-sharp) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            backgroundColor: palette.backplate,
            borderRadius: cornerRadius,
            zIndex: 10,
          }}
        >
          {/* Subtle upper interior vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/3"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0) 100%)',
            }}
          />

          {/* Collectible Items Layer (tucked behind front pocket) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[28%] top-[10%] flex items-end justify-center">
            {items.map((item, idx) => {
              const isItemHovered = hoveredItemId === item.id;
              const baseRot = item.rotation ?? (idx === 0 ? 10 : -4);
              // Convert px reference offsets (calibrated at 132x162 document slot) to % of item box
              const baseXPercent = `${((item.offsetX ?? 0) / 132) * 100}%`;
              const baseY = item.offsetY ?? 0;
              const openYPercent = `${((baseY - (isItemHovered ? 8 : 0)) / 162) * 100}%`;
              const closedYPercent = `${((baseY + 20) / 162) * 100}%`;

              const itemTransition: Transition = prefersReducedMotion
                ? { duration: 0.2 }
                : isOpen
                  ? {
                      type: 'spring',
                      stiffness: 240,
                      damping: 22,
                      mass: 0.85,
                      delay: 0.08 + idx * 0.035,
                    }
                  : {
                      type: 'spring',
                      stiffness: 360,
                      damping: 34,
                      mass: 0.8,
                    };

              return (
                <motion.div
                  key={item.id}
                  onMouseEnter={() => isOpen && setHoveredItemId(item.id)}
                  onMouseLeave={() => setHoveredItemId(null)}
                  onClick={(e) => {
                    if (!isOpen || !onItemClick) return;
                    e.stopPropagation();
                    onItemClick(item);
                  }}
                  initial={false}
                  animate={{
                    y: isOpen ? openYPercent : closedYPercent,
                    x: baseXPercent,
                    rotate: isOpen
                      ? baseRot + (isItemHovered ? (baseRot < 0 ? -1.5 : 1.5) : 0)
                      : baseRot * 0.45,
                    opacity: isOpen ? 1 : 0.9,
                  }}
                  transition={itemTransition}
                  className={
                    isOpen && onItemClick
                      ? 'pointer-events-auto absolute cursor-pointer'
                      : 'pointer-events-auto absolute'
                  }
                  style={{
                    width: '47.14cqw',
                    height: '57.86cqw',
                    bottom: '1.43cqw',
                    zIndex: idx + 1,
                    transformOrigin: 'bottom center',
                  }}
                  title={isOpen ? item.label : undefined}
                >
                  {item.render ? (
                    item.render({ isOpen, isHovered: isItemHovered })
                  ) : item.variant === 'sparrow' || item.variant === 'transit' ? (
                    <StampArtwork item={item} />
                  ) : (
                    <LicenseDocumentArtwork item={item} />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Soft cast shadow above pocket lip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[40%] z-10"
            style={{
              height: '6.43cqw',
              background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, ${palette.pocketShadow} 100%)`,
            }}
          />

          {/* Interior Front Pocket (Bottom 40%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[40%]"
            style={{
              backgroundColor: palette.pocket,
              borderTop: `1px solid ${palette.pocketHighlight}`,
              borderTopLeftRadius: '1.43cqw',
              borderTopRightRadius: '1.43cqw',
              boxShadow: '0 -4px 12px rgba(2, 18, 12, 0.38)',
            }}
          />
        </div>

        {/* Dedicated 3D Perspective Stage for Left & Right Bifold Doors */}
        <div
          aria-hidden="true"
          className="preserve-3d pointer-events-none absolute inset-0"
          style={{
            perspective: '1200px',
            zIndex: 30,
          }}
        >
          {/* Left Bifold Door */}
          <motion.div
            className="preserve-3d pointer-events-none absolute inset-y-0 left-0 w-[50.15%]"
            initial={false}
            animate={{ rotateY: isOpen ? -openAngle : 0 }}
            transition={doorTransition}
            style={{
              transformOrigin: 'left center',
              zIndex: 30,
            }}
          >
            {/* Outer Front Face (Left Door) */}
            <div
              className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden"
              style={{
                backgroundColor: palette.doorOuter,
                borderTopLeftRadius: cornerRadius,
                borderBottomLeftRadius: cornerRadius,
                boxShadow: 'inset -1px 0 0 rgba(0, 0, 0, 0.35)',
                transform: 'translateZ(2px)',
                padding: '5cqw',
              }}
            >
              {/* Top-left HV Silhouette Emblem */}
              <div style={{ width: '17.5cqw', height: '10.8cqw' }}>
                {emblem ?? <HvLogoSilhouette color={palette.emblem} />}
              </div>

              {/* Center-right Snap Grommet */}
              <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{ right: '3.93cqw' }}
              >
                <SnapGrommet
                  ringColor={palette.snapRing}
                  wellColor={palette.snapWell}
                />
              </div>

              {/* Bottom-left Metadata */}
              <div className="flex flex-col gap-[0.7cqw] pb-[0.7cqw] pl-[0.7cqw]">
                <span
                  className="whitespace-nowrap font-normal tracking-tight"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(10px, 4.46cqw, 16px)',
                    lineHeight: 1.25,
                    color: palette.textPrimary,
                  }}
                >
                  {title}
                </span>
                <span
                  className="whitespace-nowrap font-normal"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(9px, 3.75cqw, 13px)',
                    lineHeight: 1.25,
                    color: palette.textSecondary,
                  }}
                >
                  {formattedCount}
                </span>
              </div>
            </div>

            {/* Inner Lining Face (Left Door, visible past 90°) */}
            <div
              className="backface-hidden absolute inset-0 overflow-hidden"
              style={{
                backgroundColor: palette.doorInner,
                borderTopRightRadius: cornerRadius,
                borderBottomRightRadius: cornerRadius,
                boxShadow: 'inset 1px 0 0 rgba(255, 255, 255, 0.04)',
                transform: 'rotateY(180deg) translateZ(-2px)',
              }}
            >
              <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{ left: '3.93cqw' }}
              >
                <SnapGrommet
                  ringColor={palette.snapRing}
                  wellColor={palette.snapWell}
                  subtle
                />
              </div>
            </div>
          </motion.div>

          {/* Right Bifold Door */}
          <motion.div
            className="preserve-3d pointer-events-none absolute inset-y-0 right-0 w-[50.15%]"
            initial={false}
            animate={{ rotateY: isOpen ? openAngle : 0 }}
            transition={doorTransition}
            style={{
              transformOrigin: 'right center',
              zIndex: 30,
            }}
          >
            {/* Outer Front Face (Right Door) */}
            <div
              className="backface-hidden absolute inset-0 overflow-hidden"
              style={{
                backgroundColor: palette.doorOuter,
                borderTopRightRadius: cornerRadius,
                borderBottomRightRadius: cornerRadius,
                boxShadow: 'inset 1px 0 0 rgba(255, 255, 255, 0.03)',
                transform: 'translateZ(2px)',
              }}
            >
              {/* Center-left Snap Grommet */}
              <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{ left: '3.93cqw' }}
              >
                <SnapGrommet
                  ringColor={palette.snapRing}
                  wellColor={palette.snapWell}
                />
              </div>
            </div>

            {/* Inner Lining Face (Right Door, visible past 90°) */}
            <div
              className="backface-hidden absolute inset-0 overflow-hidden"
              style={{
                backgroundColor: palette.doorInner,
                borderTopLeftRadius: cornerRadius,
                borderBottomLeftRadius: cornerRadius,
                boxShadow: 'inset -1px 0 0 rgba(255, 255, 255, 0.04)',
                transform: 'rotateY(180deg) translateZ(-2px)',
              }}
            >
              <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{ right: '3.93cqw' }}
              >
                <SnapGrommet
                  ringColor={palette.snapRing}
                  wellColor={palette.snapWell}
                  subtle
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
