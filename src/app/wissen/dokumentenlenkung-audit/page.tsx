import Link from "next/link";
import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import ClosingCta from "@/components/marketing/ClosingCta";
import JsonLd from "@/components/marketing/JsonLd";
import MediaStage from "@/components/marketing/MediaStage";
import { companyCtas, documentControlGuide } from "@/config/site";
import { createMetadata, siteUrl } from "@/lib/metadata";

const title = "Dokumentenlenkung im Audit: Prüfungen und Freigaben belegen";
const description =
  "Wie weisen Sie nach, dass ein Dokument geprüft und freigegeben wurde? Mit einem Beispiel für den Prüfvermerk und Tipps zu Fristen und Vorlagen.";
const url = `${siteUrl}${documentControlGuide.href}`;
const productImage = {
  url: "/media/authentictrust/authentictrust-documents-evidence-1600x1000.jpg",
  width: 1600,
  height: 1000,
  alt: "Dokumenten- und Nachweisübersicht in AuthenticTrust mit fiktiven Beispieldaten",
};

export const metadata = createMetadata({
  title,
  description,
  path: documentControlGuide.href,
  image: productImage,
});

const contents = [
  { id: "dokumentenlenkung", label: "Was gehört zur Dokumentenlenkung?" },
  { id: "pruefnachweis", label: "Wie belege ich eine Dokumentenprüfung?" },
  { id: "prueffristen", label: "Wie behalte ich Prüffristen und Lücken im Blick?" },
  { id: "vorlagen", label: "Was gehört in eine Dokumentvorlage?" },
  { id: "authentictrust", label: "Wie unterstützt AuthenticTrust dabei?" },
] as const;

const example = [
  ["Dokument", "Arbeitsanweisung Wareneingangsprüfung"],
  ["Geprüfter Stand", "Version 3.2"],
  ["Prüfung", "19. November 2026 · zuständige Person im Qualitätsmanagement"],
  ["Ergebnis", "Stichprobenumfang und Zuständigkeiten geprüft. Version 3.2 bleibt gültig."],
  ["Nächste Prüfung", "19. Mai 2027 · früher, wenn sich Prüfvorgaben ändern"],
] as const;

