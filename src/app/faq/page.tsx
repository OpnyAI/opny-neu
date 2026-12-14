import Link from "next/link";
import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import JsonLd from "@/components/marketing/JsonLd";
import { documentControlGuide, faqOverview } from "@/config/site";
import {
  authenticTrustCustomerQuestions as questions,
  authenticTrustFaqs,
} from "@/content/authentictrust";
import { getStandardPage, type StandardPageId } from "@/content/standard-pages";
import { createMetadata, siteUrl } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Fragen und Antworten zu AuthenticTrust, Normen und KI",
  description:
    "Wie weisen Sie Dokumentenprüfungen im Audit nach? Finden Sie Antworten zu AuthenticTrust, TISAX, ISO 27001, ISO 9001, NodeX, KI-Beratung und Schulungen.",
  path: faqOverview.href,
});

type Entry = {
  id: string;
  question: string;
  answer: string;
  href: string;
  label: string;
};

const guideAnswers: Record<(typeof questions)[keyof typeof questions]["id"], { answer?: string; label: string }> = {
  managementsystem: {
    answer: "Ja. Das Benutzerhandbuch beschreibt, wie Sie mit einem leeren Arbeitsbereich für ISO 27001, ISO 9001 oder TISAX starten. Sie legen zunächst fest, welche Standorte und Prozesse dazugehören, wählen die Standards und verteilen die Rollen im Team.",
    label: "Schritte zum ersten Managementsystem",
  },
  normen: {
    answer: "AuthenticTrust bildet Anforderungskataloge für ISO/IEC 27001, TISAX und ISO 9001 ab. Für NIS2, SOC 2 und die DSGVO sind ausgewählte Anforderungen beschrieben. Welche Ausgabe und welche Prüfziele für Ihren Einsatz verfügbar sind, klären wir vorab.",
    label: "Normen und Umfang im Überblick",
  },
  "ki-und-freigaben": {
    answer: "Nein. Die KI kann Formulierungen vorschlagen. Die Prüfung des Bearbeitungsstands folgt festgelegten Regeln. Ihre Fachverantwortlichen prüfen die Ergebnisse, begründen die Bewertung und entscheiden über die Freigabe.",
    label: "Aufgaben von KI und Fachverantwortlichen",
  },
  datenstandort: {
    answer: "Das Benutzerhandbuch nennt die EU als Region für den Arbeitsbereich. Den konkreten Standort, die Trennung der Daten verschiedener Kunden und die Vereinbarung zur Auftragsverarbeitung klären wir mit Ihnen vor dem Einsatz.",
    label: "Angaben zum Datenstandort",
  },
  auditorenzugang: {
    answer: "Für den im Benutzerhandbuch beschriebenen Zugang genügt eine Einladung per E-Mail. Der Prüfer meldet sich mit einem Einmalcode an und kann die freigegebenen Nachweise zeitlich begrenzt lesen. Ob dieser Zugang für Ihr Audit verfügbar ist, klären wir vorab.",
    label: "Einladung und Leserechte für Prüfer",
  },
  sprachen: {
    answer: "Das Benutzerhandbuch beschreibt eine Sprachwahl. Welche Sprachen Sie in Ihrem Arbeitsbereich auswählen können, zeigen wir Ihnen in der Demo.",
    label: "Sprachwahl in AuthenticTrust",
  },

  pruefnachweis: { label: "Beispiel für einen Prüfnachweis" },
  vorlagen: { label: "Vom Entwurf zur freigegebenen Richtlinie" },
  prueffristen: { label: "Prüftermine und fehlende Nachweise" },
  "management-reporting": { label: "Berichte für die Geschäftsführung" },
};

const productQuestions = Object.values(questions).map(({ id, question }) => {
  const guide = guideAnswers[id];
  const answer = guide.answer ?? authenticTrustFaqs.find((item) => item.question === question)?.answer;
  if (!answer) throw new Error(`Fehlende Antwort für ${id}`);
  return { id, question, answer, href: `${documentControlGuide.href}#${id}`, label: guide.label };
});

function standardQuestion(id: StandardPageId): Entry {
  const { faqs, standard } = getStandardPage(id);
  return {
    ...faqs[0],
    id,
    href: `${standard.href}#fragen`,
    label: `Weitere Fragen zu ${standard.name}`,
  };
}

