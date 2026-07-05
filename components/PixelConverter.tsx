"use client";

import { useCallback, useEffect, useState } from "react";
import { UploadZone } from "./UploadZone";
import { ControlPanel } from "./ControlPanel";
import { PreviewPanel } from "./PreviewPanel";
import { DemoSection } from "./DemoSection";
import { FAQ } from "./FAQ";
import {
  loadImage,
  loadImageFromFile,
  pixelateImage,
  type PixelateResult,
} from "@/lib/pixelate";
import { getPaletteById, type PaletteEntry } from "@/lib/palettes";
import {
  loadCustomPalettes,
  saveCustomPalettes,
  clearCustomPalettes as clearStoredPalettes,
} from "@/lib/storage";
import { importLospecPalette } from "@/lib/lospec";
import type { DemoPreset } from "@/lib/demos";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { translateError } from "@/lib/i18n/translations";
import {
  DEFAULT_EXPORT,
  DEFAULT_PROCESSING,
  type ExportOptions,
  type ProcessingOptions,
} from "@/lib/settings";

function scrollToConverter() {
  requestAnimationFrame(() => {
    document.getElementById("converter")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
}

type ConverterState = {
  sourceUrl: string | null;
  sourceImage: HTMLImageElement | null;
  pixelSize: number;
  paletteId: string;
  applyPalette: boolean;
};

export function PixelConverter() {
  const { t, locale } = useLocale();
  const [state, setState] = useState<ConverterState>({
    sourceUrl: null,
    sourceImage: null,
    pixelSize: 16,
    paletteId: "none",
    applyPalette: false,
  });
  const [processing, setProcessing] = useState<ProcessingOptions>(
    DEFAULT_PROCESSING
  );
  const [exportOptions, setExportOptions] =
    useState<ExportOptions>(DEFAULT_EXPORT);
  const [result, setResult] = useState<PixelateResult | null>(null);
  const [customPalettes, setCustomPalettes] = useState<PaletteEntry[]>([]);
  const [lospecUrl, setLospecUrl] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCustomPalettes(loadCustomPalettes());
  }, []);

  const processImage = useCallback(
    (
      img: HTMLImageElement,
      pixelSize: number,
      paletteId: string,
      applyPalette: boolean,
      options: ProcessingOptions
    ) => {
      const palette = getPaletteById(paletteId, customPalettes);
      const colors =
        applyPalette && palette && palette.colors.length > 0
          ? palette.colors
          : null;
      const res = pixelateImage(
        img,
        pixelSize,
        colors,
        !!colors,
        options
      );
      setResult(res);
    },
    [customPalettes]
  );

  useEffect(() => {
    if (!state.sourceImage) return;
    processImage(
      state.sourceImage,
      state.pixelSize,
      state.paletteId,
      state.applyPalette,
      processing
    );
  }, [
    state.sourceImage,
    state.pixelSize,
    state.paletteId,
    state.applyPalette,
    processing,
    processImage,
  ]);

  const loadSource = useCallback(async (src: string, file?: File) => {
    setLoading(true);
    try {
      const img = file ? await loadImageFromFile(file) : await loadImage(src);
      setState((s) => ({
        ...s,
        sourceUrl: file ? URL.createObjectURL(file) : src,
        sourceImage: img,
      }));
    } finally {
      setLoading(false);
    }
  }, []);

  const handleFileSelect = useCallback(
    (file: File) => {
      loadSource("", file);
    },
    [loadSource]
  );

  const handleExampleSelect = useCallback(
    async (src: string, pixelSize: number, paletteId: string) => {
      setState((s) => ({
        ...s,
        pixelSize,
        paletteId,
        applyPalette: paletteId !== "none",
      }));
      await loadSource(src);
      scrollToConverter();
    },
    [loadSource]
  );

  const handleDemoSelect = useCallback(
    async (demo: DemoPreset) => {
      setState((s) => ({
        ...s,
        pixelSize: demo.pixelSize,
        paletteId: demo.paletteId,
        applyPalette: demo.paletteId !== "none",
      }));
      await loadSource(demo.image);
      scrollToConverter();
    },
    [loadSource]
  );

  const handleImportPalette = async () => {
    setImportError(null);
    setImporting(true);
    try {
      const entry = await importLospecPalette(lospecUrl);
      const updated = [
        ...customPalettes.filter((p) => p.id !== entry.id),
        entry,
      ];
      setCustomPalettes(updated);
      saveCustomPalettes(updated);
      setState((s) => ({ ...s, paletteId: entry.id, applyPalette: true }));
      setLospecUrl("");
    } catch (e) {
      const message = e instanceof Error ? e.message : t.errors.importFailed;
      setImportError(translateError(locale, message));
    } finally {
      setImporting(false);
    }
  };

  const handleClearPalettes = () => {
    clearStoredPalettes();
    setCustomPalettes([]);
    setState((s) => ({ ...s, paletteId: "none", applyPalette: false }));
  };

  const displayScale = result
    ? Math.min(
        12,
        Math.floor(360 / Math.max(result.gridWidth, result.gridHeight))
      )
    : 8;

  return (
    <div className="mx-auto max-w-3xl px-6 pb-8">
      <section className="py-16 text-center">
        <h1 className="font-serif-jp text-4xl font-medium tracking-wide text-sumi md:text-5xl">
          白判
        </h1>
        <p className="mt-3 font-serif-jp text-base text-sumi-muted">
          {t.hero.tagline}
        </p>
        <p className="mt-2 text-sm text-sumi-muted/80">{t.hero.subtitle}</p>
      </section>

      <div id="converter" className="scroll-mt-6">
        <UploadZone
          onFileSelect={handleFileSelect}
          onExampleSelect={handleExampleSelect}
          disabled={loading}
        />

        {state.sourceImage && (
          <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr] lg:pl-6">
            <ControlPanel
            pixelSize={state.pixelSize}
            onPixelSizeChange={(pixelSize) =>
              setState((s) => ({ ...s, pixelSize }))
            }
            paletteId={state.paletteId}
            onPaletteIdChange={(paletteId) =>
              setState((s) => ({ ...s, paletteId }))
            }
            applyPalette={state.applyPalette}
            onApplyPaletteChange={(applyPalette) =>
              setState((s) => ({ ...s, applyPalette }))
            }
            processing={processing}
            onProcessingChange={setProcessing}
            customPalettes={customPalettes}
            lospecUrl={lospecUrl}
            onLospecUrlChange={setLospecUrl}
            onImportPalette={handleImportPalette}
            onClearPalettes={handleClearPalettes}
            importError={importError}
            importing={importing}
            />
            <PreviewPanel
              result={result}
              sourceUrl={state.sourceUrl}
              displayScale={displayScale}
              exportOptions={exportOptions}
              onExportOptionsChange={setExportOptions}
            />
          </div>
        )}
      </div>

      <DemoSection onSelect={handleDemoSelect} />
      <FAQ />
    </div>
  );
}
