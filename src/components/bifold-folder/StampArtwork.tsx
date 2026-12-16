import React from 'react';
import type { FolderItem } from './types';

interface StampArtworkProps {
  item: FolderItem;
}

/**
 * Generates an SVG clip/mask path with crisp perforated stamp teeth along all four edges.
 */
function PerforatedFrame({
  paperColor = '#EDEBDE',
  children,
}: {
  paperColor?: string;
  children: React.ReactNode;
}) {
  // SVG viewBox 140 x 176 with 11 horizontal & 14 vertical semicircular perforations
  const teethTop = Array.from({ length: 12 }, (_, i) => 12 + i * 10.5);
  const teethSide = Array.from({ length: 15 }, (_, i) => 12 + i * 10.8);

  return (
    <div className="relative h-full w-full drop-shadow-[0_4px_10px_rgba(3,20,14,0.34)]">
      <svg
        viewBox="0 0 140 176"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <mask id={`stamp-perf-${paperColor.replace('#', '')}`}>
            <rect x="4" y="4" width="132" height="168" rx="1" fill="white" />
            {teethTop.map((cx, idx) => (
              <React.Fragment key={`tb-${idx}`}>
                <circle cx={cx} cy="4" r="2.6" fill="black" />
                <circle cx={cx} cy="172" r="2.6" fill="black" />
              </React.Fragment>
            ))}
            {teethSide.map((cy, idx) => (
              <React.Fragment key={`lr-${idx}`}>
                <circle cx="4" cy={cy} r="2.6" fill="black" />
                <circle cx="136" cy={cy} r="2.6" fill="black" />
              </React.Fragment>
            ))}
          </mask>
        </defs>

        <g mask={`url(#stamp-perf-${paperColor.replace('#', '')})`}>
          <rect x="4" y="4" width="132" height="168" fill={paperColor} />
          {/* Subtle paper grain / inner hairline frame */}
          <rect
            x="8"
            y="8"
            width="124"
            height="160"
            fill="none"
            stroke="rgba(30, 35, 30, 0.06)"
            strokeWidth="0.75"
          />
          {children}
        </g>
      </svg>
    </div>
  );
}

/**
 * Clean-room archival stamp illustrations matching the warm tactile paper + ink aesthetic
 * observed inside the opened pocket.
 */
export function StampArtwork({ item }: StampArtworkProps) {
  if (item.imageSrc) {
    return (
      <PerforatedFrame paperColor={item.paperColor ?? '#EDEBDE'}>
        <image
          href={item.imageSrc}
          x="12"
          y="12"
          width="116"
          height="152"
          preserveAspectRatio="xMidYMid slice"
        />
      </PerforatedFrame>
    );
  }

  if (item.variant === 'transit') {
    const teal = item.accentColor ?? '#1B8A7E';
    const paper = item.paperColor ?? '#EDEBDE';
    return (
      <PerforatedFrame paperColor={paper}>
        {/* Bold archival teal header frame */}
        <rect x="11" y="11" width="118" height="154" fill={teal} />
        <rect x="17" y="17" width="106" height="84" fill={paper} />
        {/* Stylized geometric emblem */}
        <path
          d="M36 44 H104 M36 58 H92 M36 72 H78"
          stroke={teal}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="94" cy="70" r="9" fill="#C94B3C" />
        {/* Vertical archival mark */}
        <text
          x="105"
          y="132"
          fill={paper}
          fontSize="12"
          fontWeight="600"
          letterSpacing="2"
          style={{ writingMode: 'vertical-rl' }}
        >
          {item.caption ?? '郵便切手'}
        </text>
        <text
          x="22"
          y="144"
          fill={paper}
          fontSize="11"
          fontFamily="var(--font-mono)"
          letterSpacing="1.2"
        >
          {item.subcaption ?? '63 ¥'}
        </text>
      </PerforatedFrame>
    );
  }

  // Default: Archival Sparrow / Botanical Study stamp
  const paper = item.paperColor ?? '#EDEBDE';
  const ink = item.accentColor ?? '#4D524A';

  return (
    <PerforatedFrame paperColor={paper}>
      {/* Subtle warm radial vignette */}
      <rect x="10" y="10" width="120" height="156" fill="rgba(218, 212, 192, 0.22)" />

      {/* Vertical Japanese archival typography on right margin */}
      <text
        x="114"
        y="24"
        fill={ink}
        fontSize="13.5"
        fontWeight="400"
        letterSpacing="3.5"
        style={{ writingMode: 'vertical-rl' }}
      >
        {item.caption ?? '静かな時間'}
      </text>
      <text
        x="114"
        y="112"
        fill="rgba(77, 82, 74, 0.72)"
        fontSize="7"
        letterSpacing="1.5"
        style={{ writingMode: 'vertical-rl' }}
      >
        {item.subcaption ?? '日本'}
      </text>

      {/* Delicate minimalist perched bird & twig illustration */}
      <g transform="translate(18, 86)" fill="none" stroke={ink}>
        {/* Branch */}
        <path
          d="M2 52 C28 48, 62 46, 102 52"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M68 48 C76 40, 84 36, 94 34"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Leaf hints */}
        <path
          d="M84 37 C88 31, 94 31, 96 35 C92 38, 87 39, 84 37 Z"
          fill="rgba(77, 82, 74, 0.25)"
          strokeWidth="0.8"
        />
        {/* Bird silhouette */}
        <path
          d="M34 48 C27 42, 26 28, 36 21 C41 17, 49 17, 53 21 C56 24, 57 31, 53 38 C49 45, 41 48, 34 48 Z"
          fill="rgba(77, 82, 74, 0.16)"
          strokeWidth="1.15"
        />
        {/* Wing shading */}
        <path
          d="M35 31 C40 31, 46 35, 48 41 C42 42, 36 39, 35 31 Z"
          fill="rgba(77, 82, 74, 0.34)"
          strokeWidth="0.9"
        />
        {/* Crown & cheek */}
        <path
          d="M41 18 C46 18, 51 20, 52 24 C47 25, 43 23, 41 18 Z"
          fill="rgba(77, 82, 74, 0.45)"
          stroke="none"
        />
        {/* Eye & beak */}
        <circle cx="49" cy="23.5" r="1.2" fill={ink} stroke="none" />
        <path d="M54 24 L59 25.5 L54 27 Z" fill={ink} stroke="none" />
        {/* Tail feathers */}
        <path
          d="M30 43 L16 54 L23 55 L34 46"
          fill="rgba(77, 82, 74, 0.28)"
          strokeWidth="0.9"
        />
        {/* Legs */}
        <path d="M40 47 L38 51 M45 47 L46 50" strokeWidth="1" strokeLinecap="round" />
      </g>
    </PerforatedFrame>
  );
}
