import { useState } from 'react';
import {
  BifoldFolder,
  DEFAULT_LICENSE_ITEMS,
  type FolderItem,
  type FolderSize,
  type FolderTheme,
  type FolderTrigger,
} from './components/bifold-folder';

const PRESET_THEMES: Record<
  string,
  { label: string; swatch: string; theme: Partial<FolderTheme> }
> = {
  hvNavy: {
    label: 'HV Consultancy Navy',
    swatch: '#0F2A4A',
    theme: {},
  },
  emerald: {
    label: 'Archival Emerald',
    swatch: '#08382A',
    theme: {
      doorOuter: '#08382A',
      doorInner: '#093327',
      backplate: '#052F25',
      pocket: '#0B392C',
      pocketHighlight: '#104637',
      pocketShadow: 'rgba(3, 24, 17, 0.72)',
      emblem: '#FFFFFF',
      snapWell: '#04241B',
      shadowColor: 'rgba(4, 34, 24, 0.28)',
    },
  },
  burgundy: {
    label: 'Oxblood Folio',
    swatch: '#3D141C',
    theme: {
      doorOuter: '#3D141C',
      doorInner: '#361118',
      backplate: '#290B11',
      pocket: '#471821',
      pocketHighlight: '#5A212C',
      pocketShadow: 'rgba(28, 7, 12, 0.72)',
      emblem: '#F59E0B',
      snapWell: '#23080D',
      shadowColor: 'rgba(42, 10, 18, 0.30)',
    },
  },
};

export default function App() {
  const [themeKey, setThemeKey] = useState<string>('hvNavy');
  const [size, setSize] = useState<FolderSize>('md');
  const [trigger, setTrigger] = useState<FolderTrigger>('both');
  const [selectedItem, setSelectedItem] = useState<FolderItem | null>(null);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-[#F8FAFC] px-6 py-10 text-slate-900">
      {/* Subtle minimalist header */}
      <header className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div>
          <h1 className="font-mono text-xs uppercase tracking-widest text-slate-500">
            HV Consultancy · Licence &amp; Compliance Dossier
          </h1>
          <p className="mt-0.5 text-sm text-slate-600">
            Hover to open, click or press Enter to pin open and inspect documents.
          </p>
        </div>

        {selectedItem && (
          <div className="rounded-full border border-teal-600/20 bg-teal-500/10 px-3 py-1 font-mono text-xs text-teal-800">
            Selected: {selectedItem.label}
          </div>
        )}
      </header>

      {/* Primary Stage */}
      <section
        aria-label="Interactive licence folder preview"
        className="flex flex-1 items-center justify-center py-16"
      >
        <BifoldFolder
          title="Licence dossier"
          countLabel="02 docs"
          items={DEFAULT_LICENSE_ITEMS}
          theme={PRESET_THEMES[themeKey].theme}
          size={size}
          trigger={trigger}
          onItemClick={(item) => setSelectedItem(item)}
        />
      </section>

      {/* Compact Control Dock */}
      <footer className="flex w-full max-w-3xl flex-wrap items-center justify-center gap-6 rounded-2xl border border-slate-200/90 bg-white/85 px-5 py-3.5 text-xs shadow-sm backdrop-blur-sm">
        {/* Theme Swatches */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Finish
          </span>
          <div className="flex items-center gap-1.5">
            {Object.entries(PRESET_THEMES).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                onClick={() => setThemeKey(key)}
                title={preset.label}
                aria-label={preset.label}
                aria-pressed={themeKey === key}
                className={`h-6 w-6 rounded-full border transition-transform ${
                  themeKey === key
                    ? 'scale-110 border-slate-900 ring-2 ring-slate-900/20'
                    : 'border-black/15 hover:scale-105'
                }`}
                style={{ backgroundColor: preset.swatch }}
              />
            ))}
          </div>
        </div>

        <div className="h-4 w-px bg-slate-200" aria-hidden="true" />

        {/* Size Presets */}
        <div className="flex items-center gap-1.5">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Size
          </span>
          {(['sm', 'md', 'lg'] as const).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setSize(preset)}
              className={`rounded-lg px-2.5 py-1 font-mono uppercase transition-colors ${
                size === preset
                  ? 'bg-[#0F2A4A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        <div className="h-4 w-px bg-slate-200" aria-hidden="true" />

        {/* Trigger Mode */}
        <div className="flex items-center gap-1.5">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Trigger
          </span>
          {(['both', 'hover', 'click'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTrigger(mode)}
              className={`rounded-lg px-2.5 py-1 font-mono transition-colors ${
                trigger === mode
                  ? 'bg-[#0F2A4A] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </footer>
    </main>
  );
}
