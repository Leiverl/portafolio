"use client";

import Link from "next/link";
import { Moon, Sun } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";

const NAV_KEYS = ["about", "projects", "skills", "publication", "contact"] as const;

export function Navbar() {
  const { t, lang, setLang, theme, setTheme } = useApp();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
        <Link
          href="#top"
          className="focus-ring group flex items-baseline rounded-sm"
        >
          <span className="font-display text-xl font-bold tracking-[-0.02em] text-foreground">
            Leiver Lazo
          </span>
          <span aria-hidden className="text-xl font-bold text-accent">
            .
          </span>
          <span className="ml-2 hidden text-xs font-medium text-muted sm:inline">
            {t.nav.role}
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {NAV_KEYS.map((key) => (
            <Link
              key={key}
              href={`#${key}`}
              className="focus-ring group relative rounded-sm py-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
            >
              {t.nav[key]}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t.common.langSwitch}
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="focus-ring flex h-11 min-w-11 items-center justify-center gap-1 rounded-full border border-line px-3 text-xs font-semibold transition-colors duration-150 hover:border-accent focus-visible:outline-offset-2 active:scale-[0.96] md:h-10 md:min-w-10"
          >
            <span className={lang === "es" ? "text-accent" : "text-muted"}>ES</span>
            <span aria-hidden className="text-line">
              /
            </span>
            <span className={lang === "en" ? "text-accent" : "text-muted"}>EN</span>
          </button>
          <button
            type="button"
            aria-label={theme === "dark" ? t.common.themeLight : t.common.themeDark}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="focus-ring flex size-11 items-center justify-center rounded-full border border-line text-foreground transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-offset-2 active:scale-[0.96] md:size-10"
          >
            {theme === "dark" ? (
              <Sun size={17} weight="bold" aria-hidden />
            ) : (
              <Moon size={17} weight="bold" aria-hidden />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
