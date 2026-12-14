import { GROW } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";

export function GrowPaths() {
  return (
    <section
      id="grow"
      className="scroll-mt-20 border-b border-navy/20 bg-navy-mid lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="tech-label text-siscom">{GROW.eyebrow}</p>
        <h2 className="display-section display-section-on-dark mt-3 max-w-[22ch]">{GROW.title}</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.5] text-white/80">
          {GROW.lede}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:items-stretch">
          {GROW.cards.map((card, i) => (
            <article
              key={card.title}
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_2px_16px_rgba(0,0,0,0.3)] transition hover:border-siscom/40 hover:bg-white/8 sm:p-5"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-siscom/20 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-siscom transition group-hover:bg-siscom/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight text-paper sm:text-[16px]">
                {card.title}
              </h3>
              <p className="mt-1.5 flex-1 text-[13px] leading-[1.5] text-white/75">
                {card.body}
              </p>
              <div className="mt-auto pt-4">
                <Button
                  href={card.href}
                  variant="outlineLight"
                  className="!min-h-8 !px-3 !text-[12px] !border-[#EB1260] !text-[#EB1260]"
                >
                  {card.cta.replace(/\s*→\s*$/, "")}
                  <span aria-hidden className="ml-1">
                    →
                  </span>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
