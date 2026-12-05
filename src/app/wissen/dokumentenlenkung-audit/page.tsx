import Link from "next/link";
import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import ClosingCta from "@/components/marketing/ClosingCta";
import JsonLd from "@/components/marketing/JsonLd";
import MediaStage from "@/components/marketing/MediaStage";
import { companyCtas, documentControlGuide, faqOverview } from "@/config/site";
import { authenticTrustCustomerQuestions } from "@/content/authentictrust";
import { createMetadata, siteUrl } from "@/lib/metadata";

const title = "AuthenticTrust FAQ zu Dokumentenlenkung, Audit und Reporting";
const description =
  "Zehn Kundenfragen zu AuthenticTrust: Dokumentenprüfungen im Audit belegen, Vorlagen nutzen, ein Managementsystem aufbauen und die Geschäftsführung informieren.";
const url = `${siteUrl}${documentControlGuide.href}`;
const mediaPath = "/media/authentictrust";
const productImage = {
  url: `${mediaPath}/authentictrust-documents-evidence-1600x1000.jpg`,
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
  { id: authenticTrustCustomerQuestions.documentReview.id, label: "Dokumentenprüfung im Audit nachweisen" },
  { id: authenticTrustCustomerQuestions.templates.id, label: "Dokumentvorlagen in AuthenticTrust" },
  { id: authenticTrustCustomerQuestions.completeness.id, label: "Aktualität und Vollständigkeit prüfen" },
  { id: authenticTrustCustomerQuestions.setup.id, label: "Ein Managementsystem neu aufbauen" },
  { id: authenticTrustCustomerQuestions.reporting.id, label: "Berichte für das Top-Management" },
  { id: "authentictrust", label: "Weitere Fragen" },
] as const;

const example = [
  ["Dokument", "Arbeitsanweisung Wareneingangsprüfung"],
  ["Geprüfter Stand", "Version 3.2"],
  ["Prüfung", "19. November 2026 · zuständige Person im Qualitätsmanagement"],
  ["Ergebnis", "Stichprobenumfang und Zuständigkeiten geprüft. Version 3.2 bleibt gültig."],
  ["Nächste Prüfung", "19. Mai 2027 · früher, wenn sich Prüfvorgaben ändern"],
] as const;

