import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header, HeaderSpacer } from "@/components/Header";
import { Events2027 } from "@/components/Events2027";
import { GrowthShell } from "@/components/growth/GrowthShell";

export const metadata: Metadata = {
  title: "SISCOM events",
  description: "SISCOM ISP meetups, every month in 2027.",
};

export default function EventsPage() {
  return (
    <GrowthShell>
      <Header />
      <HeaderSpacer />
      <main className="flex-1 min-w-0 overflow-x-clip">
        <Events2027 />
      </main>
      <Footer />
    </GrowthShell>
  );
}
