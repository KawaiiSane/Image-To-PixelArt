"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const { t } = useLocale();

  return (
    <header className="border-b border-washi/80 bg-shiro/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-serif-jp text-2xl font-medium tracking-wide text-sumi">
            白判
          </span>
          <span className="text-xs tracking-[0.25em] text-sumi-muted uppercase">
            Shiro-ban
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-sumi-muted sm:gap-6">
          <a href="#about" className="transition-colors hover:text-sumi">
            {t.nav.about}
          </a>
          <Link href="/privacy" className="transition-colors hover:text-sumi">
            {t.nav.privacy}
          </Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
