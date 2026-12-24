"use client";

import {
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { siteConfig } from "@/lib/site-config";

export function Contact() {
  const { t } = useApp();

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line bg-surface text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(3.25rem,8vw,6.75rem)] font-bold leading-[0.9] tracking-[-0.035em]">
              {t.contact.heading}
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              {t.contact.intro}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <a
              href={siteConfig.emailCompose}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.contact.email}: ${siteConfig.email} (Gmail)`}
              className="focus-ring group flex h-14 items-center justify-between gap-3 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-foreground hover:text-background active:scale-[0.98] sm:text-base"
            >
              <span className="inline-flex min-w-0 items-center gap-2.5">
                <EnvelopeSimple size={19} weight="bold" aria-hidden className="shrink-0" />
                <span className="truncate">{siteConfig.email}</span>
              </span>
              <ArrowUpRight
                size={19}
                weight="bold"
                aria-hidden
                className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <div className="grid gap-3 min-[380px]:grid-cols-2">
              <a
                href={`tel:${siteConfig.phone}`}
                aria-label={`${t.contact.phone}: ${siteConfig.phoneDisplay}`}
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line px-4 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <Phone size={16} weight="bold" aria-hidden className="shrink-0" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <WhatsappLogo size={17} weight="bold" aria-hidden />
                {t.contact.whatsapp}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-foreground transition-colors duration-150 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <GithubLogo size={17} weight="bold" aria-hidden />
                {t.contact.github}
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-semibold text-foreground transition-colors duration-150 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <LinkedinLogo size={17} weight="bold" aria-hidden />
                {t.contact.linkedin}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
