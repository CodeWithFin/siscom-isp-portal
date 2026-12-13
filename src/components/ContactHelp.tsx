"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

export function ContactHelp() {
  const req = useRequestOptional();
  const [active, setActive] = useState<string | null>(null);
  const topic = CONTACT.topics.find((t) => t.id === active) ?? null;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-steel bg-cloud lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="tech-label text-slate">{CONTACT.eyebrow}</p>
        <h2 className="display-section mt-3">{CONTACT.title}</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.5] text-slate">
          {CONTACT.lede}
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:items-stretch lg:gap-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {CONTACT.topics.map((t, i) => {
              const selected = active === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(t.id)}
                  className={`group flex min-h-[4.5rem] items-center gap-3 rounded-2xl border px-4 py-4 text-left shadow-[var(--shadow-technical-card)] transition ${
                    selected
                      ? "border-siscom bg-[#F8E8F0] ring-1 ring-siscom/20"
                      : "border-steel bg-paper hover:border-siscom/35 hover:bg-[#F8E8F0]/40"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-mono)] text-[11px] font-semibold transition ${
                      selected
                        ? "bg-siscom text-white"
                        : "bg-cloud text-slate group-hover:bg-siscom/10 group-hover:text-siscom"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[14px] font-semibold leading-snug text-ink sm:text-[15px]">
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex min-h-[14rem] flex-col rounded-3xl border border-steel bg-paper p-5 shadow-[var(--shadow-technical-card)] sm:p-7">
            {topic ? (
              <>
                <p className="tech-label text-siscom">Next step</p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-[20px] font-semibold tracking-tight text-ink sm:text-[22px]">
                  {topic.label}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-[1.5] text-slate">
                  {topic.hint}
                </p>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {"request" in topic && topic.request ? (
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => req?.openRequest(topic.request!)}
                    >
                      Continue
                      <span aria-hidden className="ml-1">
                        →
                      </span>
                    </Button>
                  ) : topic.href ? (
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => scrollToHash(topic.href!)}
                    >
                      Continue
                      <span aria-hidden className="ml-1">
                        →
                      </span>
                    </Button>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col justify-center">
                <p className="tech-label text-slate">Waiting for a topic</p>
                <p className="mt-3 max-w-[32ch] text-[15px] leading-[1.5] text-slate">
                  Pick a topic on the left and we&apos;ll show you exactly where
                  to go.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
