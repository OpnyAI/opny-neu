import Link from "next/link";
import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import JsonLd from "@/components/marketing/JsonLd";
import { articles, displayDate, newsPath, readingMinutes, trail } from "@/content/news";
import { createMetadata, siteUrl } from "@/lib/metadata";

const title = "AuthenticTrust News zu TISAX, ISO und NIS2";
const description = "Was sich bei Prüfungen, Normen und Meldepflichten ändert. Opny erklärt die Folgen für Geschäftsführung, IT und Qualitätsmanagement mit Beispielen und Originalquellen.";
export const metadata = createMetadata({ title, description, path: newsPath });

export default function NewsPage() {
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage",
        name: title, description, url: siteUrl + newsPath, inLanguage: "de-DE",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: articles.map((a, i) => ({
            "@type": "ListItem", position: i + 1, name: a.title, url: siteUrl + newsPath + "/" + a.slug,
          })),
        },
      }} />
      <Region as="header" spacing="hero">
        <Breadcrumbs items={trail} />
        <h1 className="marketing-hero-title mt-8">AuthenticTrust <span className="text-accent">News</span></h1>
        <p className="lead-copy mt-5 max-w-[64ch]">{description}</p>
      </Region>
      <Region tone="surface" spacing="compact">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((a, i) => (
            <article key={a.slug} className={`min-w-0 flex flex-col [overflow-wrap:anywhere] rounded-card border border-border-subtle-light p-6 sm:p-9 ${i === 0 ? "bg-[rgb(var(--opny-bg-alt))]" : "bg-bg-light"}`}>
              <p className="text-sm font-semibold text-accent">{a.topic} · <time dateTime={a.updated ?? a.published}>{displayDate(a.updated ?? a.published)}</time> · {readingMinutes(a)} Min.</p>
              <h2 className="mt-4 text-2xl font-semibold leading-tight"><Link className="hover:underline" href={newsPath + "/" + a.slug}>{a.title}</Link></h2>
              <p className="mb-6 mt-4 leading-relaxed text-text-muted-light">{a.summary}</p>
              <Link className="at-text-link mt-auto self-start" href={newsPath + "/" + a.slug} aria-label={"Beitrag lesen – " + a.title}>Beitrag lesen →</Link>
            </article>
          ))}
        </div>
      </Region>
    </main>
  );
}
