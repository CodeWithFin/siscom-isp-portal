import { Footer } from "@/components/Footer";
import { Header, HeaderSpacer } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { QuickStart } from "@/components/QuickStart";
import { GrowPaths } from "@/components/GrowPaths";
import { ApproachSplit } from "@/components/ApproachSplit";
import { PartnerCase } from "@/components/PartnerCase";
import { WaspSection } from "@/components/WaspSection";
import { InfratechGrid } from "@/components/InfratechGrid";
import { Events2027 } from "@/components/Events2027";
import { MkashCapital } from "@/components/MkashCapital";
import { HowItWorks } from "@/components/HowItWorks";
import { NewsCampaigns } from "@/components/NewsCampaigns";
import { Faq } from "@/components/Faq";
import { ContactHelp } from "@/components/ContactHelp";
import { CatalogueMarketplace } from "@/components/growth/CatalogueMarketplace";
import { GrowthShell } from "@/components/growth/GrowthShell";
import { HOW, INFRA } from "@/lib/site-content";

export default function HomePage() {
  return (
    <GrowthShell>
      <Header />
      <HeaderSpacer />

      <main className="flex-1 min-w-0 overflow-x-clip">
        <Hero />
        <QuickStart />
        <GrowPaths />
        <ApproachSplit />

        <section
          id="infrastructure"
          className="scroll-mt-20 border-b border-navy/20 bg-navy-deep lg:scroll-mt-24"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
            <p className="tech-label text-siscom">{INFRA.eyebrow}</p>
            <h2 className="display-section display-section-on-dark mt-3 max-w-[18ch]">{INFRA.title}</h2>
            <div className="mt-8 sm:mt-10">
              <CatalogueMarketplace />
            </div>
          </div>
        </section>

        <PartnerCase />
        <WaspSection />
        <InfratechGrid />
        <Events2027 />
        <MkashCapital />
        <HowItWorks steps={[...HOW.steps]} />
        <NewsCampaigns />
        <Faq />
        <ContactHelp />
      </main>

      <Footer />
    </GrowthShell>
  );
}
