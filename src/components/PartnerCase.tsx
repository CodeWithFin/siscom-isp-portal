"use client";

import { PARTNER_CASE } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

export function PartnerCase() {
  const req = useRequestOptional();

  return (
    <section
      id="partner"
      className="scroll-mt-20 border-b border-navy/20 bg-navy-deep lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#05070c] text-white lg:grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="text-[13px] font-bold text-siscom">{PARTNER_CASE.label}</p>
            <h3 className="mt-3 font-[family-name:var(--font-display)] text-[24px] font-semibold leading-tight tracking-tight sm:text-[32px]">
              {PARTNER_CASE.title}
            </h3>
            <p className="mt-3 max-w-xl text-[14px] leading-[1.5] text-white/70">
              {PARTNER_CASE.body}
            </p>
            <div className="mt-6">
              <Button
                type="button"
                variant="primary"
                onClick={() => req?.openRequest("partner")}
              >
                {PARTNER_CASE.cta}
              </Button>
            </div>
          </div>
          <div className="grid gap-4 border-t border-white/10 bg-[#0b0f2a] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            {PARTNER_CASE.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-[13px] text-white/55">{stat.label}</p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-[20px] font-semibold text-white sm:text-[24px]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
