"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nodeBar, trustBar } from "@/config/site";

export default function ProductNavigation({ product, path }: {
  product: typeof nodeBar | typeof trustBar;
  path: string;
}) {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState("");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sync = () => setAnchor(window.location.hash);
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  const selected = path === product.href ? path + anchor
    : path.startsWith(product.href + "/news") ? product.href + "/news"
    : path.endsWith("-software") ? product.href + "#standards" : path;

  return (
    <nav ref={ref} aria-label={product.name} className="product-bar" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }
    }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <Link href={product.href} className="flex min-h-12 items-center font-semibold text-accent" onClick={() => { setOpen(false); setAnchor(""); }}>{product.name}</Link>
        <button type="button" aria-label={product.name + " Produktmenü"} aria-expanded={open} aria-controls="product-links" onClick={() => setOpen(!open)}
          className="flex min-h-12 items-center gap-2 text-sm font-semibold">
          Produktmenü <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <ul id="product-links" data-open={open}>
          {product.items.map(item => (
            <li key={item.href}>
              <Link href={item.href} aria-current={selected === item.href ? "location" : undefined}
                onClick={() => {
                  setOpen(false);
                  setAnchor(item.href.includes("#") ? "#" + item.href.split("#")[1] : "");
                }}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
