"use client";

import { DEMO_PRESETS, type DemoPreset } from "@/lib/demos";
import { useLocale } from "@/lib/i18n/LocaleContext";

type DemoSectionProps = {
  onSelect: (demo: DemoPreset) => void;
};

export function DemoSection({ onSelect }: DemoSectionProps) {
  const { t } = useLocale();

  return (
    <section className="mt-24 border-t border-washi pt-16" id="demos">
      <h2 className="font-serif-jp text-xl text-sumi">{t.demos.sectionTitle}</h2>

      <div className="mt-8 grid grid-cols-1 gap-5">
        {DEMO_PRESETS.map((demo) => (
          <DemoCard key={demo.id} demo={demo} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

function DemoCard({
  demo,
  onSelect,
}: {
  demo: DemoPreset;
  onSelect: (demo: DemoPreset) => void;
}) {
  const { t } = useLocale();
  const demoCopy = t.demos[demo.id];

  return (
    <button
      type="button"
      onClick={() => onSelect(demo)}
      className="group border border-washi bg-shiro/80 p-5 text-left transition-all hover:border-sumi-muted/30 hover:shadow-sm"
    >
      <div className="grid gap-5 md:grid-cols-[1fr_200px] md:items-center">
        <div>
          <p className="font-serif-jp text-lg text-sumi">{demoCopy.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-sumi-muted">
            {demoCopy.description}
          </p>
          <p className="mt-2 text-xs text-sumi-muted/70">
            {t.demos.pixelSize}: {demo.pixelSize}
            {demo.paletteId !== "none" &&
              ` · ${t.demos.palette}: ${demo.paletteId}`}
          </p>
          <span className="mt-3 inline-block text-xs text-ai">
            {t.demos.artDemo}
          </span>
        </div>
        <div className="aspect-video overflow-hidden border border-washi bg-kinari md:aspect-square">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={demo.image}
            alt={demoCopy.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </button>
  );
}
