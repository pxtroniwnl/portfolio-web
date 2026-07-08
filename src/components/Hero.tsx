"use client";

import { useLanguage } from "@/lib/language-context";
import { links } from "@/content/links";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Hero() {
  const { t } = useLanguage();

  const socials = [
    { href: links.github, label: "GitHub", Icon: GitHubIcon },
    { href: links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: links.email, label: "Email", Icon: MailIcon },
  ];

  return (
    <section className="flex min-h-svh flex-col justify-center pb-16 pt-32">
      <p className="rise font-mono text-sm tracking-[0.2em] text-muted">
        {t.hero.eyebrow}
      </p>
      <h1
        className="rise mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-text sm:text-6xl lg:text-7xl"
        style={{ animationDelay: "0.1s" }}
      >
        {t.hero.headlinePre}
        <span className="bg-gradient-to-r from-aqua to-coral bg-clip-text text-transparent">
          {t.hero.headlineEm}
        </span>
        {t.hero.headlinePost}
      </h1>
      <p
        className="rise mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        style={{ animationDelay: "0.2s" }}
      >
        {t.hero.sub}{" "}
        <a
          href={links.bequo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-aqua underline decoration-aqua/40 underline-offset-4 transition-colors hover:decoration-aqua"
        >
          {t.hero.bequoNote}
        </a>
      </p>
      <div
        className="rise mt-10 flex flex-wrap items-center gap-4"
        style={{ animationDelay: "0.3s" }}
      >
        <a
          href="#work"
          className="glass glass-hover rounded-full px-6 py-3 text-sm font-semibold text-text"
        >
          {t.hero.ctaWork}
        </a>
        <a
          href="#contact"
          className="rounded-full px-6 py-3 text-sm font-semibold text-muted transition-colors hover:text-text"
        >
          {t.hero.ctaContact}
        </a>
        <div className="ml-1 flex items-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full text-muted hover:text-text"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
