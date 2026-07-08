"use client";

import { useLanguage } from "@/lib/language-context";
import { stackItems } from "@/content/links";
import { Section } from "./Section";

export function Stack() {
  const { t } = useLanguage();

  return (
    <Section id="stack" eyebrow={t.stack.eyebrow} title={t.stack.title}>
      <ul className="flex flex-wrap gap-3">
        {stackItems.map((item) => (
          <li
            key={item}
            className="glass rounded-full px-4 py-2 font-mono text-sm text-text/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
