"use client";

import Image from "next/image";
import { useState } from "react";

const STEPS = [
  {
    id: "01",
    label: "Subscribers pay",
    toast: {
      title: "Payment received",
      body: "300 homes billed · KES 750k collected in Cashia.",
    },
    metrics: [
      { label: "Homes", value: "300" },
      { label: "Inflow", value: "750k" },
      { label: "Status", value: "Live" },
    ],
    chart: [42, 48, 45, 58, 62, 70, 68, 76],
  },
  {
    id: "02",
    label: "Cashia collects",
    toast: {
      title: "Wallet reconciled",
      body: "Cashia settled to WASP · same-day reconciliation.",
    },
    metrics: [
      { label: "Collected", value: "750k" },
      { label: "WASP", value: "Synced" },
      { label: "Lag", value: "0d" },
    ],
    chart: [38, 44, 52, 50, 61, 66, 72, 78],
  },
  {
    id: "03",
    label: "Repay at source",
    toast: {
      title: "Repayment deducted",
      body: "−KES 75k at source · KES 675k settled to you.",
    },
    metrics: [
      { label: "Facility", value: "720k" },
      { label: "Deducted", value: "75k" },
      { label: "To you", value: "675k" },
    ],
    chart: [55, 52, 58, 60, 63, 61, 67, 70],
  },
  {
    id: "04",
    label: "Network grows",
    toast: {
      title: "Capacity unlocked",
      body: "Working capital approved · associate onboarding started.",
    },
    metrics: [
      { label: "Limit", value: "720k" },
      { label: "Build", value: "Active" },
      { label: "Repay", value: "Auto" },
    ],
    chart: [40, 46, 51, 57, 64, 71, 78, 86],
  },
] as const;

const FAQS = [
  {
    q: "Why don’t I need collateral?",
    a: "Repayments come from recurring subscriber collections on WASP and Cashia, so no property is pledged. Facilities are sized to cash flow you already generate.",
  },
  {
    q: "How does repayment work?",
    a: "As subscribers pay through Cashia, a portion is deducted at source for the Mkash facility. The rest settles to your wallet automatically.",
  },
  {
    q: "What is WASP required for?",
    a: "WASP gives Siscom and Mkash a clean billing history. That data powers scoring, limits, and at-source repayment.",
  },
] as const;

function TabletScreen({ step }: { step: (typeof STEPS)[number] }) {
  const max = Math.max(...step.chart);
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[18px] bg-[#0c0d10] text-white">
      {/* Status bar */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2 text-[10px] text-white/45">
        <span>WASP · Cashflow</span>
        <span>Live</span>
      </div>

      {/* Toast notification like Superpower */}
      <div className="mx-3 rounded-2xl border border-white/10 bg-white/10 px-3 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-md">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-siscom text-[11px] font-bold">
            S
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-white">{step.toast.title}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/65">
              {step.toast.body}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 px-4">
        <p className="text-[11px] tracking-[0.08em] text-white/40 uppercase">
          Cashflow loop
        </p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-[22px] font-semibold tracking-tight">
          No collateral needed
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 px-3">
        {step.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-white/8 bg-white/5 px-2.5 py-2.5"
          >
            <p className="text-[10px] text-white/45">{m.label}</p>
            <p className="mt-1 text-[15px] font-semibold tracking-tight">{m.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-1 flex-col px-3 pb-3">
        <div className="flex flex-1 items-end gap-1.5 rounded-2xl border border-white/8 bg-white/[0.03] px-3 pt-6 pb-3">
          {step.chart.map((v, i) => (
            <div
              key={`${step.id}-${i}`}
              className="flex-1 rounded-t-md bg-gradient-to-t from-siscom/30 to-siscom"
              style={{ height: `${Math.max(18, (v / max) * 100)}%` }}
            />
          ))}
        </div>
        <p className="mt-2 text-center text-[10px] text-white/35">
          Collections · last 8 weeks
        </p>
      </div>
    </div>
  );
}

export function CashflowLoop() {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const step = STEPS[active];

  return (
    <section className="overflow-hidden border-b border-steel bg-[#f7f7f5]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16 lg:py-24">
        {/* Left copy — Superpower proportions */}
        <div className="relative z-10 min-w-0 lg:max-w-[460px]">
          <div className="flex max-w-[420px] flex-wrap gap-[6px]">
            {STEPS.map((item, i) => {
              const selected = i === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`inline-flex h-[37px] items-center gap-0 rounded-full py-[7px] pr-3.5 pl-[7px] text-[14px] font-normal tracking-tight transition ${
                    selected
                      ? "bg-white text-[#18181b] shadow-[inset_0_0_0_1px_rgba(24,24,27,0.08)]"
                      : "bg-white/62 text-[#18181b]/80 backdrop-blur-[12px] hover:bg-white/80"
                  }`}
                >
                  <span className="mr-2 inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#18181b]/[0.06] text-[11px] font-medium text-[#18181b]">
                    {item.id}
                  </span>
                  {item.label}
                </button>
              );
            })}
          </div>

          <h2 className="display-section mt-8 max-w-[14ch]">
            No collateral needed.
          </h2>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.45] font-normal text-[#18181b]/70">
            Your subscriber collections are your collateral. Bill on WASP,
            collect through Cashia, and repay at source as money lands.
          </p>

          <div className="mt-8 flex max-w-[450px] flex-col gap-[6px]">
            {FAQS.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q} className="overflow-hidden rounded-[8px]">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex min-h-[45px] w-full items-center justify-between gap-[15px] bg-[rgba(24,24,27,0.5)] py-[7px] pr-[7px] pl-[15px] text-left text-white backdrop-blur-[24px] transition hover:bg-[rgba(24,24,27,0.58)]"
                  >
                    <span className="text-[15px] leading-[1.5] font-normal">
                      {faq.q}
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-[18px] leading-none text-white/85">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open ? (
                    <div className="bg-[rgba(24,24,27,0.42)] px-[15px] pt-1 pb-3 backdrop-blur-[24px]">
                      <p className="max-w-[42ch] text-[13px] leading-[1.5] text-white/70">
                        {faq.a}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right — product scene with tablet (Superpower-style) */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="relative aspect-[5/6] max-h-[70vh] overflow-hidden rounded-[24px] sm:max-h-none sm:rounded-[32px]">
            <Image
              src="/brand/cashflow-bg.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="scale-105 object-cover object-center opacity-95"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,12,16,0.25)_0%,rgba(10,12,16,0.35)_50%,rgba(10,12,16,0.55)_100%)]" />

            {/* Tablet device */}
            <div className="absolute inset-x-[8%] top-[8%] bottom-[10%] sm:inset-x-[12%] sm:top-[9%] sm:bottom-[11%]">
              <div className="relative h-full rounded-[22px] bg-[#1a1b1f] p-[8px] shadow-[0_30px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/15 sm:rounded-[28px] sm:p-[10px]">
                <div className="absolute top-2.5 left-1/2 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-black/40 sm:top-3 sm:w-16" />
                <div className="h-full overflow-hidden rounded-[16px] bg-black sm:rounded-[20px]">
                  <TabletScreen step={step} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