const furtherQuestions = [
  {
    ...authenticTrustCustomerQuestions.standards,
    answer:
      "AuthenticTrust bildet Anforderungskataloge für ISO/IEC 27001, TISAX und ISO 9001 ab. Für NIS2, SOC 2 und die DSGVO sind ausgewählte ergänzende Anforderungen beschrieben. Welche Katalogversionen und Prüfziele für Ihren Einsatz verfügbar sind, klären wir vorab.",
  },
  {
    ...authenticTrustCustomerQuestions.ai,
    answer:
      "Nein. Das Compliance-Review arbeitet regelbasiert. Die KI kann bei Formulierungen helfen und Vorschläge machen. Fachlich zuständige Personen prüfen die Ergebnisse, begründen die Bewertung und erteilen die Freigabe.",
  },
  {
    ...authenticTrustCustomerQuestions.hosting,
    answer:
      "Das Benutzerhandbuch nennt die EU als Region für den Arbeitsbereich. Auskunft zum konkreten Hosting-Standort, zur Mandantentrennung und zu Anmeldeoptionen erhalten Sie vor dem Einsatz. Fragen zur Verarbeitung und zum Auftragsverarbeitungsvertrag klären wir mit Ihnen bei der technischen Prüfung.",
  },
  {
    ...authenticTrustCustomerQuestions.auditor,
    answer:
      "Für den im Benutzerhandbuch beschriebenen Auditorenzugang genügt eine Einladung an die E-Mail-Adresse des Prüfers. Der Prüfer meldet sich mit einem Einmalcode an und erhält zeitlich begrenzten Lesezugriff auf die freigegebenen Nachweise. Ob dieser Zugang für Ihren Einsatz verfügbar ist, klären wir vor dem Audit.",
  },
  {
    ...authenticTrustCustomerQuestions.languages,
    answer:
      "Die Anwendung hat laut Benutzerhandbuch eine Sprachwahl. Welche Sprachen für Ihren Arbeitsbereich verfügbar sind, zeigen wir Ihnen in der Demo.",
  },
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
        <Region as="header" spacing="hero" id="dokumentenlenkung">
          <Breadcrumbs items={[
            { label: "Startseite", href: "/" },
            faqOverview,
            { label: documentControlGuide.label, href: documentControlGuide.href },
          ]} />
          <div className="mt-8 max-w-4xl">
            <h1 className="marketing-hero-title">
              Häufige Fragen zu AuthenticTrust
              <span className="mt-2 block text-accent">Dokumentenlenkung, Auditnachweis und Management-Reporting</span>
            </h1>
            <p className="lead-copy mt-5 max-w-[65ch]">
              Wer hat ein Dokument freigegeben und wann wurde es zuletzt geprüft?
              Was sieht die Geschäftsführung über offene Maßnahmen? Hier finden
              Sie Antworten auf Fragen aus Gesprächen mit Verantwortlichen für
              Informationssicherheit, Qualitätsmanagement und Compliance.
            </p>
          </div>
        </Region>

        <Region tone="surface">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="Inhaltsverzeichnis" className="rounded-card border border-border-subtle-light bg-bg-light p-5 sm:p-6">
              <p className="font-semibold">Inhalt</p>
              <ul className="mt-3 space-y-3 text-sm leading-relaxed">
                {contents.map(({ id, label }) => (
                  <li key={id}><a href={`#${id}`} className="at-text-link">{label}</a></li>
                ))}
              </ul>
            </nav>

            <div className="min-w-0 max-w-3xl space-y-12 text-text-muted-light">
              <section id={authenticTrustCustomerQuestions.documentReview.id} className="scroll-mt-32">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{authenticTrustCustomerQuestions.documentReview.question}</h2>
                <p className="mt-4 leading-relaxed">
                  Ja. Für intern erstellte Richtlinien, Verfahrensanweisungen und
                  Prozessbeschreibungen können Sie nachvollziehen, welche Version
                  geprüft wurde, wer zuständig war und wie die Freigabe entschieden wurde.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">So entsteht der Auditnachweis</h3>
                <p className="mt-2 leading-relaxed">
                  Für solche Dokumente können Sie eine freigebende Person, die
                  Gültigkeit und einen Prüfzyklus hinterlegen. Der Prüfvermerk
                  hält fest, ob die bisherige Fassung gültig bleibt oder geändert
                  werden muss. So können Sie die Dokumentenlenkung zur
                  dokumentierten Information nach Kapitel 7.5 von ISO 27001 und
                  ISO 9001 nachvollziehbar darstellen.
                </p>
                <p className="mt-3 text-sm">
                  <a className="at-text-link" href="https://www.dqsglobal.com/de/entdecken/wiki/was-ist-dokumentierte-information">
                    DQS erklärt dokumentierte Information
                  </a>
                </p>
                <div className="mt-5 rounded-card border border-border-subtle-light bg-bg-light p-5 sm:p-6">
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
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Dokumenten-Tresor und Auditorenzugang</h3>
                <p className="mt-2 leading-relaxed">
                  Für unterschriebene Protokolle oder Zertifikate beschreibt das
                  Benutzerhandbuch einen separaten Dokumenten-Tresor. Versiegelte
                  Einträge sind schreibgeschützt und über eine Prüfsumme
                  überprüfbar. Wird im Tresor eine neue Fassung hinterlegt, bleibt
                  die alte überprüfbar. Für den externen Prüfer beschreibt das
                  Handbuch einen zeitlich begrenzten Lesezugang.
                </p>
                <MediaStage
                  src={productImage.url}
                  alt={productImage.alt}
                  width={productImage.width}
                  height={productImage.height}
                  sizes="(min-width: 1280px) 768px, (min-width: 1024px) 65vw, 100vw"
                  className="mt-6"
                  caption="Dokumente und zugeordnete Nachweise in AuthenticTrust mit fiktiven Beispieldaten."
                />
              </section>

              <section id={authenticTrustCustomerQuestions.templates.id} className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{authenticTrustCustomerQuestions.templates.question}</h2>
                <p className="mt-4 leading-relaxed">
                  Ja. Das Benutzerhandbuch beschreibt Richtlinienvorlagen unter
                  anderem für ISO 27001, TISAX und ISO 9001. Aus einer Vorlage
                  erstellen Sie einen Entwurf, den Ihr Team an die eigenen
                  Abläufe anpasst. Die KI kann beim Formulieren helfen. Die
                  zuständige Person prüft das Dokument und gibt es frei.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Vorhandene Dokumente übernehmen</h3>
                <p className="mt-2 leading-relaxed">
                  Bestehende PDF-Nachweise können Sie hochladen, Anforderungen
                  zuordnen und mit einer Gültigkeit versehen. Der Freigabeablauf
                  für intern erstellte Dokumente läuft separat. Für Excel ist
                  beispielsweise der Import einer VDA-ISA-Selbstbewertung
                  dokumentiert. Bei Word- und Excel-Dateien hängt die Übernahme
                  vom Dateityp und Anwendungsfall ab.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Vorlagen und Normänderungen</h3>
                <p className="mt-2 leading-relaxed">
                  Entscheidend ist, zu welcher Norm- oder Katalogversion Ihre
                  Vorlage gehört. Welche Fassungen aktuell zur Verfügung stehen,
                  klären wir für Ihren Einsatz. Ergänzen Sie in der Vorlage Ihren
                  Geltungsbereich, die Zuständigkeiten und die für Ihr Team
                  geltenden Abläufe.
                </p>
              </section>

              <section id={authenticTrustCustomerQuestions.completeness.id} className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{authenticTrustCustomerQuestions.completeness.question}</h2>
                <p className="mt-4 leading-relaxed">
                  AuthenticTrust hilft Ihnen auf zwei Ebenen. Sie behalten
                  Prüftermine im Blick und sehen im Compliance-Review, wo zu
                  Anforderungen noch Angaben oder Nachweise fehlen. Die
                  zuständige Person prüft, ob der Inhalt eines Dokuments noch
                  stimmt und ob die Nachweise ausreichen.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Aktualität über Kalender und Fristen</h3>
                <p className="mt-2 leading-relaxed">
                  Der im Handbuch beschriebene Kalender führt Prüftermine, Audits,
                  Aufgaben und Schulungstermine zusammen. Die Benachrichtigungsglocke
                  zeigt überfällige Einträge und Termine der nächsten 14 Tage.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Offene Anforderungen im Compliance-Review</h3>
                <p className="mt-2 leading-relaxed">
                  Das regelbasierte Review gleicht Ihre Einträge mit den
                  hinterlegten Anforderungen ab. Dabei kann zum Beispiel ein
                  fehlender Nachweis, ein Risiko ohne Behandlung oder eine
                  fehlende Begründung in der Erklärung zur Anwendbarkeit
                  (Statement of Applicability) auffallen. Der Prüfumfang richtet
                  sich nach dem jeweiligen Katalog.
                </p>
                <p className="mt-3 leading-relaxed">
                  Offene Punkte können Sie als Maßnahmen mit zuständiger Person
                  und Termin festhalten. Ihr Team prüft anschließend, ob die
                  Maßnahme umgesetzt wurde und die Lücke geschlossen ist.
                </p>
                <MediaStage
                  src={`${mediaPath}/authentictrust-review-results-1600x1000.jpg`}
                  alt="Beispielhafte Review-Ergebnisse mit bearbeiteten und offenen Anforderungen"
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1280px) 768px, (min-width: 1024px) 65vw, 100vw"
                  className="mt-6"
                  caption="Beispiel eines Compliance-Reviews mit fiktiven Daten."
                />
              </section>

              <section id={authenticTrustCustomerQuestions.setup.id} className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{authenticTrustCustomerQuestions.setup.question}</h2>
                <p className="mt-4 leading-relaxed">
                  Ja. Das Benutzerhandbuch beschreibt einen geführten Aufbau
                  aus einem leeren Arbeitsbereich für ISO 27001, ISO 9001 und
                  TISAX. Der Leitfaden hat acht Schritte. Wird ISO 9001 mit
                  ISO 27001 oder TISAX kombiniert, kommt ein neunter hinzu.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Vom Geltungsbereich bis zur Auditvorbereitung</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed">
                  <li>Geltungsbereich festlegen und die benötigten Standards auswählen.</li>
                  <li>Team einladen und Rollen vergeben.</li>
                  <li>Für ISO 27001 und TISAX die relevanten Informationswerte erfassen.</li>
                  <li>Risiken bewerten.</li>
                  <li>Für ISO 9001 auch Chancen erfassen.</li>
                  <li>Dokumente und Richtlinien erstellen und freigeben.</li>
                  <li>Das erste Compliance-Review durchführen.</li>
                  <li>Offene Punkte als Maßnahmen bearbeiten.</li>
                  <li>Das Audit mit der zuständigen Prüf- oder Zertifizierungsstelle planen.</li>
                </ol>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Register und bestehende Managementsysteme</h3>
                <p className="mt-4 leading-relaxed">
                  In den Registern erfassen Sie zum Beispiel Risiken, Ziele,
                  Lieferanten und relevante Informationswerte. Für ein
                  Informationssicherheitsmanagementsystem gehört auch die
                  Erklärung zur Anwendbarkeit dazu. Arbeiten Sie mit mehreren
                  Standards, lassen sich gemeinsame Nachweise den passenden
                  Anforderungen zuordnen.
                </p>
                <p className="mt-3 leading-relaxed">
                  Haben Sie bereits ein Managementsystem, können Sie vorhandene
                  PDF-Nachweise übernehmen. Im Review prüfen Sie dann, welche
                  Unterlagen für das nächste Audit noch fehlen.
                </p>
              </section>

              <section id={authenticTrustCustomerQuestions.reporting.id} className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">{authenticTrustCustomerQuestions.reporting.question}</h2>
                <p className="mt-4 leading-relaxed">
                  Im Dashboard sieht die Geschäftsführung den Bearbeitungsstand,
                  offene Anforderungen und anstehende Maßnahmen. Das
                  Benutzerhandbuch beschreibt außerdem eine Managementbewertung,
                  zu der ein PDF-Protokoll erstellt werden kann. Welche
                  Auswertungen im konkreten Einsatz verfügbar sind, zeigen wir
                  in der Demo.
                </p>
                <h3 className="mt-6 text-lg font-semibold text-text-primary-light">Inhalte der Managementbewertung</h3>
                <p className="mt-2 leading-relaxed">
                  Für die Besprechung können Sie Risiken, Auditergebnisse,
                  Nichtkonformitäten, Lieferantenbewertungen und den Stand der
                  Ziele zusammenstellen.
                  Halten Sie anschließend die Entscheidungen fest. Maßnahmen
                  erhalten eine zuständige Person und einen Termin. So kann die
                  Geschäftsführung bei der nächsten Bewertung sehen, was
                  umgesetzt wurde.
                </p>
                <p className="mt-3 leading-relaxed">
                  Die Managementbewertung ist in ISO 27001 und ISO 9001 in
                  Kapitel 9.3 geregelt. Für Geschäftsleitungen besonders
                  wichtiger und wichtiger Einrichtungen regelt § 38 BSIG
                  außerdem die Umsetzung und Überwachung der erforderlichen
                  Risikomanagementmaßnahmen sowie die Schulungspflicht.
                </p>
                <p className="mt-3 text-sm">
                  <a className="at-text-link" href="https://www.gesetze-im-internet.de/bsig_2025/__38.html">
                    § 38 BSIG im Wortlaut
                  </a>
                </p>
                <MediaStage
                  src={`${mediaPath}/authentictrust-dashboard-1600x1000.jpg`}
                  alt="AuthenticTrust-Dashboard mit beispielhaftem Bearbeitungsstand und offenen Aufgaben"
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1280px) 768px, (min-width: 1024px) 65vw, 100vw"
                  className="mt-6"
                  caption="AuthenticTrust-Dashboard mit fiktiven Beispieldaten."
                />
              </section>

              <section id="authentictrust" className="scroll-mt-32 border-t border-border-subtle-light pt-8">
                <h2 className="text-2xl font-semibold text-text-primary-light sm:text-3xl">Weitere Fragen</h2>
                <div className="mt-5 space-y-6">
                  {furtherQuestions.map(({ id, question, answer }) => (
                    <div key={id} id={id} className="scroll-mt-32">
                      <h3 className="text-lg font-semibold text-text-primary-light">{question}</h3>
                      <p className="mt-2 leading-relaxed">{answer}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                  <li><Link className="at-text-link" href="/produkte/authentictrust#fragen">Produktseite von AuthenticTrust</Link></li>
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
          title="AuthenticTrust in einer Demo ansehen"
          text="Wir zeigen Ihnen den Dokumenten- und Auditablauf anhand eines Beispiels für Ihre Standards."
          href={companyCtas.authentictrustDemo}
          label="AuthenticTrust-Demo anfragen"
        />
      </Region>
    </main>
  );
}
