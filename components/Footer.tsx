"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="mt-24 border-t border-washi/80 bg-shiro/40">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex flex-col items-center gap-4 text-center text-sm text-sumi-muted">
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-sumi">
              {t.footer.privacy}
            </Link>
          </div>
          <p className="max-w-md leading-relaxed">
            © {new Date().getFullYear()} 白判 Shiro-ban. {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
