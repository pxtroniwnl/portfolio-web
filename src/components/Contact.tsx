"use client";

import { useLanguage } from "@/lib/language-context";
import { links } from "@/content/links";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-28 pb-14 pt-16 sm:pt-24">
      <div className="glass rounded-[2.5rem] px-8 py-14 text-center sm:px-14">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-aqua">
          {t.contact.eyebrow}
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
          {t.contact.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
          {t.contact.body}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={links.email}
            className="glass glass-hover flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-text"
          >
            <MailIcon className="h-4.5 w-4.5 text-aqua" />
            {t.contact.emailCta}
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
          >
            <LinkedInIcon className="h-4 w-4" />
            in/pxtron
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
          >
            <GitHubIcon className="h-4 w-4" />
            pxtroniwnl
          </a>
        </div>
      </div>
      <footer className="mt-12 text-center font-mono text-xs text-muted">
        {t.contact.footer}
      </footer>
    </section>
  );
}
