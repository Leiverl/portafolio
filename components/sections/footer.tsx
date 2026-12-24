"use client";

import { ArrowUp } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-field text-field-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-field-line px-5 py-6 text-sm md:px-8">
        <p>
          © {new Date().getFullYear()} Leiver Lazo · {t.footer.madeIn}
        </p>
        <a
          href="#top"
          className="focus-ring-field -mx-2 inline-flex h-11 items-center gap-2 rounded-full px-2 font-medium transition-colors duration-150 hover:text-field-fg"
        >
          <ArrowUp size={15} weight="bold" aria-hidden />
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
