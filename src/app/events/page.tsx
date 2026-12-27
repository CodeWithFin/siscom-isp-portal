import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { EventsSection } from "@/components/site/EventsSection";
import { GrowthShell } from "@/components/growth/GrowthShell";

export const metadata: Metadata = {
  title: "SISCOM events",
  description: "SISCOM ISP meetups, every month in 2027.",
};

export default function EventsPage() {
  return (
    <GrowthShell>
      <Header />
      <main className="isp flex-1">
        <EventsSection standalone />
      </main>
      <Footer />
    </GrowthShell>
  );
}
