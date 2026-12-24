"use client";

import Image from "next/image";
import { ArrowUpRight, GithubLogo, Lock } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/lib/site-config";
import type { Project } from "@/lib/site-config";

function CardLinks({ project }: { project: Project }) {
  const { t } = useApp();
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition-[background-color,transform] duration-150 ease-out hover:bg-accent-strong active:scale-[0.98]"
        >
          {t.projects.demo}
          <ArrowUpRight
            size={15}
            weight="bold"
            aria-hidden
            className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      ) : null}
      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold transition-colors duration-150 hover:bg-surface active:scale-[0.98]"
        >
          <GithubLogo size={16} weight="bold" aria-hidden />
          {t.projects.source}
        </a>
      ) : (
        <span className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-muted">
          <Lock size={15} weight="bold" aria-hidden />
          {t.projects.privateSource}
        </span>
      )}
    </div>
  );
}

function ProjectRecord({ project, index }: { project: Project; index: number }) {
  const { t, lang } = useApp();
  const imageRight = index % 2 === 1;

  return (
    <Reveal>
      <article
        id={project.id}
        className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div
          className={`rounded-[20px] border border-line bg-surface p-2 ${
            imageRight ? "lg:order-2 lg:col-span-7" : "lg:order-1 lg:col-span-7"
          }`}
        >
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-surface-raised">
            <Image
              src={project.img}
              alt={`${project.name}: ${project.tagline[lang]}`}
              fill
              sizes="(max-width: 1024px) 100vw, 640px"
              className="object-cover object-top"
            />
          </div>
          {project.gallery?.length ? (
            <div className="mt-2 grid grid-cols-3 gap-2">
              {project.gallery.map((shot) => (
                <div
                  key={shot.src}
                  className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface-raised"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt[lang]}
                    fill
                    sizes="(max-width: 1024px) 30vw, 200px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div
          className={`${
            imageRight ? "lg:order-1 lg:col-span-5" : "lg:order-2 lg:col-span-5"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2.5 text-sm text-muted">
            <span>{project.sector[lang]}</span>
            {project.featured ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                {t.projects.flagship}
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            {project.name}
          </h3>
          <p className="mt-2 text-lg font-medium text-foreground md:text-xl">
            {project.tagline[lang]}
          </p>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted">
            {project.description[lang]}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-2.5 gap-y-1.5 font-mono text-xs text-foreground/80">
            {project.stack.map((tech, i) => (
              <li key={tech} className="flex items-center gap-2.5">
                {tech}
                {i < project.stack.length - 1 ? (
                  <span aria-hidden className="text-muted/40">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-start gap-2 text-sm text-muted">
            <span
              aria-hidden
              className="mt-1.5 size-1.5 shrink-0 rounded-full"
              style={{ background: project.accent }}
            />
            {project.fact[lang]}
          </p>

          <div className="mt-7">
            <CardLinks project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const { t } = useApp();

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[0.95] tracking-[-0.03em]">
            {t.projects.heading}
          </h2>
        </div>
        <p className="max-w-sm text-base text-muted lg:col-span-5 lg:justify-self-end">
          {t.projects.intro}
        </p>
      </div>

      <div className="mt-14 flex flex-col gap-20 md:mt-20 md:gap-28">
        {projects.map((project, i) => (
          <ProjectRecord key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
