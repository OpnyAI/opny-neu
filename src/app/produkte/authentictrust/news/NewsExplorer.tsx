"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useRef, useSyncExternalStore } from "react";
import type { Article } from "@/content/news";

export type Teaser = Pick<Article, "title" | "summary" | "category" | "format" | "topic"> & {
  href: string;
  date?: string;
  dateLabel?: string;
  minutes?: number;
  keywords?: string;
};

const formats: Article["format"][] = ["News", "Fachartikel", "Leitfaden"];
const pageSize = 7;

function subscribe(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  window.addEventListener("newsfilter", refresh);
  return () => {
    window.removeEventListener("popstate", refresh);
    window.removeEventListener("newsfilter", refresh);
  };
}

// Keep free text in this history entry only, outside URLs, referrers and analytics.
function localQuery(): string {
  const value = window.history.state?.opnyNewsSearch;
  return typeof value === "string" ? value : "";
}

function changeFilter({ q, ...values }: Record<string, string>) {
  const url = new URL(window.location.href);
  url.searchParams.delete("seite");
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  const state = { opnyNewsSearch: q ?? localQuery() };
  if (url.href === window.location.href) {
    window.history.replaceState({ ...window.history.state, ...state }, "");
  } else {
    window.history.replaceState(state, "", url);
  }
  window.dispatchEvent(new Event("newsfilter"));
}

function normalize(value: string) {
  return value.toLocaleLowerCase("de").replace(/ß/g, "ss").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
}

function Story({ entry, featured }: { entry: Teaser; featured: boolean }) {
  return (
    <article className={featured
      ? "col-span-full rounded-card bg-bg-dark text-white"
      : "rounded-card border border-border-subtle-light bg-bg-light hover:border-accent"}>
      <Link href={entry.href} className={`group flex h-full flex-col rounded-card p-6 [overflow-wrap:anywhere] sm:p-8 ${featured ? "lg:grid lg:grid-cols-2 lg:gap-x-12 lg:p-10" : ""}`}>
        <p className={`mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm font-semibold ${featured ? "text-[rgb(var(--on-accent-muted))] lg:col-span-full" : "text-accent"}`}>
          <span>{entry.category} · {entry.format}</span>
          {entry.date && <time dateTime={entry.date}>{entry.dateLabel}</time>}
          {entry.minutes && <span>{entry.minutes} Min.</span>}
        </p>
        <h2 className={`font-semibold tracking-tight ${featured ? "text-3xl leading-tight lg:row-span-2 lg:text-4xl" : "text-2xl leading-tight group-hover:text-accent"}`}>
          {entry.title}
        </h2>
        <p className={`mb-5 mt-4 leading-relaxed ${featured ? "text-[rgb(var(--on-accent-muted))] lg:mt-0 lg:text-lg" : "text-text-muted-light"}`}>{entry.summary}</p>
        <span aria-hidden="true" className={`mt-auto font-semibold underline decoration-1 underline-offset-4 group-hover:decoration-2 ${featured ? "" : "text-accent"}`}>
          {entry.format === "Leitfaden" ? "Zum Leitfaden" : "Beitrag lesen"} →
        </span>
      </Link>
    </article>
  );
}

export default function NewsExplorer({ entries }: { entries: Teaser[] }) {
  return (
    <Suspense fallback={<Results entries={entries} params={new URLSearchParams()} />}>
      <FilteredResults entries={entries} />
    </Suspense>
  );
}

function FilteredResults({ entries }: { entries: Teaser[] }) {
  const params = useSearchParams();
  return <Results entries={entries} params={params} />;
}

