"use client";

import { INFRATECH } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

export function InfratechGrid() {
  const req = useRequestOptional();

  return (
    <section
      id="infratech"
      className="scroll-mt-20 border-b border-indigo/20 bg-[#f4f0ff] lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="tech-label text-siscom">{INFRATECH.eyebrow}</p>
        <h2 className="display-section mt-3 max-w-[18ch]">{INFRATECH.title}</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.5] text-indigo/70">
          {INFRATECH.lede}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INFRATECH.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-xl border border-indigo/20 bg-white p-4 shadow-[0_4px_24px_rgba(17,18,124,0.08)]"
            >
              <h3 className="text-[14px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 flex-1 text-[12px] leading-[1.45] text-slate">
                {item.body}
              </p>
              <div className="mt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="!min-h-10 !px-4 !text-[13px]"
                  onClick={() =>
                    req?.openRequest(item.request, item.preset || undefined)
                  }
                >
                  {item.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
