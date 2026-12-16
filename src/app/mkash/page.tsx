import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header, HeaderSpacer } from "@/components/Header";
import { MkashCapital } from "@/components/MkashCapital";
import { GrowthShell } from "@/components/growth/GrowthShell";

export const metadata: Metadata = {
  title: "Capital through Mkash",
  description: "Apply for ISP working capital through our partner Mkash.",
};

export default function MkashPage() {
  return (
    <GrowthShell>
      <Header />
      <HeaderSpacer />
      <main className="flex-1 min-w-0 overflow-x-clip">
        <MkashCapital />
      </main>
      <Footer />
    </GrowthShell>
  );
}
