import Link from "next/link";
import { MKASH } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";

export function MkashCapital() {
  return (
    <section
      id="mkash"
      className="scroll-mt-20 border-b border-indigo/20 bg-[#f4f0ff] lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid gap-6 rounded-3xl border border-indigo/20 bg-white p-5 shadow-[0_4px_24px_rgba(17,18,124,0.10)] sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div>
            <p className="tech-label text-siscom">{MKASH.eyebrow}</p>
            <h2 className="display-section mt-3 max-w-[18ch]">{MKASH.title}</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.5] text-slate">
              {MKASH.body}
            </p>
            <div className="mt-6">
              <Button href="/check" variant="primary">
                {MKASH.cta}
              </Button>
            </div>
          </div>
          <aside
            className="rounded-2xl border border-indigo/15 bg-[#f0ecff] p-5"
            role="note"
          >
            <p className="text-[13px] font-semibold text-ink">
              {MKASH.disclaimerTitle}
            </p>
            <p className="mt-2 text-[13px] leading-[1.5] text-slate">
              {MKASH.disclaimer}
            </p>
            <p className="mt-3 text-[12px] text-slate">
              Continue at{" "}
              <Link href="/check" className="font-semibold text-siscom underline">
                /check
              </Link>
              .
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
