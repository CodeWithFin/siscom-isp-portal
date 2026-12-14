"use client";

import { useState } from "react";
import { FAQ } from "@/lib/site-content";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-steel bg-cloud lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="tech-label text-siscom">{FAQ.eyebrow}</p>
            <h2 className="display-section mt-3">{FAQ.title}</h2>
            <p className="mt-4 text-[14px] leading-[1.5] text-slate">{FAQ.lede}</p>
          </div>
          <div className="divide-y divide-steel border-t border-steel">
            {FAQ.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-[14px] font-medium text-ink transition hover:text-siscom sm:text-[15px]"
                  >
                    <span>{item.q}</span>
                    <span className="shrink-0 text-[16px] text-slate">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? (
                    <p className="pb-4 text-[13px] leading-[1.5] text-slate sm:text-[14px]">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
