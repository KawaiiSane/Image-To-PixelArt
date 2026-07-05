"use client";

import type { PaletteEntry } from "@/lib/palettes";
import { BUILTIN_PALETTES } from "@/lib/palettes";
import type { ProcessingOptions } from "@/lib/settings";
import { useLocale } from "@/lib/i18n/LocaleContext";

type ControlPanelProps = {
  pixelSize: number;
  onPixelSizeChange: (size: number) => void;
  paletteId: string;
  onPaletteIdChange: (id: string) => void;
  applyPalette: boolean;
  onApplyPaletteChange: (apply: boolean) => void;
  processing: ProcessingOptions;
  onProcessingChange: (options: ProcessingOptions) => void;
  customPalettes: PaletteEntry[];
  lospecUrl: string;
  onLospecUrlChange: (url: string) => void;
  onImportPalette: () => void;
  onClearPalettes: () => void;
  importError: string | null;
  importing: boolean;
};

function paletteLabel(palette: PaletteEntry, noneLabel: string): string {
  if (palette.id === "none") return noneLabel;
  return palette.name;
}

function SliderControl({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
      >
        {label} — {value}
      </label>
      <input
        id={id}
        type="range"
        min={-100}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

export function ControlPanel({
  pixelSize,
  onPixelSizeChange,
  paletteId,
  onPaletteIdChange,
  applyPalette,
  onApplyPaletteChange,
  processing,
  onProcessingChange,
  customPalettes,
  lospecUrl,
  onLospecUrlChange,
  onImportPalette,
  onClearPalettes,
  importError,
  importing,
}: ControlPanelProps) {
  const { t } = useLocale();
  const allPalettes = [...BUILTIN_PALETTES, ...customPalettes];

  const updateProcessing = (patch: Partial<ProcessingOptions>) => {
    onProcessingChange({ ...processing, ...patch });
  };

  return (
    <aside className="space-y-6 border border-washi bg-shiro/60 p-5">
      <span className="vertical-label mb-2 block text-xs text-sumi-muted/60">
        {t.controls.verticalLabel}
      </span>

      <div>
        <label
          htmlFor="pixel-size"
          className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
        >
          {t.controls.pixelSize} — {pixelSize}
        </label>
        <input
          id="pixel-size"
          type="range"
          min={1}
          max={64}
          value={pixelSize}
          onChange={(e) => onPixelSizeChange(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label
          htmlFor="palette"
          className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
        >
          {t.controls.palette}
        </label>
        <select
          id="palette"
          value={paletteId}
          onChange={(e) => onPaletteIdChange(e.target.value)}
          className="w-full border border-washi bg-kinari px-3 py-2 text-sm text-sumi outline-none focus:border-sumi-muted"
        >
          {allPalettes.map((p) => (
            <option key={p.id} value={p.id}>
              {paletteLabel(p, t.palettes.none)}
            </option>
          ))}
        </select>
        <label className="mt-3 flex items-center gap-2 text-sm text-sumi-muted">
          <input
            type="checkbox"
            checked={applyPalette}
            onChange={(e) => onApplyPaletteChange(e.target.checked)}
            className="rounded border-washi"
          />
          {t.controls.applyPalette}
        </label>
      </div>

      {applyPalette && paletteId !== "none" && (
        <div>
          <label
            htmlFor="dither"
            className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
          >
            {t.controls.dither}
          </label>
          <select
            id="dither"
            value={processing.dither}
            onChange={(e) =>
              updateProcessing({
                dither: e.target.value as ProcessingOptions["dither"],
              })
            }
            className="w-full border border-washi bg-kinari px-3 py-2 text-sm text-sumi outline-none focus:border-sumi-muted"
          >
            <option value="none">{t.controls.ditherNone}</option>
            <option value="floyd-steinberg">{t.controls.ditherFloyd}</option>
          </select>
        </div>
      )}

      <div className="border-t border-washi pt-5">
        <p className="mb-4 text-xs tracking-wider text-sumi-muted uppercase">
          {t.controls.customize}
        </p>
        <div className="space-y-4">
          <SliderControl
            id="brightness"
            label={t.controls.brightness}
            value={processing.brightness}
            onChange={(brightness) => updateProcessing({ brightness })}
          />
          <SliderControl
            id="contrast"
            label={t.controls.contrast}
            value={processing.contrast}
            onChange={(contrast) => updateProcessing({ contrast })}
          />
          <SliderControl
            id="saturation"
            label={t.controls.saturation}
            value={processing.saturation}
            onChange={(saturation) => updateProcessing({ saturation })}
          />
          <label className="flex items-center gap-2 text-sm text-sumi-muted">
            <input
              type="checkbox"
              checked={processing.grayscale}
              onChange={(e) =>
                updateProcessing({ grayscale: e.target.checked })
              }
              className="rounded border-washi"
            />
            {t.controls.grayscale}
          </label>
        </div>
      </div>

      <div className="border-t border-washi pt-5">
        <label
          htmlFor="lospec-url"
          className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
        >
          {t.controls.importLospec}
        </label>
        <div className="flex gap-2">
          <input
            id="lospec-url"
            type="url"
            placeholder={t.controls.lospecPlaceholder}
            value={lospecUrl}
            onChange={(e) => onLospecUrlChange(e.target.value)}
            className="min-w-0 flex-1 border border-washi bg-kinari px-3 py-2 text-sm text-sumi outline-none focus:border-sumi-muted"
          />
          <button
            type="button"
            onClick={onImportPalette}
            disabled={importing || !lospecUrl.trim()}
            className="shrink-0 border border-sumi bg-sumi px-3 py-2 text-xs text-shiro transition-colors hover:bg-black disabled:opacity-40"
          >
            {importing ? t.controls.importing : t.controls.import}
          </button>
        </div>
        {importError && (
          <p className="mt-2 text-xs text-accent-red">{importError}</p>
        )}
        {customPalettes.length > 0 && (
          <button
            type="button"
            onClick={onClearPalettes}
            className="mt-2 text-xs text-sumi-muted underline-offset-2 hover:text-sumi hover:underline"
          >
            {t.controls.clearPalettes}
          </button>
        )}
      </div>
    </aside>
  );
}
