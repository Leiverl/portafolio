"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useApp } from "@/components/app-provider";
import { projects } from "@/lib/site-config";

export function ManifestPlate() {
  const { t, lang } = useApp();
  const [active, setActive] = useState(0);

  return (
    <div className="rounded-2xl border border-field-line bg-black/20 p-3 sm:p-4">
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-field-line bg-[#091a16]">
        {projects.map((project, i) => (
          <Image
            key={project.id}
            src={project.img}
            alt={i === active ? `${project.name}: ${project.tagline[lang]}` : ""}
            aria-hidden={i !== active}
            fill
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            sizes="(max-width: 1024px) 100vw, 440px"
            className={`object-cover object-top transition-opacity duration-300 ease-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-field-muted">
        <span>{t.manifest.heading}</span>
        <span>
          {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="mt-2 divide-y divide-field-line border-y border-field-line">
        {projects.map((project, i) => {
          const isActive = i === active;
          return (
            <li key={project.id}>
              <a
                href={`#${project.id}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-current={isActive ? "true" : undefined}
                className="focus-ring-field group flex items-center gap-3 py-3"
              >
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full border transition-colors duration-150"
                  style={{
                    borderColor: project.accent,
                    backgroundColor: isActive ? project.accent : "transparent",
                  }}
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={`block font-display text-lg font-semibold leading-tight tracking-[-0.01em] transition-colors duration-150 ${
                      isActive ? "text-field-fg" : "text-field-muted group-hover:text-field-fg"
                    }`}
                  >
                    {project.name}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-field-muted">
                    {project.sector[lang]}
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  weight="bold"
                  aria-hidden
                  className={`shrink-0 transition duration-200 ease-out ${
                    isActive
                      ? "translate-x-0.5 -translate-y-0.5 text-field-accent opacity-100"
                      : "text-field-muted opacity-40"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-3 px-1 font-mono text-[10px] text-field-muted">
        <span>{t.manifest.provenance}</span>
        <span>{t.manifest.coord}</span>
      </div>
    </div>
  );
}
