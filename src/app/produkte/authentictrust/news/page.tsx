import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import JsonLd from "@/components/marketing/JsonLd";
import { documentControlGuide } from "@/config/site";
import { articles, displayDate, newsPath, readingMinutes, trail } from "@/content/news";
import { createMetadata, siteUrl } from "@/lib/metadata";
import NewsExplorer, { type Teaser } from "./NewsExplorer";

const title = "AuthenticTrust News zu TISAX, ISO und NIS2";
const description = "Was sich bei Prüfungen, Normen und Meldepflichten ändert. Opny erklärt die Folgen für Geschäftsführung, IT und Qualitätsmanagement mit Beispielen und Originalquellen.";
export const metadata = createMetadata({ title, description, path: newsPath });

export default function NewsPage() {
  const entries: Teaser[] = [...articles]
    .sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published))
    .map(a => ({
      href: newsPath + "/" + a.slug,
      title: a.title,
      summary: a.summary,
      category: a.category,
      format: a.format,
      topic: a.topic,
      keywords: [...a.sections, ...a.faq].map(([heading]) => heading).join(" "),
      date: a.updated ?? a.published,
      dateLabel: displayDate(a.updated ?? a.published),
      minutes: readingMinutes(a),
    }));

  entries.push({
    title: documentControlGuide.label,
    href: documentControlGuide.href,
    category: "Audit",
    format: "Leitfaden",
    topic: "Qualitätsmanagement",
    summary: "Wie belegen Sie eine Dokumentenprüfung? Zehn Fragen aus der Praxis und ein Beispiel für einen Prüfvermerk zeigen, wie Sie Freigaben nachvollziehbar machen.",
  });

  entries.push({
    title: "KI im Unternehmen einführen",
    href: "/wissen/ki-im-unternehmen-einfuehren",
    category: "KI",
    format: "Leitfaden",
    topic: "KI-Governance",
    summary: "Sieben Schritte von der Auswahl einer geeigneten Aufgabe bis zum Einsatz im Team. Mit Fragen zu Daten, Freigaben und Schulung.",
  });

  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage",
        name: title, description, url: siteUrl + newsPath, inLanguage: "de-DE",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: entries.map((entry, i) => ({
            "@type": "ListItem", position: i + 1, name: entry.title, url: siteUrl + entry.href,
          })),
        },
      }} />
      <Region as="header" spacing="compact">
        <Breadcrumbs items={trail} />
        <h1 className="marketing-hero-title mt-6">AuthenticTrust <span className="text-accent">News</span></h1>
        <p className="lead-copy mt-4 max-w-[64ch]">Fachartikel und Leitfäden zu Prüfungen, Normen und Meldepflichten. Mit Beispielen, Checklisten und Originalquellen.</p>
      </Region>
      <Region tone="surface" spacing="compact">
        <NewsExplorer entries={entries} />
      </Region>
    </main>
  );
}
