import { GrowPaths } from "@/components/site/GrowPaths";
import { PartnerLogos } from "@/components/site/PartnerLogos";
import { IspHubBilling } from "@/components/site/IspHubBilling";
import { Capital } from "@/components/site/Capital";
import { Portfolio } from "@/components/site/Portfolio";
import { Hero } from "@/components/site/Hero";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ApproachSplit } from "@/components/ApproachSplit";
import { InfratechGrid } from "@/components/InfratechGrid";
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

      <main className="isp flex-1">
        <Hero />
        <Portfolio />
        <Capital />
        <IspHubBilling />
        <PartnerLogos />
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

        <InfratechGrid />
        <HowItWorks steps={[...HOW.steps]} />
        <NewsCampaigns />
        <Faq />
        <ContactHelp />
      </main>

      <Footer />
    </GrowthShell>
  );
}
