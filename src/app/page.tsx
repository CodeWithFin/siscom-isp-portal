import { ContactBand } from "@/components/site/ContactBand";
import { Faq } from "@/components/site/Faq";
import { EventsSection } from "@/components/site/EventsSection";
import { Infratech } from "@/components/site/Infratech";
import { FeaturedDeals } from "@/components/site/FeaturedDeals";
import { GrowPaths } from "@/components/site/GrowPaths";
import { PartnerLogos } from "@/components/site/PartnerLogos";
import { IspHubBilling } from "@/components/site/IspHubBilling";
import { Capital } from "@/components/site/Capital";
import { Portfolio } from "@/components/site/Portfolio";
import { Hero } from "@/components/site/Hero";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ApproachSplit } from "@/components/ApproachSplit";
import { HowItWorks } from "@/components/HowItWorks";
import { NewsCampaigns } from "@/components/NewsCampaigns";
import { GrowthShell } from "@/components/growth/GrowthShell";
import { HOW } from "@/lib/site-content";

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
        <FeaturedDeals />
        <Infratech />
        <EventsSection />
        <ApproachSplit />


        <HowItWorks steps={[...HOW.steps]} />
        <NewsCampaigns />
        <Faq />
        <ContactBand />
      </main>

      <Footer />
    </GrowthShell>
  );
}
