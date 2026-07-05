"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function PrivacyContent() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <Link
        href="/"
        className="text-sm text-ai underline-offset-2 hover:underline"
      >
        {t.privacy.back}
      </Link>
      <h1 className="mt-8 font-serif-jp text-3xl text-sumi">{t.privacy.title}</h1>

      <div className="mt-10 space-y-6 text-sm leading-relaxed text-sumi-muted">
        {t.privacy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-base font-medium text-sumi">{section.title}</h2>
            <p className="mt-2">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
