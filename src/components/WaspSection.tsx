"use client";

import { WASP } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

export function WaspSection() {
  const req = useRequestOptional();

  return (
    <section
      id="wasp"
      className="scroll-mt-20 border-b border-steel bg-navy-mid text-paper lg:scroll-mt-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center lg:py-20">
        <div>
          <p className="tech-label text-white/50">{WASP.eyebrow}</p>
          <h2 className="display-section display-section-on-dark mt-3 max-w-[16ch]">
            {WASP.title}
          </h2>
          <p className="mt-5 max-w-xl text-[14px] leading-[1.5] font-medium text-white/70">
            {WASP.body}
          </p>
          <p className="mt-5 font-[family-name:var(--font-display)] text-[28px] font-semibold text-siscom-pay sm:text-[36px]">
            {WASP.price}
          </p>
          <p className="mt-2 text-[13px] leading-[1.5] text-white/65">
            {WASP.afterTrial}
          </p>
          <div className="mt-6">
            <Button
              type="button"
              variant="primary"
              onClick={() => req?.openRequest("demo")}
            >
              {WASP.cta}
            </Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {WASP.tiles.map((tile) => (
            <div
              key={tile.title}
              className="rounded-xl border border-white/15 bg-white/5 p-4"
            >
              <h3 className="text-[13px] font-semibold text-paper">
                {tile.title}
              </h3>
              <p className="mt-1.5 text-[12px] leading-[1.45] text-white/65">
                {tile.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