function Results({ entries, params }: { entries: Teaser[]; params: Pick<URLSearchParams, "get"> }) {
  const categories = [...new Set(entries.map(entry => entry.category))].sort((a, b) => a.localeCompare(b, "de"));
  const query = useSyncExternalStore(subscribe, localQuery, () => "");
  const category = categories.find(item => item === params.get("thema")) ?? "";
  const format = formats.find(item => item === params.get("format")) ?? "";
  const active = Boolean(query || category || format);
  const words = query.split(/\s+/).map(normalize).filter(Boolean);
  const matches = entries.filter(entry => {
    if (category && entry.category !== category) return false;
    if (format && entry.format !== format) return false;
    const text = normalize([entry.category, entry.topic, entry.title, entry.summary, entry.format, entry.keywords].join(" "));
    return words.every(word => text.includes(word));
  });
  const pageCount = Math.ceil(matches.length / pageSize);
  const requested = Number(params.get("seite"));
  const page = Number.isSafeInteger(requested) && requested > 0 && requested <= pageCount ? requested : 1;
  const start = (page - 1) * pageSize;
  const result = useRef<HTMLParagraphElement>(null);
  const input = useRef<HTMLInputElement>(null);

  function reset() {
    changeFilter({ q: "", thema: "", format: "" });
    input.current?.focus();
  }

  function goTo(next: number) {
    changeFilter({ seite: next === 1 ? "" : String(next) });
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: "start" });
  }

  const field = "mt-2 block h-12 w-full min-w-0 rounded-button border border-[rgb(var(--opny-muted)/0.6)] bg-white px-3 text-base font-normal text-text-primary-light";
  const button = "min-h-11 rounded-button px-3 text-accent font-semibold hover:underline disabled:no-underline disabled:opacity-50";

  return (
    <>
      <div role="search" aria-label="Beiträge finden" className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_minmax(0,1fr)]">
        <label className="min-w-0 text-sm font-semibold">
          Beiträge durchsuchen
          <input ref={input} className={field} type="search" autoComplete="off" maxLength={120} placeholder="z. B. TISAX oder Meldepflicht" value={query} onChange={event => changeFilter({ q: event.target.value })} />
        </label>
        <label className="min-w-0 text-sm font-semibold">
          Thema
          <select className={field} value={category} onChange={event => changeFilter({ thema: event.target.value })}>
            <option value="">Alle Themen</option>
            {categories.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="min-w-0 text-sm font-semibold">
          Format
          <select className={field} value={format} onChange={event => changeFilter({ format: event.target.value })}>
            <option value="">Alle Formate</option>
            {formats.filter(value => entries.some(entry => entry.format === value)).map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="my-4 flex min-h-11 flex-wrap items-center justify-between gap-x-3">
        <p role="status" ref={result} tabIndex={-1} className="scroll-mt-36 text-sm text-text-muted-light">
          {matches.length === 1 ? "1 Beitrag" : matches.length + " Beiträge"}
          {pageCount > 1 && ` · Seite ${page} von ${pageCount}`}
        </p>
        {active && <button type="button" className={button} onClick={reset}>Filter zurücksetzen</button>}
      </div>
      {matches.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {matches.slice(start, start + pageSize).map((entry, i) =>
            <Story key={entry.href} entry={entry} featured={page === 1 && i === 0 && !active} />
          )}
        </div>
      ) : (
        <div className="rounded-card bg-bg-light p-6 sm:p-9">
          <h2 className="text-2xl font-semibold">Keine passenden Beiträge</h2>
          <p className="mt-3 text-text-muted-light">
            {format === "News" && !entries.some(entry => entry.format === "News")
              ? "Aktuell finden Sie unsere Meldungen zu Normen und Fristen in den Fachartikeln."
              : "Probieren Sie einen kürzeren Suchbegriff oder wählen Sie ein anderes Thema."}
          </p>
          <button type="button" className="at-text-link mt-3" onClick={reset}>Alle Beiträge anzeigen →</button>
        </div>
      )}
      {pageCount > 1 && (
        <nav className="mt-8 flex flex-wrap items-center justify-center gap-3" aria-label="Beitragsseiten">
          <button type="button" className={button} disabled={page === 1} onClick={() => goTo(page - 1)}>← Zurück</button>
          <span>Seite {page} von {pageCount}</span>
          <button type="button" className={button} disabled={page === pageCount} onClick={() => goTo(page + 1)}>Weiter →</button>
        </nav>
      )}
      <noscript>
        {entries.slice(pageSize).map(entry => <p key={entry.href}><a className="at-text-link" href={entry.href}>{entry.title}</a></p>)}
      </noscript>
    </>
  );
}