export default function DocumentControlGuidePage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${url}#article`,
          mainEntityOfPage: url,
          headline: title,
          description,
          url,
          inLanguage: "de-DE",
          image: `${siteUrl}${productImage.url}`,
          publisher: { "@id": `${siteUrl}/#organization` },
        }}
      />
      <article>
        <Region as="header" spacing="hero">
          <Breadcrumbs items={[
            { label: "Startseite", href: "/" },
            { label: documentControlGuide.label, href: documentControlGuide.href },
          ]} />
          <div className="mt-8 max-w-4xl">
            <h1 className="marketing-hero-title">
              Dokumentenlenkung im Audit
              <span className="mt-2 block text-accent">So weisen Sie Prüfungen und Freigaben nach.</span>
            </h1>
            <p className="lead-copy mt-5 max-w-[65ch]">
              Die Arbeitsanweisung liegt im Ordner. Im Audit wird gefragt, wer
              sie zuletzt geprüft hat, um welche Fassung es ging und was dabei
              herauskam. Ein kurzer Prüfvermerk hält das fest.
            </p>
          </div>
        </Region>

        <Region tone="surface">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="Inhaltsverzeichnis" className="rounded-card border border-border-subtle-light bg-bg-light p-5 sm:p-6">
              <p className="font-semibold">Auf dieser Seite</p>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed">
                {contents.map(({ id, label }) => (
                  <li key={id}><a href={`#${id}`} className="at-text-link">{label}</a></li>
                ))}
              </ul>
            </nav>

            <div className="min-w-0 max-w-3xl space-y-12 text-text-muted-light">
              <section id="dokumentenlenkung" className="scroll-mt-32">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{contents[0].label}</h2>
                <p className="mt-4 leading-relaxed">
                  Dokumentenlenkung regelt, wie Ihr Team Dokumente erstellt,
                  prüft, freigibt, bereitstellt und bei Bedarf ändert. Eine
                  Mitarbeiterin am Wareneingang muss erkennen können, welche
                  Arbeitsanweisung heute gilt. Im Audit sollte sich auch eine
                  frühere Fassung zur damaligen Prüfung zuordnen lassen.
                </p>
                <p className="mt-4 leading-relaxed">
                  ISO 9001 und ISO/IEC 27001 verwenden dafür den Begriff
                  „dokumentierte Information“. Er umfasst auch Aufzeichnungen,
                  mit denen Sie Ergebnisse belegen, etwa ein ausgefülltes
                  Prüfprotokoll. Die Arbeitsanweisung beschreibt, wie geprüft
                  wird. Das Protokoll hält fest, was bei der Prüfung herauskam.
                </p>
                <a className="at-text-link mt-3" href="https://www.dqsglobal.com/de/entdecken/wiki/was-ist-dokumentierte-information">
                  DQS erklärt dokumentierte Information
                </a>
              </section>

              <section id="pruefnachweis" className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{contents[1].label}</h2>
                <p className="mt-4 leading-relaxed">
                  Halten Sie fest, welche Fassung wer wann geprüft hat und wie
                  die Prüfung ausgegangen ist. Bleibt alles gültig, halten Sie
                  auch das im Ergebnis fest. Ergibt sich eine Änderung,
                  halten Sie fest, welche neue Fassung anschließend freigegeben wurde.
                </p>
                <div className="mt-6 rounded-card border border-border-subtle-light bg-bg-light p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-text-primary-light">Beispiel für einen Prüfvermerk</h3>
                  <dl className="mt-4 divide-y divide-border-subtle-light">
                    {example.map(([label, value]) => (
                      <div key={label} className="grid gap-1 py-2.5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
                        <dt className="font-medium text-text-primary-light">{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-4 leading-relaxed">
                  Legen Sie den Vermerk bei der geprüften Version ab oder
                  verknüpfen Sie beides eindeutig. So kann die prüfende Person
                  den Vorgang später nachvollziehen, auch wenn seitdem eine neue
                  Version veröffentlicht wurde.
                </p>
              </section>

              <section id="prueffristen" className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{contents[2].label}</h2>
                <p className="mt-4 leading-relaxed">
                  Führen Sie pro Dokument eine verantwortliche Person, den Stand
                  der letzten Prüfung und den nächsten Termin. Vereinbaren Sie
                  auch, bei welchen Änderungen Ihr Team früher nachsehen muss.
                  Ändert sich etwa die Prüfgrenze für ein Bauteil, sollte die
                  zuständige Person die Arbeitsanweisung vor der nächsten
                  betroffenen Lieferung prüfen.
                </p>
                <p className="mt-4 leading-relaxed">
                  Um fehlende Unterlagen zu finden, gehen Sie die für Ihren
                  Bereich geltenden Vorgaben durch und ordnen
                  Sie jeder relevanten Vorgabe die passende Unterlage oder den
                  passenden Nachweis zu. Fehlt etwas, halten Sie die Aufgabe
                  mit Zuständigkeit und Termin fest.
                </p>
              </section>

              <section id="vorlagen" className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{contents[3].label}</h2>
                <p className="mt-4 leading-relaxed">
                  Für eine Arbeitsanweisung reicht als Ausgangspunkt oft eine
                  Seite. Nennen Sie den Zweck, den betroffenen Bereich und die
                  einzelnen Arbeitsschritte. Fügen Sie im Dokumentkopf Kennung,
                  Version, verantwortliche Person und Freigabestand hinzu.
                </p>
                <p className="mt-4 leading-relaxed">
                  Prüfen Sie die Vorlage mit den Kollegen, die danach arbeiten.
                  Beim Wareneingang müssen sie zum Beispiel wissen, welche
                  Stichprobe sie ziehen, wo sie das Ergebnis festhalten und wen
                  sie bei einer Abweichung informieren.
                </p>
              </section>

              <section id="authentictrust" className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{contents[4].label}</h2>
                <p className="mt-4 leading-relaxed">
                  Eigene Richtlinien und Arbeitsanweisungen lassen sich mit
                  Versionen, zuständigen Personen und Freigaben bearbeiten.
                  Vorhandene PDF-Nachweise ordnet Ihr Team den passenden
                  Anforderungen zu und pflegt ihre Gültigkeit. Offene Punkte
                  werden als Maßnahmen mit Verantwortlichen, Frist und Status
                  festgehalten.
                </p>
                <MediaStage
                  src={productImage.url}
                  alt={productImage.alt}
                  width={productImage.width}
                  height={productImage.height}
                  sizes="(min-width: 1280px) 768px, (min-width: 1024px) 65vw, 100vw"
                  className="mt-6"
                  caption="AuthenticTrust zeigt hier Dokumente und zugeordnete Nachweise mit fiktiven Beispieldaten."
                />
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                  <li><Link className="at-text-link" href="/produkte/authentictrust#fragen">Fragen zu AuthenticTrust</Link></li>
                  <li><Link className="at-text-link" href="/iso-27001-software">ISO 27001 vorbereiten</Link></li>
                  <li><Link className="at-text-link" href="/iso-9001-software">ISO 9001 vorbereiten</Link></li>
                </ul>
              </section>
            </div>
          </div>
        </Region>
      </article>
      <Region spacing="compact">
        <ClosingCta
          eyebrow="AuthenticTrust von Opny"
          title="Wie läuft die Dokumentenprüfung bei Ihnen?"
          text="Bringen Sie ein Beispiel aus Ihrem Team mit. In der Demo zeigen wir, wie Version, Freigabe und Nachweis zusammenhängen."
          href={companyCtas.authentictrustDemo}
          label="AuthenticTrust-Demo anfragen"
        />
      </Region>
    </main>
  );
}
