import { authenticTrustStandards } from "@/content/authentictrust";

export type ServiceNavigationItem = {
  label: string;
  href: string;
  icon: "shield" | "nodes" | "person" | "check" | "grid" | "book" | "dialog" | "factory" | "paper";
  detail?: string;
};

export type PrimaryNavigationLink = {
  label: string;
  href: string;
  items: readonly ServiceNavigationItem[];
};

export const companyEmail = "info@opny.ai";
export const companyPhone = "+49 1511 1956479";
export const companyPhoneHref = "tel:+4915111956479";

export const companyCtas = {
  generalInquiry: "/kontakt?interesse=Allgemeine%20Anfrage#anfrage",
  authentictrustOffer: "/kontakt?interesse=AuthenticTrust%20Angebot#anfrage",
  authentictrustDemo: "/kontakt?interesse=AuthenticTrust%20Demo#anfrage",
  nodexInquiry: "/kontakt?interesse=NodeX%20Einsatz#anfrage",
  consultingInquiry: "/kontakt?interesse=KI-Beratung#anfrage",
  trainingInquiry: "/kontakt?interesse=KI-Schulung#anfrage",
  contact: `mailto:${companyEmail}`,
} as const;

export const documentControlGuide = {
  label: "Dokumentenlenkung im Audit",
  href: "/wissen/dokumentenlenkung-audit",
} as const;

export const faqOverview = { label: "Fragen und Antworten", href: "/faq" } as const;

const news = { label: "News & Fachartikel", href: "/produkte/authentictrust/news" };
const standards = { label: "Normen und Vorgaben", href: "/produkte/authentictrust#standards" };
const automotive = { label: "Automotive", href: "/automotive" };
export const kiGuide = { label: "KI im Unternehmen einführen", href: "/wissen/ki-im-unternehmen-einfuehren" };
const company = { label: "Über Opny", href: "/ueber-opny" };
const contact = { label: "Kontakt", href: "/kontakt" };
const comparison = { label: "Produkte vergleichen", href: "/produkte" };
const trust = "/produkte/authentictrust";
const node = "/produkte/nodex";

export const standardLinks = authenticTrustStandards.map(({ name, href, topic }) => ({
  label: name, href, detail: topic, icon: "check" as const,
}));

const consulting = [
  { label: "KI-Beratung", href: "/loesungen#beratung", icon: "dialog", detail: "Passende Anwendungen auswählen" },
  { label: "KI-Schulungen", href: "/loesungen#schulungen", icon: "book", detail: "Teams für den Alltag schulen" },
  { label: "KI-Governance", href: "/loesungen#governance", icon: "shield", detail: "Regeln für den KI-Einsatz festlegen" },
  { label: "Alle Leistungen", href: "/loesungen", icon: "grid" },
] as const;

export const primaryNavigationLinks: readonly PrimaryNavigationLink[] = [
  {
    label: "Produkte", href: "/produkte",
    items: [
      { label: "AuthenticTrust", href: trust, icon: "shield", detail: "Compliance organisieren und Audits vorbereiten" },
      { label: "NodeX", href: node, icon: "nodes", detail: "KI-Zugänge, Daten und Nutzung steuern" },
      { ...comparison, icon: "grid" },
    ],
  },
  {
    label: "Lösungen", href: standards.href,
    items: [
      ...standardLinks,
      { ...automotive, icon: "factory", detail: "KI für Automobilzulieferer" },
      { ...standards, label: "Alle Normen im Überblick", icon: "grid" },
    ],
  },
  { label: "Beratung & Schulung", href: "/loesungen", items: consulting },
  {
    label: "Wissen", href: "/wissen",
    items: [
      { ...news, icon: "paper", detail: "Aktuelles zu Normen und Prüfungen" },
      { label: "Compliance-Leitfäden", href: news.href + "?format=Leitfaden", icon: "book", detail: "Prüfungen und Nachweise vorbereiten" },
      { ...kiGuide, icon: "book", detail: "NodeX-Leitfaden für die KI-Einführung" },
      { ...faqOverview, label: "Häufige Fragen (FAQ)", icon: "dialog", detail: "Produkte, Normen und KI-Einsatz" },
      { ...documentControlGuide, icon: "check", detail: "Prüfungen und Freigaben belegen" },
    ],
  },
  {
    label: "Über Opny", href: company.href,
    items: [
      { ...company, label: "Das Unternehmen", icon: "factory", detail: "Was Opny entwickelt" },
      { label: "Ihr Ansprechpartner", href: company.href + "#mehmet-catalsakal", icon: "person", detail: "Mehmet Catalsakal, Gründer von Opny" },
      { ...contact, icon: "dialog", detail: "E-Mail, Telefon und Anfrageformular" },
    ],
  },
];

export function isNavigationSection(path: string, group: PrimaryNavigationLink) {
  if (path === news.href || path.startsWith(news.href + "/")) return group.href === "/wissen";
  if (path.startsWith("/ki-governance")) return group.href === "/loesungen";
  return path === group.href || path.startsWith(group.href + "/") ||
    group.items.some(item => item.href === path);
}

export const trustBar = {
  name: "AuthenticTrust", href: trust,
  items: [
    { label: "Überblick", href: trust },
    { label: "Funktionen", href: trust + "#arbeitsweise" },
    { label: "Normen", href: standards.href },
    { label: "Sicherheit", href: trust + "#sicherheit" },
    { label: "Preise", href: trust + "#preise" },
    { label: "FAQ", href: trust + "#fragen" },
    { label: "News", href: news.href },
  ],
};

export const nodeBar = {
  name: "NodeX", href: node,
  items: [
    { label: "Überblick", href: node },
    { label: "Produktvideo", href: node + "#produktvideo" },
    { label: "Funktionen", href: node + "#kontrollmodell" },
    { label: "Datenschutz", href: node + "#datenschutz" },
    { label: "Kundenstimmen", href: node + "#customer-voice-title" },
    { label: "Preise", href: node + "#preise" },
    { label: "FAQ", href: node + "#fragen" },
    { label: "Leitfaden", href: kiGuide.href },
  ],
};

export const footerLinks = {
  products: [
    { label: "AuthenticTrust · Compliance-Software", href: trust },
    { label: "NodeX · kontrollierte KI-Nutzung", href: node },
    comparison, standards,
  ],
  solutions: [...consulting, automotive],
  knowledge: [news, faqOverview, documentControlGuide, kiGuide],
  company: [
    { label: "Startseite", href: "/" }, company,
    { label: "Für wen wir arbeiten", href: "/loesungen#zielgruppen" }, contact,
  ],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ],
} as const;
