"use client";

import { useLanguage } from "@/lib/language-context";
import { Section } from "./Section";

export function Background() {
  const { t } = useLanguage();

  return (
    <Section
      id="background"
      eyebrow={t.background.eyebrow}
      title={t.background.title}
    >
      <ol className="relative space-y-10 border-l border-white/10 pl-8">
        {t.background.entries.map((entry) => (
          <li key={entry.org} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[2.35rem] top-1.5 h-2.5 w-2.5 rounded-full bg-aqua shadow-[0_0_12px_rgba(61,224,196,0.7)]"
            />
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              {entry.period}
            </p>
            <h3 className="mt-1.5 font-display text-lg font-bold text-text">
              {entry.org}
              <span className="ml-2 font-sans text-sm font-normal text-aqua">
                {entry.role}
              </span>
            </h3>
            <ul className="mt-3 space-y-2">
              {entry.points.map((point) => (
                <li
                  key={point}
                  className="text-sm leading-relaxed text-muted"
                >
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
