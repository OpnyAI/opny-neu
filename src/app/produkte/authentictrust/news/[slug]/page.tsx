import Link from "next/link";
import { notFound } from "next/navigation";
import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import JsonLd from "@/components/marketing/JsonLd";
import ClosingCta from "@/components/marketing/ClosingCta";
import { companyCtas } from "@/config/site";
import { articles, displayDate, newsPath, trail } from "@/content/news";
import { createMetadata, siteUrl } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

async function getArticle({ params }: Props) {
  const { slug } = await params;
  return articles.find(a => a.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const a = await getArticle(props);
  const meta = createMetadata({ title: a.title, description: a.summary, path: newsPath + "/" + a.slug });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" as const, publishedTime: a.published, modifiedTime: a.updated ?? a.published } };
}

export default async function ArticlePage(props: Props) {
  const a = await getArticle(props);
  const path = newsPath + "/" + a.slug;
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        headline: a.title, description: a.summary, mainEntityOfPage: siteUrl + path,
        datePublished: a.published, dateModified: a.updated ?? a.published, inLanguage: "de-DE",
        author: { "@type": "Organization", name: "Opny", url: siteUrl },
        publisher: { "@id": siteUrl + "/#organization" }, citation: a.sources.map(([, url]) => url),
      }} />
      <article>
        <Region as="header" spacing="hero">
          <Breadcrumbs items={[...trail, { label: a.topic, href: path }]} />
          <div className="mt-8 max-w-4xl [overflow-wrap:anywhere]">
            <p className="mb-4 text-sm font-semibold text-accent">Opny · <time dateTime={a.published}>{displayDate(a.published)}</time>
              {a.updated && <> · Aktualisiert am <time dateTime={a.updated}>{displayDate(a.updated)}</time></>}
            </p>
            <h1 className="marketing-hero-title">{a.title}</h1>
            <p className="lead-copy mt-5 max-w-[64ch]">{a.summary}</p>
          </div>
        </Region>
        <Region tone="surface" containerClassName="grid items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
          <div className="max-w-3xl space-y-10">
            {a.sections.map(([question, answer]) => (
              <section key={question}>
                <h2 className="text-2xl font-semibold">{question}</h2>
                <p className="mt-4 text-lg leading-relaxed text-text-muted-light">{answer}</p>
              </section>
            ))}
            <section>
              <h2 className="text-2xl font-semibold">Nächste Schritte</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6 text-lg leading-relaxed marker:font-semibold marker:text-accent">
                {a.steps.map(step => <li key={step}>{step}</li>)}
              </ol>
            </section>
            <Link href={newsPath} className="at-text-link inline-block">← Alle AuthenticTrust News</Link>
          </div>
          <aside className="rounded-card border border-border-subtle-light bg-bg-light p-6 [overflow-wrap:anywhere]">
            <h2 className="text-xl font-semibold">Originalquellen</h2>
            <ul className="mt-4 space-y-4">{a.sources.map(([label, url]) => <li key={url}><a className="at-text-link" href={url}>{label}</a></li>)}</ul>
            <h2 className="mb-4 mt-8 text-xl font-semibold">Aus der Praxis</h2>
            <Link className="at-text-link" href={a.related[1]}>{a.related[0]}</Link>
          </aside>
        </Region>
      </article>
      <Region spacing="compact">
        <ClosingCta eyebrow="AuthenticTrust von Opny" title="Wie behalten Sie Ihre Nachweise im Blick?"
          text="In einer persönlichen Demo zeigen wir, wie Sie Dokumente und Maßnahmen den passenden Anforderungen zuordnen. Gemeinsam klären wir, welche Kataloge und Versionen für Sie verfügbar sind."
          href={companyCtas.authentictrustDemo} label="AuthenticTrust-Demo anfragen" />
      </Region>
    </main>
  );
}
