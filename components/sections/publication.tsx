"use client";

import { ArrowUpRight, ChartLineUp } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { publication } from "@/lib/site-config";

export function Publication() {
  const { t } = useApp();

  return (
    <section
      id="publication"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-24 md:px-8 md:pb-28"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            {t.publication.heading}
          </h2>
        </div>
        <p className="max-w-sm text-base text-muted lg:col-span-5 lg:justify-self-end">
          {t.publication.intro}
        </p>
      </div>

      <article className="mt-12 rounded-[28px] border border-line bg-surface p-6 md:mt-16 md:p-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
              <span>{t.publication.type}</span>
              <span aria-hidden>·</span>
              <span>{publication.journal}</span>
              <span aria-hidden>·</span>
              <span>{publication.citation}</span>
              <span aria-hidden>·</span>
              <span>{publication.year}</span>
            </p>

            <h3 className="mt-4 text-balance font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.08] tracking-[-0.025em]">
              {t.publication.title}
            </h3>

            <p className="mt-4 text-sm text-muted md:text-base">{publication.authors}</p>

            <p className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-muted">
              {t.publication.summary}
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-2.5 gap-y-1.5 font-mono text-xs text-foreground/80">
              {t.publication.keywords.map((keyword, i) => (
                <li key={keyword} className="flex items-center gap-2.5">
                  {keyword}
                  {i < t.publication.keywords.length - 1 ? (
                    <span aria-hidden className="text-muted/40">
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:items-end">
            <div className="lg:text-right">
              <p className="font-mono text-[11px] text-muted">{t.publication.doiLabel}</p>
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-1 inline-block break-all rounded-sm font-mono text-sm text-foreground underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                {publication.doi}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-foreground hover:text-background active:scale-[0.98]"
              >
                {t.publication.read}
                <ArrowUpRight
                  size={16}
                  weight="bold"
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={publication.dashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <ChartLineUp size={17} weight="bold" aria-hidden />
                {t.publication.dashboard}
                <ArrowUpRight
                  size={16}
                  weight="bold"
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
