"use client";

import { useLanguage, type Lang } from "@/lib/language-context";

export function Nav() {
  const { lang, t, setLang } = useLanguage();

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#work", label: t.nav.work },
    { href: "#background", label: t.nav.background },
    { href: "#contact", label: t.nav.contact },
  ];

  const langButton = (code: Lang) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      className={`rounded-full px-2.5 py-1 font-mono text-xs uppercase transition-colors ${
        lang === code
          ? "bg-aqua/20 text-aqua"
          : "text-muted hover:text-text"
      }`}
    >
      {code}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="glass flex w-full max-w-3xl items-center justify-between gap-4 rounded-full py-2 pl-5 pr-2">
        <a
          href="#top"
          className="font-display text-sm font-bold tracking-tight text-text"
        >
          Alejandro Patrón
        </a>
        <div className="hidden items-center gap-5 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-0.5 rounded-full border border-white/10 p-0.5">
          {langButton("en")}
          {langButton("es")}
        </div>
      </nav>
    </header>
  );
}
