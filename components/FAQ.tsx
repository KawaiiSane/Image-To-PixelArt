"use client";

import { useLocale } from "@/lib/i18n/LocaleContext";

export function FAQ() {
  const { t } = useLocale();

  return (
    <section className="mt-24 border-t border-washi pt-16" id="about">
      <h2 className="font-serif-jp text-xl text-sumi">{t.faq.sectionTitle}</h2>

      <div className="mt-8 space-y-3">
        {t.faq.items.map((item) => (
          <details
            key={item.question}
            className="group border border-washi bg-shiro/60 px-5 py-4"
          >
            <summary className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-sumi">{item.question}</p>
              <span className="faq-chevron shrink-0 text-sumi-muted transition-transform">
                ▾
              </span>
            </summary>
            <p className="mt-4 border-t border-washi pt-4 text-sm leading-relaxed text-sumi-muted">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
