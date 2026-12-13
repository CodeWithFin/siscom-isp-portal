import { GROW } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";

export function GrowPaths() {
  return (
    <section
      id="grow"
      className="scroll-mt-20 border-b border-steel bg-cloud lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="tech-label text-slate">{GROW.eyebrow}</p>
        <h2 className="display-section mt-3 max-w-[22ch]">{GROW.title}</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.5] text-slate">
          {GROW.lede}
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:items-stretch">
          {GROW.cards.map((card, i) => (
            <article
              key={card.title}
              className="group flex h-full flex-col rounded-3xl border border-steel bg-paper p-5 shadow-[var(--shadow-technical-card)] transition hover:border-siscom/30 sm:p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cloud font-[family-name:var(--font-mono)] text-[11px] font-semibold text-siscom transition group-hover:bg-[#F8E8F0]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-tight text-ink sm:text-[18px]">
                {card.title}
              </h3>
              <p className="mt-2 flex-1 text-[14px] leading-[1.5] text-slate">
                {card.body}
              </p>
              <div className="mt-auto pt-5">
                <Button
                  href={card.href}
                  variant="outline"
                  className="!min-h-10 !px-4 !text-[13px]"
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
