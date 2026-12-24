"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { extraProjects, siteConfig } from "@/lib/site-config";

export function Extra() {
  const { t, lang } = useApp();

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-28">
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
          <li
            key={project.repo}
            className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:items-center md:gap-6 md:py-6"
          >
            <div className="md:col-span-6">
              <p className="font-display text-2xl font-semibold tracking-[-0.02em]">
                {project.name}
              </p>
              <p className="mt-1 text-sm text-muted md:text-base">
                {project.note[lang]}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring group inline-flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-strong"
                >
                  {t.extra.demo}
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    aria-hidden
                    className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ) : null}
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-11 items-center gap-2 rounded-full px-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
              >
                <GithubLogo size={16} weight="bold" aria-hidden />
                {t.extra.source}
              </a>
            </div>
          </li>
        ))}
        <li className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:items-center md:gap-6 md:py-6">
          <div className="md:col-span-6">
            <p className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.02em]">
              <GithubLogo size={22} weight="bold" aria-hidden />
              github.com/{siteConfig.handle}
            </p>
            <p className="mt-1 text-sm text-muted md:text-base">
              {siteConfig.publicRepos} {t.extra.repos}
            </p>
          </div>
          <div className="flex items-center md:col-span-6 md:justify-end">
            <a
              href={`${siteConfig.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group inline-flex h-11 items-center gap-2 rounded-full px-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
            >
              GitHub
              <ArrowUpRight
                size={16}
                weight="bold"
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </li>
      </ul>
    </section>
  );
}
