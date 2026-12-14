import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import { footerLinks } from "@/config/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const renderLink = (link: { label: string; href: string }) => {
    const isExternal =
      link.href.startsWith("mailto:") ||
      link.href.startsWith("tel:") ||
      link.href.startsWith("http");

    if (isExternal) {
      return (
        <a className="inline-flex min-h-9 items-center hover:text-accent hover:underline underline-offset-4" href={link.href}>
          {link.label}
        </a>
      );
    }

    return (
      <Link className="inline-flex min-h-9 items-center hover:text-accent hover:underline underline-offset-4" href={link.href}>
        {link.label}
      </Link>
    );
  };

  return (
    <footer className="border-t border-black/[0.06] bg-[rgb(var(--opny-bg-alt))]">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <nav aria-label="Fußnavigation" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {([
            ["Produkte", footerLinks.products],
            ["Beratung & Schulung", footerLinks.solutions],
            ["Wissen & News", footerLinks.knowledge],
            ["Unternehmen", footerLinks.company],
          ] as const).map(([title, links]) => (
            <div key={title}>
              <h2 className="mb-3 text-base font-semibold text-text-primary-light">{title}</h2>
              <ul className="space-y-1 text-sm text-text-muted-light">
                {links.map(link => <li key={link.href}>{renderLink(link)}</li>)}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-10 flex flex-col items-start gap-2 border-t border-border-subtle-light/15 pt-6 text-sm text-text-secondary-light sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-3">
            <span>© {year} Opny</span>
            <span>Compliance und kontrollierte KI für Unternehmen</span>
          </div>
          <nav aria-label="Rechtliches" className="flex flex-wrap items-center gap-x-5 text-sm text-text-muted-light">
            {footerLinks.legal.map(link => <span key={link.href}>{renderLink(link)}</span>)}
            <CookieSettingsButton />
          </nav>
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className="text-sm text-text-muted-light">Opny folgen</span>
            <SocialLinks variant="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
