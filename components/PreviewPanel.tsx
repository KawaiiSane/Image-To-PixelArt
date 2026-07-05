"use client";

import { useEffect, useRef } from "react";
import {
  downloadCanvas,
  getExportScale,
  renderToCanvas,
  type PixelateResult,
} from "@/lib/pixelate";
import type { ExportOptions } from "@/lib/settings";
import { useLocale } from "@/lib/i18n/LocaleContext";

type PreviewPanelProps = {
  result: PixelateResult | null;
  sourceUrl: string | null;
  displayScale: number;
  exportOptions: ExportOptions;
  onExportOptionsChange: (options: ExportOptions) => void;
};

export function PreviewPanel({
  result,
  sourceUrl,
  displayScale,
  exportOptions,
  onExportOptionsChange,
}: PreviewPanelProps) {
  const { t } = useLocale();
  const originalRef = useRef<HTMLCanvasElement>(null);
  const pixelRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!result || !pixelRef.current) return;
    const canvas = renderToCanvas(result.imageData, displayScale);
    const ctx = pixelRef.current.getContext("2d");
    if (!ctx) return;
    pixelRef.current.width = canvas.width;
    pixelRef.current.height = canvas.height;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(canvas, 0, 0);
  }, [result, displayScale]);

  useEffect(() => {
    if (!sourceUrl || !originalRef.current) return;
    const img = new Image();
    img.onload = () => {
      const canvas = originalRef.current;
      if (!canvas) return;
      const maxW = 360;
      const scale = Math.min(1, maxW / img.naturalWidth);
      canvas.width = img.naturalWidth * scale;
      canvas.height = img.naturalHeight * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = sourceUrl;
  }, [sourceUrl]);

  if (!result || !sourceUrl) return null;

  const exportScale = getExportScale(
    result,
    exportOptions.sizeMode,
    exportOptions.customScale
  );
  const outputWidth = result.gridWidth * exportScale;
  const outputHeight = result.gridHeight * exportScale;

  const updateExport = (patch: Partial<ExportOptions>) => {
    onExportOptionsChange({ ...exportOptions, ...patch });
  };

  const handleDownload = () => {
    const canvas = renderToCanvas(result.imageData, exportScale);
    const transparent =
      exportOptions.format === "png" && exportOptions.transparentBackground;

    downloadCanvas(
      canvas,
      `shiro-ban.${exportOptions.format === "jpeg" ? "jpg" : exportOptions.format}`,
      exportOptions.format,
      exportOptions.jpegQuality,
      exportOptions.backgroundColor,
      transparent
    );
  };

  const showBgOptions =
    exportOptions.format === "png" || exportOptions.format === "webp";
  const jpegForcedOpaque = exportOptions.format === "jpeg";

  return (
    <section className="relative mt-10">
      <span className="vertical-label absolute -left-8 top-4 hidden text-xs text-sumi-muted/60 lg:block">
        {t.preview.verticalLabel}
      </span>

      <div className="mb-4 space-y-4 border border-washi bg-shiro/60 p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="export-format"
              className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
            >
              {t.preview.format}
            </label>
            <select
              id="export-format"
              value={exportOptions.format}
              onChange={(e) => {
                const format = e.target.value as ExportOptions["format"];
                updateExport({
                  format,
                  transparentBackground:
                    format === "jpeg" ? false : exportOptions.transparentBackground,
                });
              }}
              className="w-full border border-washi bg-kinari px-3 py-2 text-sm text-sumi outline-none focus:border-sumi-muted"
            >
              <option value="png">PNG</option>
              <option value="jpeg">JPEG</option>
              <option value="webp">WebP</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="export-size"
              className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
            >
              {t.preview.sizeMode}
            </label>
            <select
              id="export-size"
              value={exportOptions.sizeMode}
              onChange={(e) =>
                updateExport({
                  sizeMode: e.target.value as ExportOptions["sizeMode"],
                })
              }
              className="w-full border border-washi bg-kinari px-3 py-2 text-sm text-sumi outline-none focus:border-sumi-muted"
            >
              <option value="grid">{t.preview.sizeGrid}</option>
              <option value="original">{t.preview.sizeOriginal}</option>
              <option value="custom">{t.preview.sizeCustom}</option>
            </select>
          </div>
        </div>

        {exportOptions.sizeMode === "custom" && (
          <div>
            <label
              htmlFor="custom-scale"
              className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
            >
              {t.preview.customScale} — {exportOptions.customScale}×
            </label>
            <input
              id="custom-scale"
              type="range"
              min={1}
              max={64}
              value={exportOptions.customScale}
              onChange={(e) =>
                updateExport({ customScale: Number(e.target.value) })
              }
              className="w-full"
            />
          </div>
        )}

        {exportOptions.format === "jpeg" && (
          <div>
            <label
              htmlFor="jpeg-quality"
              className="mb-2 block text-xs tracking-wider text-sumi-muted uppercase"
            >
              {t.preview.jpegQuality} — {Math.round(exportOptions.jpegQuality * 100)}%
            </label>
            <input
              id="jpeg-quality"
              type="range"
              min={50}
              max={100}
              value={Math.round(exportOptions.jpegQuality * 100)}
              onChange={(e) =>
                updateExport({ jpegQuality: Number(e.target.value) / 100 })
              }
              className="w-full"
            />
          </div>
        )}

        {showBgOptions && !jpegForcedOpaque && (
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-sumi-muted">
              <input
                type="checkbox"
                checked={exportOptions.transparentBackground}
                onChange={(e) =>
                  updateExport({ transparentBackground: e.target.checked })
                }
                className="rounded border-washi"
              />
              {t.preview.transparentBg}
            </label>
            {!exportOptions.transparentBackground && (
              <label className="flex items-center gap-2 text-sm text-sumi-muted">
                {t.preview.background}
                <input
                  type="color"
                  value={exportOptions.backgroundColor}
                  onChange={(e) =>
                    updateExport({ backgroundColor: e.target.value })
                  }
                  className="h-8 w-10 cursor-pointer border border-washi bg-kinari"
                />
              </label>
            )}
          </div>
        )}

        {jpegForcedOpaque && (
          <label className="flex items-center gap-2 text-sm text-sumi-muted">
            {t.preview.background}
            <input
              type="color"
              value={exportOptions.backgroundColor}
              onChange={(e) =>
                updateExport({ backgroundColor: e.target.value })
              }
              className="h-8 w-10 cursor-pointer border border-washi bg-kinari"
            />
          </label>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-washi pt-4">
          <p className="text-sm text-sumi-muted">
            {t.preview.outputDimensions}: {outputWidth} × {outputHeight} px
            <span className="ml-2 text-xs text-sumi-muted/70">
              ({result.gridWidth} × {result.gridHeight} grid)
            </span>
          </p>
          <button
            type="button"
            onClick={handleDownload}
            className="border border-sumi bg-sumi px-5 py-2 text-sm text-shiro transition-colors hover:bg-black"
          >
            {t.preview.download}
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <div className="pixel-preview">
          <p className="mb-2 font-serif-jp text-sm text-sumi-muted">
            {t.preview.original}
          </p>
          <div className="flex items-center justify-center border border-washi bg-shiro p-4">
            <canvas ref={originalRef} className="max-w-full" />
          </div>
        </div>
        <div className="pixel-preview md:mt-6">
          <p className="mb-2 font-serif-jp text-sm text-sumi">
            {t.preview.result}
          </p>
          <div className="flex items-center justify-center border border-washi bg-shiro p-4 shadow-sm">
            <canvas ref={pixelRef} className="max-w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
