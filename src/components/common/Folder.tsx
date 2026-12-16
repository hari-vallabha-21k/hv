import { useCallback, useId, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FOLDER_GEOMETRY, FOLDER_TOKENS, type FolderGeometry, type FolderItem, type FolderProps } from './Folder.types';

/** Darkens a 6-digit hex colour by `amount` (0..1) for the back plate. */
function darkenHexColor(hex: string, amount: number): string {
  const normalized = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return FOLDER_TOKENS.colors.backPlateFallback;
  const num = parseInt(normalized, 16);
  const r = Math.round(((num >> 16) & 0xff) * (1 - amount));
  const g = Math.round(((num >> 8) & 0xff) * (1 - amount));
  const b = Math.round((num & 0xff) * (1 - amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
}

/** Front flap (900×356 space): centre tab notch, rounded top corners, slight bottom taper. */
const FRONT_FLAP_BODY_PATH =
  'M 42 356 C 30 356, 22.8 348, 22 336 L 0.6 32 C 0.2 23, 6.8 16, 16 16 L 338 16 ' +
  'C 350 16, 355 12, 360 5 C 363 1, 367 0, 374 0 L 526 0 C 533 0, 537 1, 540 5 ' +
  'C 545 12, 550 16, 562 16 L 884 16 C 893.2 16, 899.8 23, 899.4 32 L 878 336 ' +
  'C 877.2 348, 870 356, 858 356 Z';

const FRONT_FLAP_HIGHLIGHT_PATH =
  'M 0.6 32 C 0.2 23, 6.8 16, 16 16 L 338 16 C 350 16, 355 12, 360 5 C 363 1, 367 0, 374 0 ' +
  'L 526 0 C 533 0, 537 1, 540 5 C 545 12, 550 16, 562 16 L 884 16 C 893.2 16, 899.8 23, 899.4 32';

/** Back plate cap (900×36 space), tab aligned with the front flap. */
const BACK_PLATE_CAP_PATH =
  'M 0 36 L 0 30 C 0 21.5, 6.8 16, 16 16 L 332 16 C 344 16, 349 12, 354 5 C 357 1, 361 0, 368 0 ' +
  'L 532 0 C 539 0, 543 1, 546 5 C 551 12, 556 16, 568 16 L 884 16 C 893.2 16, 900 21.5, 900 30 L 900 36 Z';

interface FolderCardProps {
  item: FolderItem;
  index: number;
  total: number;
  isOpen: boolean;
  cardWidthPercent: number;
  geometry: FolderGeometry;
  compact: boolean;
  reducedMotion: boolean;
}

function FolderCard({ item, index, total, isOpen, cardWidthPercent, geometry, compact, reducedMotion }: FolderCardProps) {
  const { cardVisibleStepPx, cardHoverLiftPx, cardHeight } = geometry;
  const { cardSpring, hoverSpring, cardStaggerMs } = FOLDER_TOKENS.physics;

  // Frontmost card leads on open; backmost leads on close.
  const openRank = total - 1 - index;
  const targetY = isOpen ? -(total - index) * cardVisibleStepPx : -6 - openRank * 0.75;
  const staggerDelay = reducedMotion ? 0 : (isOpen ? openRank : index) * (cardStaggerMs / 1000);

  return (
    <motion.li
      data-folder-card=""
      style={{ width: `${cardWidthPercent}%`, zIndex: 10 + index, willChange: 'transform' }}
      initial={false}
      animate={{ y: targetY }}
      whileHover={isOpen && !reducedMotion ? { y: targetY + cardHoverLiftPx, transition: hoverSpring } : undefined}
      transition={{ ...(reducedMotion ? { duration: 0.01 } : cardSpring), delay: staggerDelay }}
      className="absolute inset-x-0 top-[16px] mx-auto"
    >
      <div
        style={{ height: cardHeight }}
        className={[
          'group relative w-full rounded-t-[10px] border border-b-0 border-ink/10 bg-white',
          'shadow-[0_-2px_14px_rgba(0,0,0,0.12)] transition-shadow duration-200',
          compact ? 'px-4 pt-3.5' : 'px-8 pt-5',
          isOpen ? 'hover:shadow-[0_-6px_22px_rgba(0,0,0,0.2)]' : 'pointer-events-none',
        ].join(' ')}
      >
        {/* Title row, then description: side-by-side columns made titles wrap and
            push text under the next card, which only leaves `cardVisibleStepPx` showing. */}
        <div className={compact ? 'flex flex-col gap-1.5' : 'flex flex-col gap-2'}>
          <div className="flex items-baseline gap-2.5">
            {item.icon}
            <h3
              className={
                compact
                  ? 'm-0 font-serif text-[20px] font-normal leading-[1.15] tracking-[-0.01em] text-ink'
                  : 'm-0 font-serif text-[25px] font-normal leading-[1.1] tracking-[-0.01em] text-ink'
              }
            >
              {item.title}
            </h3>
          </div>
          <p
            className={
              compact
                ? 'm-0 text-[14px] leading-[1.42] text-ink2'
                : 'm-0 max-w-[600px] text-[16px] leading-[1.45] text-ink2'
            }
          >
            {item.description}
          </p>
        </div>
      </div>
    </motion.li>
  );
}

/**
 * Interactive folder: tap the front flap and the cards rise out in a staggered
 * stack while the back plate springs up behind them.
 */
export function Folder({
  title,
  subtitle,
  accentColor = FOLDER_TOKENS.colors.frontFlap,
  backPlateColor,
  flapTextColor = FOLDER_TOKENS.colors.flapText,
  items,
  isOpen: controlledOpen,
  defaultOpen = false,
  onToggle,
  hint,
  compact = false,
  className = '',
}: FolderProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const reducedMotion = Boolean(useReducedMotion());
  const titleId = useId();
  const listId = useId();
  const geometry = compact ? FOLDER_GEOMETRY.compact : FOLDER_GEOMETRY.regular;
  const backColor = useMemo(() => backPlateColor ?? darkenHexColor(accentColor, 0.2), [accentColor, backPlateColor]);

  const handleToggle = useCallback(() => {
    const next = !isOpen;
    if (!isControlled) setUncontrolledOpen(next);
    onToggle?.(next);
  }, [isControlled, isOpen, onToggle]);

  const n = items.length;
  const { flapHeight, tabHeight, cardVisibleStepPx, closedBackPlateWidthRatio, openBackPlateWidthRatio } = geometry;

  // Widths grow from the back card (narrowest) to the front card (widest).
  const cardWidths = useMemo(() => {
    const { backmostCardWidthRatio: minR, frontmostCardWidthRatio: maxR } = geometry;
    if (n <= 1) return [maxR * 100];
    return items.map((_, i) => Number(((minR + (maxR - minR) * (i / (n - 1))) * 100).toFixed(2)));
  }, [geometry, items, n]);

  const pocketHeight = flapHeight + tabHeight;
  const backPlateHeight = n * cardVisibleStepPx + 96;
  const backPlateY = isOpen ? -(n * cardVisibleStepPx + 14) : -16;
  const backPlateScaleX = isOpen ? openBackPlateWidthRatio / closedBackPlateWidthRatio : 1;
  // Room above the pocket for the open stack, so the cards stay in flow.
  const topSpace = isOpen ? n * cardVisibleStepPx + 36 : 24;

  const instant = { duration: 0.01 };

  return (
    <div className={['relative mx-auto w-full max-w-[900px] select-none', className].join(' ')}>
      <div
        style={{ paddingTop: topSpace }}
        className={
          reducedMotion
            ? 'relative w-full'
            : 'relative w-full transition-[padding-top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
        }
      >
        <div className="relative w-full" style={{ height: pocketHeight }}>
          {/* Interior layers, clipped at the pocket floor so nothing shows below the flap. */}
          <div className="pointer-events-none absolute inset-0 z-10" style={{ clipPath: 'inset(-2000px -200px 24px -200px)' }}>
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ y: backPlateY, scaleX: backPlateScaleX }}
              transition={
                reducedMotion
                  ? instant
                  : {
                      ...FOLDER_TOKENS.physics.backPlateSpring,
                      delay: isOpen ? FOLDER_TOKENS.physics.backPlateOpenDelayMs / 1000 : 0,
                    }
              }
              style={{
                width: `${closedBackPlateWidthRatio * 100}%`,
                height: backPlateHeight,
                transformOrigin: 'top center',
                willChange: 'transform',
                zIndex: 1,
              }}
              className="pointer-events-none absolute inset-x-0 top-0 mx-auto"
            >
              <svg viewBox="0 0 900 36" preserveAspectRatio="none" className="block h-[36px] w-full">
                <path d={BACK_PLATE_CAP_PATH} fill={backColor} />
              </svg>
              <div
                className="-mt-px w-full rounded-b-[12px]"
                style={{ height: Math.max(0, backPlateHeight - 35), backgroundColor: backColor }}
              />
            </motion.div>

            <ol id={listId} className="pointer-events-auto relative m-0 h-full w-full list-none p-0">
              {items.map((item, i) => (
                <FolderCard
                  key={item.id}
                  item={item}
                  index={i}
                  total={n}
                  isOpen={isOpen}
                  cardWidthPercent={cardWidths[i]}
                  geometry={geometry}
                  compact={compact}
                  reducedMotion={reducedMotion}
                />
              ))}
            </ol>
          </div>

          {/* Front flap: hinges at the bottom and toggles the folder. */}
          <div className="relative z-30 h-full w-full" style={{ perspective: '1200px' }}>
            <motion.button
              type="button"
              aria-expanded={isOpen}
              aria-controls={listId}
              aria-labelledby={titleId}
              onClick={handleToggle}
              initial={false}
              animate={{ rotateX: isOpen ? 4.5 : 0, y: 0, scale: 1 }}
              whileHover={reducedMotion ? undefined : { rotateX: isOpen ? 5.5 : 2.5, y: -1 }}
              whileTap={reducedMotion ? undefined : { rotateX: 7, scale: 0.994, y: 2 }}
              transition={reducedMotion ? instant : FOLDER_TOKENS.physics.flapSpring}
              style={{ transformOrigin: 'bottom center', willChange: 'transform', color: flapTextColor }}
              className="group relative block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <svg
                viewBox="0 0 900 356"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none block h-full w-full drop-shadow-[0_18px_34px_rgba(0,0,0,0.38)]"
              >
                <path d={FRONT_FLAP_BODY_PATH} fill={accentColor} />
                <path d={FRONT_FLAP_HIGHLIGHT_PATH} fill="none" stroke={FOLDER_TOKENS.colors.specularHighlight} strokeWidth="1.5" />
              </svg>

              <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 pt-8 pb-5 text-center">
                {hint ? (
                  <span
                    aria-hidden="true"
                    className={[
                      'mb-2 flex items-center gap-1.5 self-center font-mono text-[11px] tracking-[0.06em] opacity-80',
                      compact ? 'translate-x-10' : 'translate-x-24',
                    ].join(' ')}
                  >
                    <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true">
                      <path
                        d="M12.5 10.5C8 9.5 4.5 6.5 2.5 1.5M2.5 1.5L1.5 5M2.5 1.5L5.8 3"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {hint}
                  </span>
                ) : null}

                <span
                  id={titleId}
                  className={[
                    'block max-w-[520px] whitespace-pre-line font-serif font-normal leading-[1.1] tracking-[-0.02em]',
                    compact ? 'text-[26px]' : 'text-[38px]',
                  ].join(' ')}
                >
                  {title}
                </span>

                {subtitle ? (
                  <span
                    className={[
                      'mt-2.5 block max-w-[440px] leading-[1.45]',
                      compact ? 'text-[14px]' : 'text-[16px]',
                    ].join(' ')}
                  >
                    {subtitle}
                  </span>
                ) : null}
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
