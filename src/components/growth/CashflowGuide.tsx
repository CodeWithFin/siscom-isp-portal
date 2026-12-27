"use client";

import { useState } from "react";

const LOOP_STEPS = [
  {
    id: "01",
    title: "Subscribers pay",
    note: "Monthly plans billed on ISPHub.",
  },
  {
    id: "02",
    title: "Cashia collects",
    note: "Payments auto-reconcile as they land.",
  },
  {
    id: "03",
    title: "Repay at source",
    note: "Facility share deducted automatically.",
  },
  {
    id: "04",
    title: "Network grows",
    note: "Stronger billing history raises your limit.",
  },
] as const;

const FAQS = [
  {
    q: "What is the collateral?",
    a: "Your collateral is recurring subscriber collections on ISPHub and Cashia. Facilities are sized to the cash flow you already generate.",
  },
  {
    q: "How does repayment work?",
    a: "As subscribers pay through Cashia, a portion is deducted at source for the Mkash facility. The rest settles to your wallet automatically.",
  },
  {
    q: "What is ISPHub required for?",
    a: "ISPHub gives Siscom and Mkash a clean billing history. That data powers scoring, limits, and at-source repayment.",
  },
] as const;

export function CashflowGuide() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="mt-6 rounded-3xl border border-steel bg-paper p-5 sm:p-7">
      <p className="tech-label text-slate">HOW REPAYMENT WORKS</p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-[20px] font-semibold tracking-tight text-ink sm:text-[22px]">
        Your collateral is your subscriber cashflow.
      </h2>
      <p className="mt-1.5 max-w-2xl text-[13.5px] leading-[1.5] text-slate">
        Bill on ISPHub, collect through Cashia, and repay at source as money
        lands. Your collections secure the facility.
      </p>

      <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {LOOP_STEPS.map((step) => (
          <li
            key={step.id}
            className="rounded-2xl border border-steel/80 bg-cloud px-3.5 py-3"
          >
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-siscom">
              {step.id}
            </span>
            <p className="mt-1 text-[13px] font-semibold text-ink">
              {step.title}
            </p>
            <p className="mt-0.5 text-[12px] leading-snug text-slate">
              {step.note}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-5 divide-y divide-steel/80 border-t border-steel/80">
        {FAQS.map((faq, i) => {
          const open = openFaq === i;
          return (
            <div key={faq.q}>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenFaq(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-3 text-left text-[13.5px] font-medium text-ink transition hover:text-siscom"
              >
                <span>{faq.q}</span>
                <span className="shrink-0 text-[16px] leading-none text-slate">
                  {open ? "−" : "+"}
                </span>
              </button>
              {open ? (
                <p className="pb-3 text-[13px] leading-[1.5] text-slate">
                  {faq.a}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
