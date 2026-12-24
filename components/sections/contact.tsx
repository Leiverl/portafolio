"use client";

import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { siteConfig } from "@/lib/site-config";

export function Contact() {
  const { t } = useApp();

  return (
    <section id="contact" className="cv-auto scroll-mt-24 bg-field text-field-fg">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(3.25rem,8vw,6.75rem)] font-bold leading-[0.9] tracking-[-0.035em]">
              {t.contact.heading}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-field-muted">
              {t.contact.intro}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="focus-ring-field group flex h-14 items-center justify-between rounded-full bg-field-accent px-6 text-base font-semibold text-field-ink transition-colors duration-150 hover:bg-field-fg hover:text-field active:scale-[0.98]"
            >
              <span className="inline-flex items-center gap-2.5">
                <EnvelopeSimple size={19} weight="bold" aria-hidden />
                {t.contact.email}
              </span>
              <ArrowUpRight
                size={19}
                weight="bold"
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-field inline-flex h-12 items-center justify-center gap-2 rounded-full border border-field-line text-sm font-semibold text-field-fg transition-colors duration-150 hover:border-field-accent hover:text-field-accent active:scale-[0.98]"
              >
                <GithubLogo size={17} weight="bold" aria-hidden />
                {t.contact.github}
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-field inline-flex h-12 items-center justify-center gap-2 rounded-full border border-field-line text-sm font-semibold text-field-fg transition-colors duration-150 hover:border-field-accent hover:text-field-accent active:scale-[0.98]"
              >
                <LinkedinLogo size={17} weight="bold" aria-hidden />
                {t.contact.linkedin}
              </a>
            </div>
            <p className="mt-2 px-2 font-mono text-xs text-field-muted">{siteConfig.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
