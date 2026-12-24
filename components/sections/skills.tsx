"use client";

import { useApp } from "@/components/app-provider";
import { skillGroups } from "@/lib/site-config";

export function Skills() {
  const { t } = useApp();

  return (
    <section
      id="skills"
      className="cv-auto scroll-mt-24 border-y border-line bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em]">
              {t.skills.heading}
            </h2>
          </div>
          <p className="max-w-sm text-base text-muted lg:col-span-5 lg:justify-self-end">
            {t.skills.intro}
          </p>
        </div>

        <dl className="mt-12 border-t border-line md:mt-16">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="grid gap-2.5 border-b border-line py-6 md:grid-cols-12 md:items-baseline md:gap-6 md:py-7"
            >
              <dt className="font-display text-2xl font-semibold tracking-[-0.02em] md:col-span-3">
                {t.skills.groups[group.id]}
              </dt>
              <dd className="text-pretty text-base leading-relaxed text-muted md:col-span-9 md:text-lg">
                {group.skills.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
