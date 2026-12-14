import { NEWS } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";

export function NewsCampaigns() {
  return (
    <section
      id="news"
      className="scroll-mt-20 border-b border-navy/20 bg-navy-mid lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="tech-label text-siscom">{NEWS.eyebrow}</p>
        <h2 className="display-section display-section-on-dark mt-3 max-w-[18ch]">{NEWS.title}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3 md:items-stretch">
          {NEWS.items.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:p-5"
            >
              <p className="tech-label text-siscom">{item.tag}</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[17px] font-semibold leading-snug tracking-tight text-paper sm:text-[18px]">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-[1.5] text-white/75">
                {item.body}
              </p>
              <div className="mt-auto pt-5">
                <Button
                  href={item.href}
                  variant="outline"
                  className="!min-h-10 !px-4 !text-[13px]"
                >
                  {item.cta.replace(/\s*→\s*$/, "")}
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
