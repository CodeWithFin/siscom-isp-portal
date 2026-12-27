import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/site/Hero";
import { Portfolio } from "@/components/site/Portfolio";
import { Capital } from "@/components/site/Capital";
import { IspHubBilling } from "@/components/site/IspHubBilling";
import { PartnerLogos } from "@/components/site/PartnerLogos";
import { GrowPaths } from "@/components/site/GrowPaths";
import { FeaturedDeals } from "@/components/site/FeaturedDeals";
import { Infratech } from "@/components/site/Infratech";
import { EventsSection } from "@/components/site/EventsSection";
import { Faq } from "@/components/site/Faq";
import { ContactBand } from "@/components/site/ContactBand";

export default function HomePage() {
  return (
    <>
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
        <Faq />
        <ContactBand />
      </main>
      <Footer />
    </>
  );
}
