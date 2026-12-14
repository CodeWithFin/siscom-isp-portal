"use client";

import { EVENTS_2027 } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

export function Events2027() {
  const req = useRequestOptional();

  return (
    <section
      id="events"
      className="scroll-mt-20 border-b border-navy/20 bg-navy-mid lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="tech-label text-siscom">{EVENTS_2027.eyebrow}</p>
        <h2 className="display-section display-section-on-dark mt-3 max-w-[20ch]">
          {EVENTS_2027.title}
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.5] text-white/80">
          {EVENTS_2027.lede}
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {EVENTS_2027.items.map((ev) => {
            const label = `${ev.m} 2027: ${ev.place}`;
            return (
              <article
                key={ev.m}
                className={`rounded-xl border p-3 ${
                  ev.on
                    ? "border-siscom/50 bg-siscom/10"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-siscom">
                  {ev.m} 2027
                </p>
                <h3 className="mt-2 text-[15px] font-semibold text-paper">
                  SISCOM ISP meetup
                </h3>
                <p className="mt-1 text-[13px] text-white/70">{ev.place}</p>
                <p className="text-[12px] text-white/65">{ev.when}</p>
                <p className="mt-1 text-[12px] font-medium text-white/65">
                  {ev.status}
                </p>
                <div className="mt-3">
                  <Button
                    type="button"
                    variant={ev.on ? "primary" : "outline"}
                    className="!min-h-9 !px-3.5 !text-[12px]"
                    onClick={() => req?.openRequest("event", label)}
                  >
                    {ev.on ? "Reserve a seat" : "Get notified"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
