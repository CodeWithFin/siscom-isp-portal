import { redirect } from "next/navigation";
import { AnnouncementStrip } from "@/components/AnnouncementStrip";
import { Footer } from "@/components/Footer";
import { Header, HeaderSpacer } from "@/components/Header";
import { GrowthShell } from "@/components/growth/GrowthShell";
import { ResultClient } from "@/components/ResultClient";
import { getAssessmentById, toPublicAssessment } from "@/lib/assessments";
import { getAssessmentCookie, hashToken, safeEqual } from "@/lib/session";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ assessmentId: string }>;
}) {
  const { assessmentId } = await params;
  const token = await getAssessmentCookie();
  if (!token) redirect("/check");

  const row = await getAssessmentById(assessmentId);
  if (!row || !safeEqual(row.session_token_hash, hashToken(token))) {
    redirect("/check");
  }

  if (!row.is_converted && new Date(row.expires_at).getTime() < Date.now()) {
    redirect("/check");
  }

  const assessment = toPublicAssessment(row);

  return (
    <GrowthShell>
      <Header />
      <HeaderSpacer />
      <AnnouncementStrip />
      <main className="min-w-0 flex-1 overflow-x-clip bg-[linear-gradient(180deg,#F7F5F8_0%,#FFFFFF_42%)]">
        <ResultClient assessment={assessment} />
      </main>
      <Footer />
    </GrowthShell>
  );
}
