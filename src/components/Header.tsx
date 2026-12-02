"use client";

import { useEffect, useState } from "react";
import { SiscomLogo } from "./SiscomLogo";
import { useGrowthCartOptional } from "@/lib/growth-cart";

const LINKS = [
  ["/#how-it-works", "How it works"],
  ["/#infrastructure", "Infrastructure"],
  ["/#financing", "Financing"],
  ["/#wasp", "WASP billing"],
] as const;

function goToHash(href: string) {
  const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
  if (!hash || hash === "#") return false;
  const id = hash.slice(1);
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", hash);
  return true;
}

export function Header() {
  const growth = useGrowthCartOptional();
  const count = growth?.cart.length ?? 0;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#05070c]">
      <div className="mx-auto grid h-14 max-w-[1200px] grid-cols-[1fr_auto] items-center gap-3 px-4 sm:h-16 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:h-[72px]">
        <div className="min-w-0 justify-self-start">
          <SiscomLogo priority className="!h-7 sm:!h-9" />
        </div>

        <nav className="hidden items-center justify-center gap-6 md:flex">
          {LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                if (goToHash(href)) e.preventDefault();
              }}
              className="text-[13px] font-medium text-white/85 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          {growth ? (
            <a
              href="/checkout"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/15"
              aria-label={`Open cart${count ? `, ${count} items` : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px]"
                aria-hidden
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="currentColor"
                  d="M17.437 19.934a1 1 0 1 1-2 0a1 1 0 0 1 2 0M6.22 15.668l-.945-10.9a.75.75 0 0 0-.749-.693H3.56a.5.5 0 0 1 0-1h.966a1.75 1.75 0 0 1 1.746 1.617l.139 1.818h13.03c.885 0 1.577.76 1.494 1.638l-.668 7.52a2.5 2.5 0 0 1-2.489 2.267H8.709a2.5 2.5 0 0 1-2.489-2.267m.274-8.158l.722 8.066a1.5 1.5 0 0 0 1.493 1.359h9.069a1.5 1.5 0 0 0 1.493-1.359l.668-7.518a.5.5 0 0 0-.498-.548zm4.454 12.424a1 1 0 1 1-2 0a1 1 0 0 1 2 0"
                />
              </svg>
              {count > 0 ? (
                <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-siscom px-1.5 text-[11px] font-semibold text-white">
                  {count}
                </span>
              ) : null}
            </a>
          ) : null}

          <a
            href="/check"
            className="hidden h-9 items-center rounded-full px-4 text-[12px] font-semibold text-white transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(235,18,96,0.35)] sm:inline-flex [background-image:radial-gradient(97.54%_50.91%_at_50%_2.46%,#7B1B3D_0%,#EB1260_100%)]"
          >
            Check qualification
          </a>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div className="max-h-[calc(100svh-3.5rem)] overflow-y-auto border-t border-white/10 bg-[#05070c] sm:max-h-[calc(100svh-4rem)] md:hidden lg:max-h-[calc(100svh-4.5rem)]">
          <nav className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-3 sm:px-6">
            {LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  if (goToHash(href)) e.preventDefault();
                  setOpen(false);
                }}
                className="rounded-xl px-3 py-3 text-[15px] font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-white"
              >
                {label}
              </a>
            ))}
            <a
              href="/check"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-full px-4 text-[14px] font-semibold text-white [background-image:radial-gradient(97.54%_50.91%_at_50%_2.46%,#7B1B3D_0%,#EB1260_100%)]"
            >
              Check qualification
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

/** Matches fixed header heights: h-14 / sm:h-16 / lg:h-[72px] */
export function HeaderSpacer() {
  return <div className="h-14 shrink-0 sm:h-16 lg:h-[72px]" aria-hidden />;
}
