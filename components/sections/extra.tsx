"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { extraProjects, siteConfig } from "@/lib/site-config";

export function Extra() {
  const { t, lang } = useApp();

  return (
    <section className="cv-auto mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-28">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            {t.extra.heading}
          </h2>
        </div>
        <p className="max-w-sm text-base text-muted lg:col-span-5 lg:justify-self-end">
          {t.extra.intro}
        </p>
      </div>

      <ul className="mt-12 border-t border-line md:mt-16">
        {extraProjects.map((project) => (
          <li key={project.repo} className="border-b border-line">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group grid gap-1 rounded-sm py-5 md:grid-cols-12 md:items-center md:gap-6 md:py-6"
            >
              <span className="font-display text-2xl font-semibold tracking-[-0.02em] transition-colors duration-150 group-hover:text-accent md:col-span-4">
                {project.name}
              </span>
              <span className="text-sm text-muted md:col-span-6 md:text-base">
                {project.note[lang]}
              </span>
              <span className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-150 group-hover:text-accent md:col-span-2 md:mt-0 md:justify-self-end">
                {t.extra.source}
                <ArrowUpRight
                  size={16}
                  weight="bold"
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          </li>
        ))}
        <li className="border-b border-line">
          <a
            href={`${siteConfig.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring group grid gap-1 rounded-sm py-5 md:grid-cols-12 md:items-center md:gap-6 md:py-6"
          >
            <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.02em] transition-colors duration-150 group-hover:text-accent md:col-span-4">
              <GithubLogo size={22} weight="bold" aria-hidden />
              github.com/{siteConfig.handle}
            </span>
            <span className="text-sm text-muted md:col-span-6 md:text-base">
              {siteConfig.publicRepos} {t.extra.repos}
            </span>
            <span className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-150 group-hover:text-accent md:col-span-2 md:mt-0 md:justify-self-end">
              GitHub
              <ArrowUpRight
                size={16}
                weight="bold"
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}
