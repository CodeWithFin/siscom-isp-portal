"use client";

import { useState } from "react";
import { SiscomLogo } from "./SiscomLogo";
import { FOOTER, PRIVACY_NOTICE, WEBSITE_TERMS } from "@/lib/site-content";

function LegalDialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/50"
      role="dialog"
      aria-modal="true"
    >
      <div className="mx-auto flex min-h-full max-w-2xl items-start px-4 py-10">
        <div className="w-full rounded-3xl border border-steel bg-paper p-6 shadow-[var(--shadow-graphite-card)] sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-[20px] font-semibold text-ink">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-steel text-[18px]"
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <div className="mt-4 space-y-4 text-[13px] leading-[1.55] text-slate">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <SiscomLogo variant="footer" className="!h-7 opacity-90" />
            <p className="mt-3 text-[13px] font-semibold text-white">
              {FOOTER.company}
            </p>
            <p className="mt-1 text-[13px] text-white/50">{FOOTER.address}</p>
          </div>
          {FOOTER.columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold text-white">{col.title}</h4>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href.startsWith("#") ? `/${link.href}` : link.href}
                      className="text-[13px] text-white/50 hover:text-siscom"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-4xl text-[12px] leading-[1.5] text-white/35">
          {FOOTER.disclaimer}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-white/40">
          <button
            type="button"
            className="font-medium hover:text-siscom"
            onClick={() => setLegal("privacy")}
          >
            {FOOTER.privacy}
          </button>
          <span>·</span>
          <button
            type="button"
            className="font-medium hover:text-siscom"
            onClick={() => setLegal("terms")}
          >
            {FOOTER.terms}
          </button>
          <span>·</span>
          <span>
            © {new Date().getFullYear()} SISCOM Technology Limited
          </span>
        </div>
      </div>

      {legal === "privacy" ? (
        <LegalDialog title="Privacy notice" onClose={() => setLegal(null)}>
          <p>{PRIVACY_NOTICE.intro}</p>
          {PRIVACY_NOTICE.sections.map((s) => (
            <div key={s.title}>
              <h3 className="font-semibold text-ink">{s.title}</h3>
              {"bullets" in s && s.bullets ? (
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2">{"body" in s ? s.body : null}</p>
              )}
            </div>
          ))}
        </LegalDialog>
      ) : null}

      {legal === "terms" ? (
        <LegalDialog title="Website terms" onClose={() => setLegal(null)}>
          <p>{WEBSITE_TERMS.intro}</p>
          {WEBSITE_TERMS.sections.map((s) => (
            <div key={s.title}>
              <h3 className="font-semibold text-ink">{s.title}</h3>
              <p className="mt-2">{s.body}</p>
            </div>
          ))}
        </LegalDialog>
      ) : null}
    </footer>
  );
}
