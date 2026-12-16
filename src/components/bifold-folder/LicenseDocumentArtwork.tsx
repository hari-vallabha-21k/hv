import type { FolderItem } from './types';

interface LicenseDocumentArtworkProps {
  item: FolderItem;
}

/**
 * Crisp HTML-first compliance certificate & statutory filing documents.
 * Uses native DOM borders, subpixel-antialiased text, and box-shadow
 * (avoiding SVG filter/3D-plane rasterization) so edges and type stay razor-sharp.
 */
export function LicenseDocumentArtwork({ item }: LicenseDocumentArtworkProps) {
  const paper = item.paperColor ?? '#FCFBF7';
  const navy = item.accentColor ?? '#0F2A4A';

  if (item.variant === 'filing') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[4px] border border-slate-900/15 antialiased"
        style={{
          backgroundColor: paper,
          boxShadow:
            '0 10px 22px -6px rgba(5, 16, 32, 0.36), 0 2px 6px rgba(5, 16, 32, 0.16)',
        }}
      >
        {/* Top statutory amber accent bar */}
        <div className="h-[3px] w-full shrink-0 bg-amber-500" />

        <div className="flex flex-1 flex-col justify-between p-[2.6cqw]">
          {/* Header */}
          <div className="flex items-start justify-between gap-1 border-b border-slate-900/10 pb-[1.6cqw]">
            <div className="min-w-0">
              <div
                className="truncate font-mono font-semibold uppercase tracking-wider"
                style={{
                  color: navy,
                  fontSize: 'clamp(7px, 2.75cqw, 10px)',
                  lineHeight: 1.2,
                }}
              >
                {item.caption ?? 'REG. FILING'}
              </div>
              <div
                className="mt-[0.4cqw] truncate font-medium text-slate-500"
                style={{
                  fontSize: 'clamp(6px, 2.1cqw, 8px)',
                  lineHeight: 1.2,
                }}
              >
                {item.subcaption ?? 'GST · MSME · PF/ESI'}
              </div>
            </div>

            <span
              className="shrink-0 rounded-[2px] px-[1.2cqw] py-[0.5cqw] font-mono font-semibold uppercase"
              style={{
                backgroundColor: 'rgba(15, 42, 74, 0.08)',
                color: navy,
                fontSize: 'clamp(5.5px, 1.9cqw, 7.5px)',
                lineHeight: 1.1,
              }}
            >
              {item.badgeText ?? 'FILED'}
            </span>
          </div>

          {/* Form rows */}
          <div className="my-auto flex flex-col gap-[1.5cqw] py-[1.6cqw]">
            <div className="flex items-center gap-[1.4cqw]">
              <span className="h-[3px] w-[30%] rounded-full bg-[#0F2A4A]/25" />
              <span className="h-[3px] flex-1 rounded-full bg-[#0F2A4A]/10" />
            </div>
            <div className="flex items-center gap-[1.4cqw]">
              <span className="h-[3px] w-[26%] rounded-full bg-[#0F2A4A]/25" />
              <span className="h-[3px] flex-1 rounded-full bg-[#0F2A4A]/10" />
            </div>
            <div className="flex items-center gap-[1.4cqw]">
              <span className="h-[3px] w-[34%] rounded-full bg-[#0F2A4A]/25" />
              <span className="h-[3px] flex-1 rounded-full bg-[#0F2A4A]/10" />
            </div>

            {/* Highlighted compliance box */}
            <div className="mt-[0.8cqw] rounded-[3px] border border-amber-500/35 bg-amber-500/[0.08] p-[1.4cqw]">
              <div className="h-[3px] w-[56%] rounded-full bg-[#0F2A4A]/35" />
              <div className="mt-[1cqw] h-[2.5px] w-[82%] rounded-full bg-[#0F2A4A]/15" />
            </div>
          </div>

          {/* Lower seal watermark (positioned above pocket tuck line) */}
          <div className="flex justify-end pb-[7cqw] pt-[0.6cqw]">
            <div className="flex h-[6.5cqw] w-[6.5cqw] items-center justify-center rounded-full border border-dashed border-teal-600/45 bg-teal-500/10">
              <svg
                viewBox="0 0 12 12"
                className="h-[55%] w-[55%]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 6.2 L4.9 8.6 L9.5 3.6"
                  stroke="#0EA5A4"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Primary Front Document: Official Licence / Compliance Certificate
  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden rounded-[4px] border border-slate-900/15 p-[1.4cqw] antialiased"
      style={{
        backgroundColor: paper,
        boxShadow:
          '0 12px 26px -6px rgba(5, 16, 32, 0.42), 0 3px 8px rgba(5, 16, 32, 0.18)',
      }}
    >
      {/* Inner hairline certificate frame */}
      <div className="flex h-full w-full flex-col overflow-hidden rounded-[2px] border border-[#0F2A4A]/18 bg-white/40">
        {/* Official Deep Navy Header */}
        <div
          className="flex shrink-0 items-center gap-[1.8cqw] border-b-2 border-amber-500 px-[2.2cqw] py-[1.8cqw]"
          style={{ backgroundColor: navy }}
        >
          {/* Crisp shield crest */}
          <div className="flex h-[5.2cqw] w-[5.2cqw] shrink-0 items-center justify-center rounded-full bg-white/12">
            <svg
              viewBox="0 0 16 16"
              className="h-[68%] w-[68%]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 2L13 4.4V8.2C13 11.2 10.9 13.4 8 14.3C5.1 13.4 3 11.2 3 8.2V4.4L8 2Z"
                stroke="#FFFFFF"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M5.6 8.2L7.2 9.8L10.6 6.4"
                stroke="#F59E0B"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <div
              className="truncate font-mono font-semibold uppercase tracking-wider text-white"
              style={{
                fontSize: 'clamp(7.5px, 2.9cqw, 10.5px)',
                lineHeight: 1.15,
              }}
            >
              {item.caption ?? 'LICENCE'}
            </div>
            <div
              className="mt-[0.3cqw] truncate font-medium tracking-wide text-slate-200/80"
              style={{
                fontSize: 'clamp(5.5px, 2cqw, 7.5px)',
                lineHeight: 1.15,
              }}
            >
              {item.subcaption ?? 'FSSAI · LABOUR · TRADE'}
            </div>
          </div>
        </div>

        {/* Certificate Body */}
        <div className="flex flex-1 flex-col justify-between p-[2.4cqw]">
          {/* Clause skeleton */}
          <div className="flex flex-col gap-[1.2cqw]">
            <div className="h-[3.5px] w-[48%] rounded-full bg-[#0F2A4A]/30" />
            <div className="h-[2.5px] w-full rounded-full bg-[#0F2A4A]/14" />
            <div className="h-[2.5px] w-[88%] rounded-full bg-[#0F2A4A]/14" />
          </div>

          {/* Crisp key-value registration table */}
          <div className="overflow-hidden rounded-[3px] border border-[#0F2A4A]/12 bg-[#0F2A4A]/[0.03]">
            <div className="flex items-center justify-between border-b border-[#0F2A4A]/10 px-[1.8cqw] py-[1.2cqw]">
              <span className="h-[2.5px] w-[28%] rounded-full bg-[#0F2A4A]/28" />
              <span className="h-[2.5px] w-[46%] rounded-full bg-[#0F2A4A]/14" />
            </div>
            <div className="flex items-center justify-between border-b border-[#0F2A4A]/10 px-[1.8cqw] py-[1.2cqw]">
              <span className="h-[2.5px] w-[32%] rounded-full bg-[#0F2A4A]/28" />
              <span className="h-[2.5px] w-[40%] rounded-full bg-[#0F2A4A]/14" />
            </div>
            <div className="flex items-center justify-between px-[1.8cqw] py-[1.2cqw]">
              <span className="h-[2.5px] w-[24%] rounded-full bg-[#0F2A4A]/28" />
              <span className="h-[2.5px] w-[48%] rounded-full bg-teal-500/55" />
            </div>
          </div>

          {/* Verified Approval Pill (positioned cleanly above pocket lip) */}
          <div className="flex items-center justify-between pb-[7.5cqw] pt-[0.6cqw]">
            <span className="inline-flex items-center gap-[1cqw] rounded-full border border-teal-600/35 bg-teal-500/12 px-[1.8cqw] py-[0.7cqw]">
              <span className="flex h-[2.6cqw] w-[2.6cqw] items-center justify-center rounded-full bg-[#0EA5A4]">
                <svg
                  viewBox="0 0 10 10"
                  className="h-[68%] w-[68%]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 5.2L4 7.2L8 3.2"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span
                className="font-mono font-bold uppercase tracking-wider text-teal-800"
                style={{
                  fontSize: 'clamp(5.5px, 2.05cqw, 8px)',
                  lineHeight: 1,
                }}
              >
                {item.badgeText ?? 'APPROVED'}
              </span>
            </span>

            <div className="flex flex-col items-end gap-[0.6cqw]">
              <div className="h-px w-[8cqw] bg-[#0F2A4A]/25" />
              <div className="h-[2px] w-[5.5cqw] rounded-full bg-[#0F2A4A]/18" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
