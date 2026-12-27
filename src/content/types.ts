export type Lang = "es" | "en";

export const HARNESS_PARTS = ["rules", "skills", "memory", "agents", "guard"] as const;
export type HarnessPart = (typeof HARNESS_PARTS)[number];

export const DESTINATIONS = ["ar", "br", "pe"] as const;
export type Destination = (typeof DESTINATIONS)[number];

export const STACK_LAYERS = ["code", "app", "cloud", "data", "trust"] as const;
export type StackLayer = (typeof STACK_LAYERS)[number];

export interface CareerEntry {
  title: string;
  when: string;
  text: string;
  /** Shown in development only, until the real data is filled in. */
  pending?: true;
}

export interface Project {
  name: string;
  language: string;
  text: string;
}

export interface NamedText {
  name: string;
  text: string;
}

export interface Content {
  meta: { title: string; description: string; jobTitle: string };
  nav: { career: string; ai: string; projects: string; contact: string; label: string };
  otherLang: { label: string; href: string };
  hero: { title: string; intro: string; write: string };
  career: { title: string; about: string; entries: CareerEntry[] };
  crossborder: {
    title: string;
    text: string;
    choose: string;
    countries: Record<Destination, string>;
    pays: string;
    settles: string;
    receives: string;
  };
  payments: { title: string; items: NamedText[] };
  stack: { title: string; text: string; layers: Record<StackLayer, string> };
  ai: { title: string; text: string; choose: string; proof: string; parts: Record<HarnessPart, NamedText> };
  projects: { title: string; all: string; items: Project[] };
  contact: { title: string; text: string };
  notFound: { title: string; text: string; back: string };
}
