"use client";

import { useLanguage } from "@/lib/language-context";
import { Section } from "./Section";

export function WhatIDo() {
  const { t } = useLanguage();

  return (
    <Section id="about" eyebrow={t.whatIDo.eyebrow} title={t.whatIDo.title}>
      <div className="grid gap-5 sm:grid-cols-3">
        {t.whatIDo.items.map((item) => (
          <article
            key={item.title}
            className="glass glass-hover rounded-3xl p-7"
          >
            <h3 className="font-display text-xl font-bold text-text">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
