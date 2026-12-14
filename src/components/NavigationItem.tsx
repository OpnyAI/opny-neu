import type { ServiceNavigationItem } from "@/config/site";

const icons = {
  shield: "M12 2 3.5 5.5V12c0 5 5 8.5 8.5 10 3.5-1.5 8.5-5 8.5-10V5.5L12 2ZM8 12l3 3 5-6",
  nodes: "M10 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM3 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm14 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0ZM11 7l-5 9m7-9 5 9M7 18h10",
  person: "M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM4 21a8 7 0 0 1 16 0",
  check: "M4 5h16v15H4zM8 12l3 3 5-6",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  dialog: "M3 4h18v13H9l-6 4V4Zm5 5h8m-8 4h5",
  factory: "M3 21V4h4v8l7-4v4l7-4v13H3Zm4-5h1m4 0h1m4 0h1",
  paper: "M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h5",
};

export default function NavigationItem({ item }: { item: ServiceNavigationItem }) {
  return (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[rgb(var(--opny-bg-alt))] text-accent">
        <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
          <path d={icons[item.icon]} />
        </svg>
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">
        <span className="block font-semibold">{item.label}</span>
        {item.detail && <span className="mt-0.5 block text-sm font-normal leading-snug text-text-muted-light">{item.detail}</span>}
      </span>
    </>
  );
}
