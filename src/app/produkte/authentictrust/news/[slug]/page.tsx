import Link from "next/link";
import { notFound } from "next/navigation";
import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import JsonLd from "@/components/marketing/JsonLd";
import FaqList from "@/components/marketing/FaqList";
import ClosingCta from "@/components/marketing/ClosingCta";
import { companyCtas } from "@/config/site";
import { articles, displayDate, newsPath, readingMinutes, trail } from "@/content/news";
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
  const next = articles.find(item => item.slug === a.readNext);
  const links = [
    ["vergleich", "Vergleich"], ["praxis", "Einordnung & Praxis"], ["checkliste", "Checkliste"],
    ["faq", "Häufige Fragen"], ["quellen", "Originalquellen"],
  ];
  const path = newsPath + "/" + a.slug;
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        articleSection: a.topic, headline: a.title, description: a.summary, mainEntityOfPage: siteUrl + path,
        datePublished: a.published, dateModified: a.updated ?? a.published, inLanguage: "de-DE",
        author: { "@type": "Organization", name: "Opny", url: siteUrl + "/ueber-opny" },
        publisher: { "@id": siteUrl + "/#organization" }, citation: a.sources.map(([, url]) => url),
      }} />
      <article>
        <Region as="header" spacing="hero">
          <Breadcrumbs items={[...trail, { label: a.topic, href: path }]} />
          <div className="mt-8 max-w-4xl [overflow-wrap:anywhere]">
            <p className="mb-4 text-sm font-semibold text-accent">Redaktion <Link className="underline" href="/ueber-opny">Opny</Link> · <time dateTime={a.published}>{displayDate(a.published)}</time>
              {a.updated && <> · Aktualisiert am <time dateTime={a.updated}>{displayDate(a.updated)}</time></>}
            {" · "}{readingMinutes(a)} Min. Lesezeit
            </p>
            <h1 className="marketing-hero-title">{a.title}</h1>
            <p className="lead-copy mt-5 max-w-[64ch]">{a.summary}</p>
          </div>
        </Region>
        <Region tone="surface" spacing="compact" containerClassName="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16 [overflow-wrap:anywhere]">
          <nav aria-label="Im Beitrag" className="min-w-0 rounded-card border border-border-subtle-light bg-bg-light px-5 py-3 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:p-7">
            <p className="font-semibold">Im Beitrag</p>
            <ul className="flex flex-wrap gap-x-5 lg:mt-3 lg:block">
              {links.map(([id, label]) => (
                <li key={id}><a href={"#" + id} className="at-text-link">{label}</a></li>
              ))}
            </ul>
            {next && <div className="mt-4 hidden border-t border-border-subtle-light pt-5 lg:block">
              <p className="mb-2 text-sm font-semibold">Passend zum Thema</p>
              <Link className="at-text-link" href={newsPath + "/" + next.slug}>{next.title}</Link>
            </div>}
          </nav>
          <div className="min-w-0 max-w-3xl space-y-12 lg:col-start-1 lg:row-start-1">
            <section>
              <h2 className="text-2xl font-semibold">Das Wichtigste in Kürze</h2>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-accent">
                {a.bullets.map(point => <li key={point} className="pl-1">{point}</li>)}
              </ul>
            </section>
            <section id="vergleich" className="scroll-mt-28">
              <h2 className="text-2xl font-semibold">Im Vergleich</h2>
              <table className="mt-5 hidden w-full table-fixed text-left leading-relaxed md:table">
                <caption className="sr-only">{a.title}</caption>
                <thead className="bg-accent text-white">
                  <tr>{a.headers.map((label, i) => <th scope="col" key={label} className={i ? "p-4" : "w-1/4 p-4"}>{label}</th>)}</tr>
                </thead>
                <tbody>
                  {a.rows.map(([heading, left, right]) => (
                    <tr className="border-b border-border-subtle-light align-top odd:bg-bg-light" key={heading}>
                      <th scope="row" className="p-4">{heading}</th>
                      <td className="p-4">{left}</td><td className="p-4">{right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-5 space-y-4 md:hidden">
                {a.rows.map(([heading, ...values]) => (
                  <div key={heading} className="rounded-card border border-border-subtle-light bg-bg-light p-5">
                    <h3 className="text-lg font-semibold">{heading}</h3>
                    <dl>{values.map((value, i) => (
                      <div key={a.headers[i + 1]} className="mt-3">
                        <dt className="font-semibold text-accent">{a.headers[i + 1]}</dt>
                        <dd className="mt-1 leading-relaxed">{value}</dd>
                      </div>
                    ))}</dl>
                  </div>
                ))}
              </div>
            </section>
            {a.sections.map(([question, answer], i) => (
              <section key={question} id={i === 0 ? "praxis" : undefined} className="scroll-mt-28">
                <h2 className="text-2xl font-semibold">{question}</h2>
                {answer.split("\n\n").map((paragraph, j) => (
                  <p key={j} className="mt-4 text-lg leading-relaxed text-text-muted-light">{paragraph}</p>
                ))}
              </section>
            ))}
            <section id="checkliste" className="scroll-mt-28 rounded-card bg-[rgb(var(--opny-bg-alt))] p-5 sm:p-8">
              <h2 className="text-2xl font-semibold">Checkliste für Ihr Team</h2>
              <ol className="mt-5 list-decimal space-y-4 pl-6 text-lg leading-relaxed marker:font-semibold marker:text-accent">
                {a.steps.map(step => <li key={step} className="pl-1">{step}</li>)}
              </ol>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Wie unterstützt AuthenticTrust?</h2>
              <p className="my-4 text-lg leading-relaxed text-text-muted-light">{a.product}</p>
              <Link className="at-text-link" href={a.related[1]}>{a.related[0]} →</Link>
            </section>
            <section id="faq" className="scroll-mt-28">
              <h2 className="text-2xl font-semibold">Häufige Fragen</h2>
              <FaqList items={a.faq.map(([question, answer]) => ({ question, answer }))} />
            </section>
            <section id="quellen" className="scroll-mt-28">
              <h2 className="text-2xl font-semibold">Originalquellen</h2>
              <ul className="mt-3">{a.sources.map(([label, url]) => (
                <li key={url}><a className="at-text-link py-2" href={url}>{label} ↗</a></li>
              ))}</ul>
            </section>
            <div className="grid gap-3 border-t border-border-subtle-light pt-5">
              {next && <Link className="at-text-link lg:!hidden" href={newsPath + "/" + next.slug}>{next.title} →</Link>}
              <Link href={newsPath} className="at-text-link">← Alle AuthenticTrust News</Link>
            </div>
          </div>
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
