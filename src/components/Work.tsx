"use client";

import { useLanguage } from "@/lib/language-context";
import type { Project } from "@/content/types";
import { Section } from "./Section";
import { ArrowUpRightIcon } from "./icons";

export function Work() {
  const { t } = useLanguage();
  const [featured, ...rest] = t.work.projects;

  return (
    <Section id="work" eyebrow={t.work.eyebrow} title={t.work.title}>
      <div className="grid gap-5">
        <ProjectCard project={featured} featured />
        <div className="grid gap-5 sm:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`glass glass-hover group flex flex-col rounded-3xl ${
        featured ? "p-8 sm:p-10" : "p-7"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h3
            className={`font-display font-bold text-text ${
              featured ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            {project.name}
          </h3>
          {project.badge && (
            <span className="rounded-full border border-coral/40 bg-coral/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-coral">
              {project.badge}
            </span>
          )}
        </div>
        <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aqua" />
      </div>
      <p
        className={`mt-4 leading-relaxed text-muted ${
          featured ? "max-w-2xl text-base" : "text-sm"
        }`}
      >
        {project.description}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
      <span className="mt-5 font-mono text-xs text-aqua/80">
        {project.linkLabel}
      </span>
    </a>
  );
}
