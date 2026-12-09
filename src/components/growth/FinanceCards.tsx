"use client";

import { useGrowthCart } from "@/lib/growth-cart";
import { Button } from "@/components/ui/Button";

type FinanceItem = {
  n: string;
  eyebrow: string;
  title: string;
  meta: string;
  body: string;
  rows: { label: string; value: string; hint?: "link" | "doc" }[];
  cta: { kind: "infra" | "billing" | "wc"; label: string };
};

const ITEMS: FinanceItem[] = [
  {
    n: "01",
    eyebrow: "Access infrastructure",
    title: "Finance your last mile",
    meta: "Lease 12–36 months",
    body: "Fibre drops, CPEs, 5G radios, nodes and poles. The equipment itself is the collateral that secures the lease.",
    rows: [
      { label: "Financed by", value: "SISCOM Capital", hint: "link" },
      { label: "Collateral", value: "Equipment", hint: "doc" },
    ],
    cta: { kind: "infra", label: "Browse infrastructure" },
  },
  {
    n: "02",
    eyebrow: "Billing finance",
    title: "Advance on your subscriber billing",
    meta: "Up to ~1× monthly billing",
    body: "Unlock cash against the recurring bills you run on WASP, including WASP setup and migration.",
    rows: [
      { label: "Requires", value: "WASP billing", hint: "link" },
      { label: "Collections", value: "Cashia", hint: "doc" },
    ],
    cta: { kind: "billing", label: "Apply for billing finance" },
  },
  {
    n: "03",
    eyebrow: "Working capital",
    title: "Get scored in minutes",
    meta: "KES 100,000 – 10,000,000",
    body: "Upload 6 months of M-Pesa statements. We score your cash flow and show the business loan you qualify for.",
    rows: [
      { label: "Scored on", value: "M-Pesa flow", hint: "link" },
      { label: "Collateral", value: "Cash flow", hint: "doc" },
    ],
    cta: { kind: "wc", label: "Check what you qualify for" },
  },
];

function CardIcon() {
  return (
    <span
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-steel text-slate"
      aria-hidden
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="3.5" cy="7" r="1.15" fill="currentColor" />
        <circle cx="7" cy="7" r="1.15" fill="currentColor" />
        <circle cx="10.5" cy="7" r="1.15" fill="currentColor" />
      </svg>
    </span>
  );
}

function RowArrow({ kind }: { kind?: "link" | "doc" }) {
  if (kind === "doc") {
    return (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
        <path
          d="M6 2.5v7M6 9.5 3.5 7M6 9.5 8.5 7"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M4.5 2.5 8 6l-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FinanceCardCta({
  kind,
  label,
  primary,
}: {
  kind: FinanceItem["cta"]["kind"];
  label: string;
  primary?: boolean;
}) {
  const { openCheckout } = useGrowthCart();

  if (kind === "wc") {
    return (
      <Button
        href="/check"
        variant={primary ? "primary" : "outline"}
        arrow={primary}
        className="mt-4 w-full"
      >
        {label}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant={primary ? "primary" : "outline"}
      arrow={primary}
      className="mt-4 w-full"
      onClick={() => {
        if (kind === "billing") {
          openCheckout({ billing: true });
          return;
        }
        document
          .getElementById("infrastructure")
          ?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      {label}
    </Button>
  );
}

export function FinanceCards() {
  return (
    <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-3">
      {ITEMS.map((item) => (
        <article
          key={item.n}
          className="flex min-h-[420px] flex-col rounded-2xl border border-steel bg-cloud p-5 shadow-[var(--shadow-technical-card)] sm:min-h-[460px] sm:p-6"
        >
          <div className="flex items-center gap-3">
            <CardIcon />
            <p className="tech-label min-w-0 flex-1 truncate text-center text-slate">
              {item.n} · {item.eyebrow}
            </p>
            <p className="shrink-0 text-[12px] font-medium text-siscom">
              {item.meta}
            </p>
          </div>

          <h3 className="mt-6 text-[18px] font-semibold text-ink sm:mt-7 sm:text-[20px]">
            {item.title}
          </h3>
          <p className="mt-3 text-[14px] leading-[1.45] text-slate">
            {item.body}
          </p>

          <div className="mt-auto pt-8">
            <ul>
              {item.rows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-center justify-between gap-3 border-t border-steel py-3.5"
                >
                  <span className="text-[13px] font-medium text-slate">
                    {row.label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-medium text-ink">
                    {row.value}
                    <RowArrow kind={row.hint} />
                  </span>
                </li>
              ))}
            </ul>

            <FinanceCardCta
              kind={item.cta.kind}
              label={item.cta.label}
              primary={item.n === "03"}
            />
          </div>
        </article>
      ))}
    </div>
  );
}
