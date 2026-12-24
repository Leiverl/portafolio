"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { ManifestPlate } from "@/components/ui/manifest-plate";
import { siteConfig } from "@/lib/site-config";

const EASE = [0.23, 1, 0.32, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function Hero() {
  const { t } = useApp();

  return (
    <section className="relative overflow-hidden border-b border-line bg-background text-foreground">
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col justify-center px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-7">
            <motion.h1
              variants={item}
              className="font-display text-[clamp(2.5rem,7.4vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em] text-pretty"
            >
              <span className="block">{t.hero.titleStart}</span>
              <span className="block text-accent">{t.hero.titleEnd}</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl"
            >
              {t.hero.sub}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="focus-ring group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-[background-color,color,transform] duration-150 ease-out hover:bg-foreground hover:text-background active:scale-[0.98]"
              >
                {t.hero.primary}
                <ArrowRight
                  size={16}
                  weight="bold"
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                {t.hero.secondary}
                <ArrowUpRight size={16} weight="bold" aria-hidden />
              </a>
            </motion.div>
          </div>

          <motion.div variants={item} className="lg:col-span-5">
            <ManifestPlate />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
