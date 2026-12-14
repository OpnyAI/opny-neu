"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavigationItem from "./NavigationItem";
import ProductNavigation from "./ProductNavigation";
import MobileNav from "@/components/MobileNav";
import { companyCtas, primaryNavigationLinks, standardLinks, trustBar, nodeBar, isNavigationSection, documentControlGuide, kiGuide } from "@/config/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const isAuthenticTrustPath =
    pathname === "/" ||
    pathname === "/produkte/authentictrust" ||
    pathname.startsWith("/produkte/authentictrust/") ||
    pathname === documentControlGuide.href ||
    standardLinks.some(({ href }) => pathname === href);
  const isNodeXPath = pathname === nodeBar.href || pathname === kiGuide.href;
  const product = isNodeXPath ? nodeBar
    : isAuthenticTrustPath && pathname !== "/" ? trustBar : null;
  const primaryCta =
    pathname === "/kontakt"
      ? { href: "#anfrage", label: "Zur Anfrage" }
      : isNodeXPath
        ? { href: companyCtas.nodexInquiry, label: "NodeX besprechen" }
        : isAuthenticTrustPath
          ? { href: companyCtas.authentictrustDemo, label: "Demo anfragen" }
          : {
              href: companyCtas.generalInquiry,
              label: "Erstgespräch anfragen",
            };
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeDropdownTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  useEffect(() => {
    if (!activeDropdown) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const trigger = activeDropdownTriggerRef.current;
        setActiveDropdown(null);
        window.requestAnimationFrame(() => trigger?.focus());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDropdown]);

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-black/[0.06] bg-white/95 backdrop-blur-2xl">
        <div className="site-header-layout mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="site-header-brand flex min-h-11 items-center gap-2 py-1"
            aria-label="Zur Startseite"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={(event) => {
              if (pathname === "/" && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "instant" });
              }
            }}
          >
            <Image
              src="/images/brand/opny-logo.png"
              alt="Opny"
              width={1043}
              height={459}
              className="block h-5 w-auto md:h-6"
              draggable={false}
            />
            <span className="sr-only">opny.ai</span>
          </Link>

          <nav
            ref={navRef}
            aria-label="Hauptnavigation"
            className="site-header-desktop-nav hidden items-center gap-4 font-medium lg:flex xl:gap-7"
          >
            {primaryNavigationLinks.map((n) => {
              const isActive = isNavigationSection(pathname, n);
              const isOpen = activeDropdown === n.href;

              return (
                <div
                  key={n.label}
                  className="relative"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setActiveDropdown((current) => current === n.href ? null : current);
                    }
                  }}
                >
                  <button
                    ref={(element) => {
                      if (isOpen) activeDropdownTriggerRef.current = element;
                    }}
                    type="button"
                    data-active={isActive}
                    aria-expanded={isOpen}
                    aria-controls={`nav-${n.href.replace(/[^a-z0-9]+/gi, "-")}`}
                    className={`inline-flex items-center gap-2 text-sm transition ${
                      isActive
                        ? "text-text-primary-light"
                        : "text-text-muted-light hover:text-text-primary-light"
                    }`}
                    onClick={() =>
                      setActiveDropdown((current) =>
                        current === n.href ? null : n.href,
                      )
                    }
                  >
                    <span>{n.label}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 10 6"
                      className={`h-1.5 w-2.5 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="M1 1l4 4 4-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </button>

                  <div
                    id={`nav-${n.href.replace(/[^a-z0-9]+/gi, "-")}`}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className="site-menu-panel"
                    data-wide={n.items.length > 5}
                  >
                    <div className="site-menu-list">
                      {n.items.map(item => (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={pathname === item.href ? "page" : undefined}
                          className="site-menu-item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <NavigationItem item={item} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="site-header-desktop-actions relative z-[60] hidden items-center lg:flex">
            <Link
              href={primaryCta.href}
              prefetch={false}
              className="button button-primary button-small"
            >
              {primaryCta.label}
            </Link>
          </div>

          <div className="site-header-mobile-actions flex items-center gap-2 lg:hidden">
            <Link
              href={primaryCta.href}
              prefetch={false}
              className="site-header-mobile-cta button button-primary button-small"
            >
              {primaryCta.label}
            </Link>
            <button
              ref={menuButtonRef}
              onClick={() => {
                setActiveDropdown(null);
                setMobileOpen(true);
              }}
              className="site-header-menu flex min-h-11 items-center gap-2 rounded-button border border-border-subtle-light/20 bg-white px-3.5 py-2.5 text-sm font-semibold text-text-primary-light shadow-card-light"
              aria-label="Menü öffnen"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <span className="text-sm font-semibold">Menü</span>
              <span className="flex flex-col gap-1">
                <span className="h-0.5 w-4 rounded-full bg-text-primary-light/80" />
                <span className="h-0.5 w-3 rounded-full bg-text-primary-light/80" />
              </span>
            </button>
          </div>
        </div>
        {product && <ProductNavigation key={pathname} product={product} path={pathname} />}
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={[...primaryNavigationLinks]}
        cta={primaryCta}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
