export interface Project {
  name: string;
  badge?: string;
  description: string;
  href: string;
  linkLabel: string;
  tags: string[];
}

export interface TimelineEntry {
  period: string;
  org: string;
  role: string;
  points: string[];
}

export interface Content {
  nav: {
    about: string;
    work: string;
    background: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    headlinePre: string;
    headlineEm: string;
    headlinePost: string;
    sub: string;
    bequoNote: string;
    ctaWork: string;
    ctaContact: string;
  };
  whatIDo: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  work: {
    eyebrow: string;
    title: string;
    projects: Project[];
  };
  background: {
    eyebrow: string;
    title: string;
    entries: TimelineEntry[];
  };
  stack: {
    eyebrow: string;
    title: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    emailCta: string;
    footer: string;
  };
}
