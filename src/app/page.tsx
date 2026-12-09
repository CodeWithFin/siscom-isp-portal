import { AnnouncementStrip } from "@/components/AnnouncementStrip";
import { Footer } from "@/components/Footer";
import { Header, HeaderSpacer } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CashflowLoop } from "@/components/CashflowLoop";
import { HowItWorks } from "@/components/HowItWorks";
import { CatalogueMarketplace } from "@/components/growth/CatalogueMarketplace";
import { FinanceCards } from "@/components/growth/FinanceCards";
import { GrowthShell } from "@/components/growth/GrowthShell";

const STEPS = [
  {
    n: "1",
    t: "Choose",
    d: "Add infrastructure to your plan, or go straight to working-capital scoring.",
    icon: "choose" as const,
  },
  {
    n: "2",
    t: "Configure",
    d: "Tell us quantities, sites and capacity. Pay upfront or lease over 12–36 months.",
    icon: "configure" as const,
  },
  {
    n: "3",
    t: "Get scored",
    d: "Share billing and M-Pesa data with Mkash, our licensed credit partner, for a limit.",
    icon: "score" as const,
  },
  {
    n: "4",
    t: "Grow",
    d: "A Siscom associate completes onboarding. You build, bill on WASP, and repay automatically.",
    icon: "grow" as const,
  },
];

const WASP = [
  {
    title: "Subscribers and plans",
    body: "PPPoE, hotspot, vouchers and speed tiers in one place.",
  },
  {
    title: "Cashia collections",
    body: "Gateway and wallet payments, auto-reconciled as they land.",
  },
  {
    title: "Reminders and suspensions",
    body: "Fewer missed payments and less churn across your base.",
  },
  {
    title: "Credit profile",
    body: "Your billing data builds a stronger financing limit over time.",
  },
];

export default function HomePage() {
  return (
    <GrowthShell>
      <Header />
      <HeaderSpacer />

      <main className="flex-1 min-w-0 overflow-x-clip">
        <Hero />

        <AnnouncementStrip />

        <CashflowLoop />

        <HowItWorks steps={STEPS} />

        {/* Infrastructure marketplace */}
        <section
          id="infrastructure"
          className="scroll-mt-20 border-b border-steel bg-[#f7f7f5] lg:scroll-mt-24"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
            <p className="tech-label text-slate">INFRASTRUCTURE MARKETPLACE</p>
            <h2 className="display-section mt-3 max-w-[18ch]">
              Everything your network runs on.
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.45] text-[#18181b]/65 sm:text-[16px]">
              Browse colocation, fibre, poles, nodes, IP space, upstream
              capacity and CPE—financed by SISCOM Capital. Configure what you
              need, add it to your plan, and apply in one checkout.
            </p>

            <div className="mt-8 sm:mt-10">
              <CatalogueMarketplace />
            </div>
          </div>
        </section>

        {/* Financing pillars — Anthropic-style announcement cards */}
        <section
          id="financing"
          className="scroll-mt-20 border-b border-steel bg-paper lg:scroll-mt-24"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
            <p className="tech-label text-slate">FINANCING</p>
            <h2 className="display-section mt-3 max-w-[16ch]">
              Three ways to fund your growth.
            </h2>
            <p className="mt-5 max-w-2xl text-[14px] leading-[1.5] font-medium text-slate">
              Loans provided with Mkash, a CBK-licensed digital credit provider.
              Limits are indicative and subject to approval.
            </p>

            <FinanceCards />
          </div>
        </section>

        {/* WASP */}
        <section
          id="wasp"
          className="scroll-mt-20 border-b border-steel bg-navy-mid text-paper lg:scroll-mt-24"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
            <p className="tech-label text-white/50">WASP · BUILT BY SISCOM</p>
            <h2 className="display-section display-section-on-dark mt-3 max-w-[16ch]">
              Billing built for small ISPs.
            </h2>
            <p className="mt-5 max-w-2xl text-[14px] leading-[1.5] font-medium text-white/70">
              Subscribers, plans, hotspot and PPPoE, invoices and reminders—
              integrated with Cashia so every payment is recorded the moment it
              lands. WASP is required for financing, because your billing data
              is what earns you a bigger limit.
            </p>
            <p className="mt-4 text-[14px] font-semibold text-siscom-pay">
              KES 10 per active subscriber per month
            </p>

            <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
              {WASP.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-5"
                >
                  <h3 className="text-[15px] font-semibold text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.45] text-white/65">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section id="trust" className="border-t border-steel bg-cloud">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="display-section max-w-3xl">
              Security designed for ODPC-minded operators.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "256-bit Encryption",
                  body: "Statement uploads travel over HTTPS and are processed only in RAM.",
                },
                {
                  title: "24-Hour Auto-Purge",
                  body: "Unsubmitted qualification checks expire and are deleted automatically.",
                },
                {
                  title: "ODPC Compliant",
                  body: "Explicit consent and data minimization for Kenya Data Protection Act (2019).",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-steel bg-paper p-5 shadow-[var(--shadow-technical-card)]"
                >
                  <span className="mb-3 inline-flex h-3 w-3 rounded-full bg-siscom" />
                  <h3 className="text-[16px] font-semibold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.45] text-slate">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </GrowthShell>
  );
}
