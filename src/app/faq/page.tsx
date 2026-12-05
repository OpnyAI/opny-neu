import Link from "next/link";
import Region from "@/components/Region";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import { documentControlGuide, faqOverview } from "@/config/site";
import {
  authenticTrustCustomerQuestions,
  authenticTrustStandards,
} from "@/content/authentictrust";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: faqOverview.label,
  description:
    "Finden Sie Antworten zu AuthenticTrust, Dokumentenlenkung und Audits, TISAX und ISO-Standards, NodeX, KI-Beratung und Schulungen.",
  path: faqOverview.href,
});

const otherTopics = [
  {
    id: "standards",
    heading: "Normen und Vorgaben",
    links: authenticTrustStandards.map(({ name, href }) => ({
      label: name,
      href: `${href}#fragen`,
    })),
  },
  {
    id: "ki",
    heading: "NodeX, KI-Beratung und Schulung",
    links: [
      { label: "NodeX und kontrollierte KI-Nutzung", href: "/produkte/nodex#fragen" },
      { label: "KI im Unternehmen einführen", href: "/wissen/ki-im-unternehmen-einfuehren#fragen" },
      { label: "KI für Automotive-Zulieferer", href: "/automotive#fragen" },
      { label: "KI-Beratung", href: "/loesungen/ki-beratung-automotive#fragen" },
      { label: "KI-Schulungen", href: "/loesungen/ki-schulungen-automotive#fragen" },
      { label: "KI-Governance", href: "/ki-governance-automotive#fragen" },
    ],
  },
] as const;

export default function FaqOverviewPage() {
  return (
    <main>
      <Region as="header" spacing="compact">
        <Breadcrumbs items={[{ label: "Startseite", href: "/" }, faqOverview]} />
        <h1 className="marketing-hero-title mt-7">{faqOverview.label}</h1>
        <nav aria-label="FAQ-Themen" className="mt-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            <li><a href="#authentictrust" className="at-text-link">AuthenticTrust</a></li>
            {otherTopics.map(({ id, heading }) => (
              <li key={id}><a href={`#${id}`} className="at-text-link">{heading}</a></li>
            ))}
          </ul>
        </nav>
      </Region>

      <Region tone="surface" spacing="compact">
        <section id="authentictrust" className="scroll-mt-32 rounded-card border border-border-subtle-light bg-bg-light p-5 sm:p-8">
          <h2 className="text-2xl font-semibold sm:text-3xl">AuthenticTrust</h2>
          <ul className="mt-4 grid md:grid-cols-2 md:gap-x-8">
            {Object.values(authenticTrustCustomerQuestions).map(({ id, question }) => (
              <li key={id} className="min-w-0 border-b border-border-subtle-light py-3">
                <Link className="at-text-link leading-relaxed" href={`${documentControlGuide.href}#${id}`}>
                  {question}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="at-text-link mt-5" href="/produkte/authentictrust#fragen">
            Weitere Produktfragen zu AuthenticTrust
          </Link>
        </section>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {otherTopics.map(({ id, heading, links }) => (
            <section id={id} key={id} className="scroll-mt-32 rounded-card border border-border-subtle-light bg-bg-light p-5 sm:p-8">
              <h2 className="text-2xl font-semibold">{heading}</h2>
              <ul className="mt-4 space-y-3">
                {links.map(({ label, href }) => (
                  <li key={href}><Link className="at-text-link" href={href}>{label}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-8">
          Ihre Frage fehlt?{" "}<Link className="at-text-link" href="/kontakt">Kontakt aufnehmen</Link>
        </p>
      </Region>
    </main>
  );
}
