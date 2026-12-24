"use client";

import { Check, MapPin } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  const { t } = useApp();

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            {t.about.heading}
          </h2>
          <p className="mt-4 font-display text-xl font-semibold tracking-[-0.01em] text-accent md:text-2xl">
            {t.about.role}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} weight="bold" aria-hidden />
            {t.about.location}
          </p>
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal delay={0.05}>
            <p className="text-pretty text-xl leading-[1.5] tracking-[-0.01em] text-foreground md:text-2xl">
              {t.about.body1}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-pretty text-base leading-relaxed text-muted md:text-lg">
              {t.about.body2}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-10 grid gap-x-8 border-t border-line sm:grid-cols-2">
              {t.about.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-line py-3.5 text-sm leading-snug md:text-[15px]"
                >
                  <Check
                    size={16}
                    weight="bold"
                    aria-hidden
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
