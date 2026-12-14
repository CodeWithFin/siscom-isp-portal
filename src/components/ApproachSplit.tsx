"use client";

import { APPROACH } from "@/lib/site-content";
import { useGrowthCartOptional } from "@/lib/growth-cart";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

export function ApproachSplit() {
  const cart = useGrowthCartOptional();
  const req = useRequestOptional();

  return (
    <section
      id="approach"
      className="scroll-mt-20 border-b border-indigo/20 bg-[#f4f0ff] lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="tech-label text-siscom">{APPROACH.eyebrow}</p>
        <h2 className="display-section mt-3 max-w-[20ch]">{APPROACH.title}</h2>

        <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:items-stretch">
          <div className="flex h-full flex-col rounded-3xl border border-indigo/20 bg-white p-5 shadow-[0_4px_24px_rgba(17,18,124,0.08)] sm:p-7">
            <p className="tech-label text-siscom">{APPROACH.lease.label}</p>
            <h3 className="mt-2 text-[20px] font-semibold text-ink sm:text-[22px]">
              {APPROACH.lease.title}
            </h3>
            <p className="mt-1 text-[14px] font-medium text-slate">
              {APPROACH.lease.meta}
            </p>
            <p className="mt-3 text-[14px] leading-[1.5] text-slate">
              {APPROACH.lease.body}
            </p>
            <ul className="mt-4 space-y-1.5 text-[13px] text-ink">
              {APPROACH.lease.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-siscom">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <Button
                type="button"
                variant="primary"
                onClick={() => scrollToHash("#infrastructure")}
              >
                {APPROACH.lease.primary}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => cart?.openCheckout()}
              >
                {APPROACH.lease.secondary}
              </Button>
            </div>
          </div>

          <div className="flex h-full flex-col rounded-3xl border border-indigo/20 bg-white p-5 shadow-[0_4px_24px_rgba(17,18,124,0.08)] sm:p-7">
            <p className="tech-label text-siscom">{APPROACH.partner.label}</p>
            <h3 className="mt-2 text-[20px] font-semibold text-ink sm:text-[22px]">
              {APPROACH.partner.title}
            </h3>
            <p className="mt-1 text-[14px] font-medium text-slate">
              {APPROACH.partner.meta}
            </p>
            <p className="mt-3 text-[14px] leading-[1.5] text-slate">
              {APPROACH.partner.body}
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <Button
                type="button"
                variant="primary"
                onClick={() => req?.openRequest("partner")}
              >
                {APPROACH.partner.primary}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => scrollToHash("#partner")}
              >
                {APPROACH.partner.secondary}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
