import tisax from "./news/tisax-isa-2027";
import quality from "./news/iso-9001-2026";
import registration from "./news/nis2-registrierung";
import incident from "./news/nis2-meldepflicht";
import resilience from "./news/cyber-resilience-act-meldepflicht";
import isms from "./news/iso-27000-2026-iso-27001";

export const newsPath = "/produkte/authentictrust/news";
export const trail = [
  { label: "Startseite", href: "/" },
  { label: "AuthenticTrust", href: "/produkte/authentictrust" },
  { label: "News", href: newsPath },
];

export type Article = {
  slug: string;
  published: string;
  updated?: string;
  topic: string;
  category: string;
  format: "News" | "Fachartikel" | "Leitfaden";
  title: string;
  summary: string;
  bullets: string[];
  headers: [string, string, string];
  rows: [string, string, string][];
  faq: [string, string][];
  product: string;
  readNext: string;
  sections: [string, string][];
  steps: string[];
  sources: [string, string][];
  related: [string, string];
};

export const articles: Article[] = [
  tisax,
  quality,
  registration,
  incident,
  resilience,
  isms,
];

export function readingMinutes(a: Article) {
  const text = [a.summary, ...a.bullets, ...a.rows.flat(), ...a.sections.flat(), ...a.steps, a.product, ...a.faq.flat()];
  return Math.ceil(text.join(" ").trim().split(/\s+/).length / 220);
}

export const newsModified = articles.map(a => a.updated ?? a.published).sort().at(-1)!;
export function displayDate(date: string) {
  return new Date(date).toLocaleDateString("de-DE", { dateStyle: "long", timeZone: "UTC" });
}
