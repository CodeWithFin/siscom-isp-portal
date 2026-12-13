"use client";

import { useEffect, useState } from "react";
import { SiscomLogo } from "./SiscomLogo";
import { useGrowthCartOptional } from "@/lib/growth-cart";
import { useRequestOptional } from "@/lib/request-context";
import { NAV, UTIL } from "@/lib/site-content";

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
  const req = useRequestOptional();
  const count = growth?.cart.length ?? 0;
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<"infra" | "infratech" | null>(null);
  const [mobileSection, setMobileSection] = useState<"infra" | "infratech" | null>(null);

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
      if (e.key === "Escape") {
        setOpen(false);
        setMega(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function NavLink({
    href,
    label,
    onNavigate,
  }: {
    href: string;
    label: string;
    onNavigate?: () => void;
  }) {
    return (
      <a
        href={href.startsWith("#") ? `/${href}` : href}
        onClick={(e) => {
          if (goToHash(href)) e.preventDefault();
          onNavigate?.();
        }}
        className="text-[13px] font-medium text-white/85 transition-colors hover:text-white"
      >
        {label}
      </a>
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#05070c]">
      <div className="border-b border-white/10 bg-[#05070c] text-[12px] text-white/70">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2 sm:px-6">
          <button
            type="button"
            className="font-semibold text-white hover:text-[#5ee6ff]"
            onClick={() => req?.openRequest("call")}
          >
            {UTIL.requestCall}
          </button>
          <a
            href="/#events"
            onClick={(e) => {
              if (goToHash("#events")) e.preventDefault();
            }}
            className="font-semibold text-white hover:text-[#5ee6ff]"
          >
            {UTIL.meetups}
          </a>
          <span className="ml-auto hidden text-white/55 sm:inline">
            {UTIL.tagline}
          </span>
        </div>
      </div>

      <div className="border-b border-white/10">
        <div className="mx-auto grid h-14 max-w-[1200px] grid-cols-[1fr_auto] items-center gap-3 px-4 sm:h-16 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:h-[72px]">
          <div className="min-w-0 justify-self-start">
            <SiscomLogo priority className="!h-7 sm:!h-9" />
          </div>

          <nav className="relative hidden items-center justify-center gap-1 md:flex">
            <div className="relative">
              <button
                type="button"
                aria-expanded={mega === "infra"}
                onClick={() =>
                  setMega((m) => (m === "infra" ? null : "infra"))
                }
                className="inline-flex min-h-10 items-center gap-1 rounded-xl px-3 text-[13px] font-medium text-white/85 hover:bg-white/5 hover:text-white"
              >
                {NAV.megaInfra.label}
                <span aria-hidden className="text-[10px]">
                  ▾
                </span>
              </button>
              {mega === "infra" ? (
                <div className="absolute left-0 top-[calc(100%+8px)] z-50 grid w-[min(560px,90vw)] grid-cols-2 gap-1 rounded-2xl border border-steel bg-paper p-3 shadow-[var(--shadow-graphite-card)]">
                  {NAV.megaInfra.links.map((link) => (
                    <a
                      key={link.title}
                      href={`/${link.href}`}
                      onClick={(e) => {
                        if (goToHash(link.href)) e.preventDefault();
                        setMega(null);
                      }}
                      className="rounded-xl px-3 py-2.5 hover:bg-cloud"
                    >
                      <b className="block text-[13px] font-semibold text-ink">
                        {link.title}
                      </b>
                      <span className="text-[12px] text-slate">{link.sub}</span>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="relative">
              <button
                type="button"
                aria-expanded={mega === "infratech"}
                onClick={() =>
                  setMega((m) => (m === "infratech" ? null : "infratech"))
                }
                className="inline-flex min-h-10 items-center gap-1 rounded-xl px-3 text-[13px] font-medium text-white/85 hover:bg-white/5 hover:text-white"
              >
                {NAV.megaInfratech.label}
                <span aria-hidden className="text-[10px]">
                  ▾
                </span>
              </button>
              {mega === "infratech" ? (
                <div className="absolute left-0 top-[calc(100%+8px)] z-50 grid w-[min(420px,90vw)] grid-cols-1 gap-1 rounded-2xl border border-steel bg-paper p-3 shadow-[var(--shadow-graphite-card)] sm:grid-cols-2">
                  {NAV.megaInfratech.links.map((link) => (
                    <a
                      key={link.title}
                      href={`/${link.href}`}
                      onClick={(e) => {
                        if (goToHash(link.href)) e.preventDefault();
                        setMega(null);
                      }}
                      className="rounded-xl px-3 py-2.5 hover:bg-cloud"
                    >
                      <b className="block text-[13px] font-semibold text-ink">
                        {link.title}
                      </b>
                      <span className="text-[12px] text-slate">{link.sub}</span>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            {NAV.links.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2">
            {growth ? (
              <a
                href="/checkout"
                className="relative inline-flex h-9 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 text-[12px] font-semibold text-white transition-colors hover:bg-white/15"
                aria-label={`Open cart${count ? `, ${count} items` : ""}`}
              >
                Cart
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-siscom px-1.5 text-[11px] font-semibold text-white">
                  {count}
                </span>
              </a>
            ) : null}

            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => {
                setOpen((v) => !v);
                setMega(null);
              }}
            >
              {open ? "×" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="max-h-[calc(100svh-5.5rem)] overflow-y-auto border-t border-white/10 bg-[#05070c] md:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col px-4 py-3 sm:px-6">

            {/* Digital Infrastructure – collapsible */}
            <button
              type="button"
              aria-expanded={mobileSection === "infra"}
              onClick={() =>
                setMobileSection((s) => (s === "infra" ? null : "infra"))
              }
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-[15px] font-semibold text-white hover:bg-white/5"
            >
              {NAV.megaInfra.label}
              <span
                aria-hidden
                className="text-[12px] text-white/50 transition-transform duration-200"
                style={{
                  transform:
                    mobileSection === "infra"
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                }}
              >
                ▾
              </span>
            </button>
            {mobileSection === "infra" && (
              <div className="mb-1 ml-3 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                {NAV.megaInfra.links.map((link) => (
                  <a
                    key={link.title}
                    href={`/${link.href}`}
                    onClick={(e) => {
                      if (goToHash(link.href)) e.preventDefault();
                      setOpen(false);
                      setMobileSection(null);
                    }}
                    className="rounded-lg px-3 py-2.5 text-[14px] text-white/80 hover:bg-white/5 hover:text-white"
                  >
                    {link.title}
                  </a>
                ))}
              </div>
            )}

            {/* Infratech – collapsible */}
            <button
              type="button"
              aria-expanded={mobileSection === "infratech"}
              onClick={() =>
                setMobileSection((s) =>
                  s === "infratech" ? null : "infratech"
                )
              }
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-[15px] font-semibold text-white hover:bg-white/5"
            >
              {NAV.megaInfratech.label}
              <span
                aria-hidden
                className="text-[12px] text-white/50 transition-transform duration-200"
                style={{
                  transform:
                    mobileSection === "infratech"
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                }}
              >
                ▾
              </span>
            </button>
            {mobileSection === "infratech" && (
              <div className="mb-1 ml-3 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                {NAV.megaInfratech.links.map((link) => (
                  <a
                    key={link.title}
                    href={`/${link.href}`}
                    onClick={(e) => {
                      if (goToHash(link.href)) e.preventDefault();
                      setOpen(false);
                      setMobileSection(null);
                    }}
                    className="rounded-lg px-3 py-2.5 text-[14px] text-white/80 hover:bg-white/5 hover:text-white"
                  >
                    {link.title}
                  </a>
                ))}
              </div>
            )}

            {/* Top-level links */}
            {NAV.links.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => {
                  if (goToHash(link.href)) e.preventDefault();
                  setOpen(false);
                  setMobileSection(null);
                }}
                className="rounded-xl px-3 py-3 text-[15px] font-semibold text-white/90 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setMobileSection(null);
                req?.openRequest("call");
              }}
              className="mt-3 inline-flex h-11 items-center justify-center rounded-full px-4 text-[14px] font-semibold text-white [background-image:radial-gradient(97.54%_50.91%_at_50%_2.46%,#7B1B3D_0%,#EB1260_100%)]"
            >
              {UTIL.requestCall}
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

/** Matches fixed header + utility bar heights */
export function HeaderSpacer() {
  return (
    <div
      className="h-[5.5rem] shrink-0 sm:h-[6rem] lg:h-[6.75rem]"
      aria-hidden
    />
  );
}