const groups: { id: string; heading: string; items: Entry[] }[] = [
  { id: "authentictrust", heading: "AuthenticTrust", items: productQuestions },
  {
    id: "standards",
    heading: "Normen und Vorgaben",
    items: [
      {
        id: "tisax",
        question: "Was bedeutet TISAX?",
        answer: "TISAX ist ein Prüf- und Austauschverfahren für Informationssicherheit, insbesondere in der Automobilindustrie. Die Vorbereitung richtet sich nach dem Anforderungskatalog VDA ISA und den vereinbarten Prüfzielen. Nach der Prüfung können Sie die Ergebnisse über das ENX-Portal mit ausgewählten Partnern teilen.",
        href: "/tisax-software#fragen",
        label: "Weitere Fragen zu TISAX",
      },
      standardQuestion("iso27001"),
      standardQuestion("iso9001"),
      standardQuestion("nis2"),
      standardQuestion("soc2"),
      standardQuestion("dsgvo"),
    ],
  },
  {
    id: "ki",
    heading: "NodeX, KI-Beratung und Schulung",
    items: [
      {
        id: "nodex",
        question: "Was ist NodeX?",
        answer: "NodeX ist die Plattform von Opny für den kontrollierten Einsatz künstlicher Intelligenz (KI). Sie bündelt freigegebene KI-Zugänge, Rechte und Datenregeln. Ihr Team behält Nutzung und Kosten im Blick. Die Modelle und Datenwege legen wir passend zu Ihrer technischen Umgebung fest.",
        href: "/produkte/nodex#fragen",
        label: "NodeX und kontrollierte KI-Nutzung",
      },
      {
        id: "ki-einfuehrung",
        question: "Wie führt man KI im Unternehmen Schritt für Schritt ein?",
        answer: "Wählen Sie eine konkrete Aufgabe und legen Sie fest, woran Sie den Erfolg messen. Prüfen Sie dann die benötigten Daten und Werkzeuge, klären Sie die Zuständigkeiten und testen Sie den Ablauf zunächst in einem kleinen Team.",
        href: "/wissen/ki-im-unternehmen-einfuehren#fragen",
        label: "KI im Unternehmen einführen",
      },
      {
        id: "automotive",
        question: "Welche KI-Anwendungen eignen sich für Automobilzulieferer?",
        answer: "Für den Einstieg eignen sich Aufgaben, bei denen Ihr Team die Ergebnisse gut prüfen kann. Beispiele sind das Zusammenfassen von Dokumenten und das Ordnen von Kundenanforderungen. Prüfen Sie vorab, welche Daten Sie dafür verwenden dürfen.",
        href: "/automotive#fragen",
        label: "KI für Automotive-Zulieferer",
      },
      {
        id: "ki-beratung",
        question: "Wie läuft eine KI-Beratung bei Opny ab?",
        answer: "Zuerst besprechen wir Ihre Ziele, Abläufe und vorhandenen Werkzeuge. Gemeinsam wählen wir geeignete Anwendungen aus, klären Regeln und Zuständigkeiten und planen einen begrenzten Praxistest.",
        href: "/loesungen/ki-beratung-automotive#fragen",
        label: "KI-Beratung für Zulieferer",
      },
      {
        id: "ki-schulungen",
        question: "Was lernen Mitarbeitende in einer KI-Schulung für Unternehmen?",
        answer: "Die Teilnehmenden üben, passende Aufgaben auszuwählen, verständliche Eingaben zu formulieren und Ergebnisse zu prüfen. Sie lernen auch, wie sie mit Unternehmensdaten umgehen und an wen sie sich bei Unsicherheiten wenden.",
        href: "/loesungen/ki-schulungen-automotive#fragen",
        label: "KI-Schulungen für Teams",
      },
      {
        id: "ki-governance",
        question: "Was gehört in eine Übersicht der eingesetzten KI-Systeme?",
        answer: "Halten Sie für jedes System den Anbieter, den Zweck, die Nutzergruppen, die verantwortliche Person, die betroffenen Daten und den Freigabestatus fest. Je nach Einsatz ergänzen Sie Risiken, die technische Umgebung und zugehörige Prüfnachweise.",
        href: "/ki-governance-automotive#fragen",
        label: "KI-Governance und interne Regeln",
      },
    ],
  },
];

export default function FaqOverviewPage() {
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        url: `${siteUrl}${faqOverview.href}`,
        inLanguage: "de-DE",
        mainEntity: groups.flatMap(({ items }) =>
          items.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        ),
      }} />
      <Region as="header" spacing="compact">
        <Breadcrumbs items={[{ label: "Startseite", href: "/" }, faqOverview]} />
        <h1 className="marketing-hero-title mt-7">{faqOverview.label}</h1>
        <nav aria-label="FAQ-Themen" className="mt-5">
          <ul className="flex flex-wrap gap-x-6">
            {groups.map(({ id, heading }) => (
              <li key={id}><a href={`#${id}`} className="at-text-link">{heading}</a></li>
            ))}
          </ul>
        </nav>
      </Region>
      <Region as="div" tone="surface" spacing="compact">
        <div className="mx-auto max-w-4xl space-y-7">
          {groups.map(({ id, heading, items }) => (
            <section id={id} key={id} aria-labelledby={`${id}-heading`}
              className="scroll-mt-32 rounded-card border border-border-subtle-light bg-bg-light p-4 sm:p-8">
              <h2 id={`${id}-heading`} className="break-words text-2xl font-semibold sm:text-3xl">{heading}</h2>
              <div className="mt-5 border-t border-border-subtle-light">
                {items.map((item) => (
                  <details key={item.id} id={item.id} className="group scroll-mt-32 border-b border-border-subtle-light">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-4 text-left font-semibold leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                      <span className="min-w-0 [overflow-wrap:anywhere]">{item.question}</span>
                      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.04] text-xl font-light text-accent group-open:rotate-45">+</span>
                    </summary>
                    <div className="max-w-3xl pb-4 [overflow-wrap:anywhere] sm:pr-12">
                      <p className="leading-relaxed text-text-muted-light">{item.answer}</p>
                      <Link className="at-text-link mt-2" href={item.href}>{item.label}</Link>
                    </div>
                  </details>
                ))}
              </div>
              {id === "authentictrust" && (
                <div className="mt-4 flex flex-wrap gap-x-6">
                  <Link className="at-text-link" href="/produkte/authentictrust#preise">Preise für AuthenticTrust</Link>
                  <Link className="at-text-link" href="/produkte/authentictrust#sicherheit">Sicherheit und Datenschutz</Link>
                  <Link className="at-text-link" href="/produkte/authentictrust#fragen">Weitere Produktfragen zu AuthenticTrust</Link>
                </div>
              )}
            </section>
          ))}
          <p>Ihre Frage fehlt?{" "}<Link className="at-text-link" href="/kontakt">Kontakt aufnehmen</Link></p>
        </div>
      </Region>
    </main>
  );
}
