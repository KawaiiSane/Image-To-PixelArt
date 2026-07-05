"use client";

import { useCallback, useRef, useState } from "react";
import { EXAMPLE_CHIPS } from "@/lib/demos";
import { useLocale } from "@/lib/i18n/LocaleContext";

type UploadZoneProps = {
  onFileSelect: (file: File) => void;
  onExampleSelect: (src: string, pixelSize: number, paletteId: string) => void;
  disabled?: boolean;
};

export function UploadZone({
  onFileSelect,
  onExampleSelect,
  disabled,
}: UploadZoneProps) {
  const { t } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const file = files?.[0];
      if (file && file.type.startsWith("image/")) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  return (
    <section className="relative">
      <span className="vertical-label absolute -left-8 top-4 hidden text-xs text-sumi-muted/60 lg:block">
        {t.upload.verticalLabel}
      </span>

      <div
        role="button"
        tabIndex={0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`cursor-pointer rounded-sm border border-dashed px-8 py-14 text-center transition-all ${
          dragOver
            ? "border-sumi bg-shiro shadow-sm"
            : "border-washi bg-shiro/80 hover:border-sumi-muted/40 hover:bg-shiro"
        } ${disabled ? "pointer-events-none opacity-50" : ""}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <p className="font-serif-jp text-lg text-sumi">{t.upload.chooseImage}</p>
        <p className="mt-2 text-sm text-sumi-muted">{t.upload.hint}</p>
        <p className="mt-1 text-xs text-sumi-muted/70">{t.upload.formats}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm">
        <span className="text-sumi-muted">{t.upload.examples}</span>
        <span className="text-washi">·</span>
        {EXAMPLE_CHIPS.map((chip, i) => (
          <span key={chip.id} className="flex items-center gap-2">
            {i > 0 && <span className="text-washi">·</span>}
            <button
              type="button"
              onClick={() =>
                onExampleSelect(chip.image, chip.pixelSize, chip.paletteId)
              }
              className="text-ai underline-offset-2 transition-colors hover:text-sumi hover:underline"
            >
              {t.examples[chip.id]}
            </button>
          </span>
        ))}
      </div>
    </section>
  );
}
