import Image from "next/image";

type Step = {
  n: string;
  t: string;
  d: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  overlay: "choose" | "configure" | "score" | "grow";
};

function OverlayChoose() {
  return (
    <div className="absolute right-3 bottom-3 left-3 sm:right-4 sm:bottom-4 sm:left-4">
      <div className="rounded-2xl border border-white/15 bg-black/55 px-3.5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-md">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-siscom/90 text-white">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <div>
              <p className="text-[13px] font-semibold text-white">Added to plan</p>
              <p className="mt-0.5 text-[11px] leading-snug text-white/70">
                Fibre · poles · nodes
              </p>
            </div>
          </div>
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/90 text-ink">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 12.5 9.5 17 19 7.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function OverlayConfigure() {
  return (
    <div className="absolute right-3 bottom-3 left-3 sm:right-4 sm:bottom-4 sm:left-4">
      <div className="rounded-2xl border border-white/15 bg-black/55 px-3.5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-md">
        <p className="text-[10px] font-semibold tracking-[0.08em] text-white/75 uppercase">
          Configure
        </p>
        <ul className="mt-2 space-y-2">
          {[
            ["Fibre drops", "1,200 m"],
            ["CPE kits", "80"],
            ["Indicative total", "KES 2.4M"],
          ].map(([title, meta]) => (
            <li key={title} className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-white">{title}</span>
              <span className="text-[11px] text-white/65">{meta}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function OverlayScore() {
  return (
    <div className="absolute right-3 bottom-3 left-3 sm:right-4 sm:bottom-4 sm:left-4">
      <div className="rounded-2xl border border-white/15 bg-black/55 px-3.5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-md">
        <p className="text-[10px] font-semibold tracking-[0.08em] text-white/75 uppercase">
          Top signals
        </p>
        <ul className="mt-2 space-y-2">
          {[
            ["M-Pesa inflow", "Stable 6 mo"],
            ["WASP billing", "Ready"],
            ["Indicative limit", "KES 720k"],
          ].map(([title, meta]) => (
            <li key={title} className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-white">{title}</span>
              <span className="text-[11px] text-white/65">{meta}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function OverlayGrow() {
  return (
    <div className="absolute right-3 bottom-3 left-3 sm:right-4 sm:bottom-4 sm:left-4">
      <div className="rounded-2xl border border-white/15 bg-black/55 px-3.5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-md">
        <p className="text-[10px] font-semibold tracking-[0.08em] text-white/75 uppercase">
          Growth
        </p>
        <ul className="mt-2 space-y-2">
          {[
            ["Onboarding", "Complete"],
            ["WASP billing", "Live"],
            ["Repayments", "At source"],
          ].map(([title, meta]) => (
            <li key={title} className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-white">{title}</span>
              <span className="text-[11px] text-white/65">{meta}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StepOverlay({ kind }: { kind: Step["overlay"] }) {
  if (kind === "choose") return <OverlayChoose />;
  if (kind === "configure") return <OverlayConfigure />;
  if (kind === "score") return <OverlayScore />;
  return <OverlayGrow />;
}

const DEFAULT_STEPS: Step[] = [
  {
    n: "1",
    t: "Choose",
    d: "Add infrastructure to your cart, or bring us a new zone to partner on.",
    image: "/brand/how-choose-v2.jpg",
    imageAlt: "Utility pole with aerial fibre and power lines",
    objectPosition: "50% 35%",
    overlay: "choose",
  },
  {
    n: "2",
    t: "Configure",
    d: "Tell us quantities, sites and capacity, and pick lease or lease to own over 12 to 36 months.",
    image: "/brand/how-configure-v2.jpg",
    imageAlt: "Network rack being configured with ethernet links",
    objectPosition: "50% 40%",
    overlay: "configure",
  },
  {
    n: "3",
    t: "Request a call",
    d: "A SISCOM associate calls you, confirms your sites and sends a written quote.",
    image: "/brand/how-score-v2.jpg",
    imageAlt: "Digital payment card and laptop for cash-flow scoring",
    objectPosition: "50% 45%",
    overlay: "score",
  },
  {
    n: "4",
    t: "Go live",
    d: "We deploy, you bill on WASP, and you pay your lease monthly.",
    image: "/brand/how-grow-v2.jpg",
    imageAlt: "Telecommunications towers against a dusk sky",
    objectPosition: "50% 40%",
    overlay: "grow",
  },
];

type StepInput = {
  n: string;
  t: string;
  d: string;
  icon?: Step["overlay"];
};

export function HowItWorks({ steps }: { steps?: StepInput[] }) {
  const incoming: StepInput[] = steps ?? DEFAULT_STEPS.map((s) => ({
    n: s.n,
    t: s.t,
    d: s.d,
    icon: s.overlay,
  }));

  const resolved: Step[] = incoming.map((step, i) => {
    const fallback = DEFAULT_STEPS[i] ?? DEFAULT_STEPS[0];
    return {
      ...fallback,
      n: String(Number.parseInt(step.n, 10) || i + 1),
      t: step.t,
      d: step.d,
      overlay: step.icon ?? fallback.overlay,
    };
  });

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-navy/20 bg-navy-deep lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="tech-label text-siscom">How it works</p>
          <h2 className="display-section display-section-on-dark mt-3">
            From cart to live network in four steps.
          </h2>
          <p className="mt-3 max-w-[48ch] text-[15px] leading-[1.5] text-white/80 sm:text-[16px]">
            No land title needed. You lease what you use and pay monthly.
          </p>
        </div>

        <ol className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {resolved.map((step) => (
            <li key={step.n} className="min-w-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-cloud">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  style={{
                    objectPosition: step.objectPosition ?? "50% 50%",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />

                <span className="absolute top-3 left-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-md bg-black/35 text-[14px] font-semibold text-white backdrop-blur-sm">
                  {step.n}
                </span>

                <StepOverlay kind={step.overlay} />
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-display)] text-[18px] font-semibold tracking-tight text-paper">
                {step.t}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.45] text-white/75">
                {step.d}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
