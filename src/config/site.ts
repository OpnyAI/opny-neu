import { authenticTrustStandards } from "@/content/authentictrust";

export type ServiceNavigationItem = {
  label: string;
  href: string;
};

export type PrimaryNavigationLink =
  | {
      label: string;
      href: string;
    }
  | {
      label: string;
      href: string;
      items: readonly ServiceNavigationItem[];
    };

export const companyEmail = "info@opny.ai";
export const companyPhone = "+49 1511 1956479";
export const companyPhoneHref = "tel:+4915111956479";

export const companyCtas = {
  generalInquiry: "/kontakt?interesse=Allgemeine%20Anfrage#anfrage",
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

const news = { label: "AuthenticTrust News", href: "/produkte/authentictrust/news" };
const standards = { label: "Normen und Vorgaben", href: "/produkte/authentictrust#standards" };
export const standardLinks = authenticTrustStandards.map(({ name, href }) => ({ label: name, href }));

export function isNavigationSection(path: string, link: ServiceNavigationItem) {
  if (link.href === "/produkte/authentictrust" && path.startsWith(news.href)) return false;
  return path === link.href || path.startsWith(link.href + "/");
}

export const serviceNavigationLinks: readonly ServiceNavigationItem[] = [
  { label: "Beratung und Schulung im Überblick", href: "/loesungen" },
  {
    label: "KI-Beratung für Unternehmen",
    href: "/loesungen#beratung",
  },
  {
    label: "KI-Schulungen für Teams",
    href: "/loesungen#schulungen",
  },
  {
    label: "Regeln für KI-Nutzung",
    href: "/loesungen#governance",
  },
];

export const productNavigationLinks: readonly ServiceNavigationItem[] = [
  {
    label: "AuthenticTrust · Compliance-Software",
    href: "/produkte/authentictrust",
  },
  {
    label: "NodeX · kontrollierte KI-Nutzung",
    href: "/produkte/nodex",
  },
  { label: "Alle Opny-Produkte", href: "/produkte" },
  standards,
];

export const primaryNavigationLinks: readonly PrimaryNavigationLink[] = [
  { label: "AuthenticTrust", href: "/produkte/authentictrust" },
  { label: "NodeX", href: "/produkte/nodex" },
  {
    label: "Normen & Vorgaben",
    href: standards.href,
    items: [{ ...standards, label: "Alle Normen und Vorgaben" }, ...standardLinks],
  },
  {
    label: "Beratung & Schulung",
    href: "/loesungen",
    items: serviceNavigationLinks,
  },
  { ...news, label: "News" },
  { ...faqOverview, label: "FAQ" },
  { label: "Über Opny", href: "/ueber-opny" },
];

export const footerLinks = {
  products: productNavigationLinks,
  solutions: [
    ...serviceNavigationLinks,
    { label: "Automotive-Zulieferer", href: "/automotive" },
  ],
  knowledge: [
    news,
    faqOverview,
    documentControlGuide,
    { label: "KI im Unternehmen einführen", href: "/wissen/ki-im-unternehmen-einfuehren" },
  ],
  company: [
    { label: "Startseite", href: "/" },
    { label: "Über Opny", href: "/ueber-opny" },
    { label: "Für wen wir arbeiten", href: "/loesungen#zielgruppen" },
    { label: "Kontakt", href: "/kontakt" },
  ],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
  ],
} as const;
