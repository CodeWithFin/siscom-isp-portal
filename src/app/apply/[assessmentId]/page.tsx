import { redirect } from "next/navigation";
import { AnnouncementStrip } from "@/components/AnnouncementStrip";
import { ApplyForm } from "@/components/ApplyForm";
import { Footer } from "@/components/Footer";
import { Header, HeaderSpacer } from "@/components/Header";
import { GrowthShell } from "@/components/growth/GrowthShell";
import { getAssessmentById, toPublicAssessment } from "@/lib/assessments";
import { getAssessmentCookie, hashToken, safeEqual } from "@/lib/session";

export default async function ApplyPage({
  params,
  searchParams,
}: {
  params: Promise<{ assessmentId: string }>;
  searchParams: Promise<{ amount?: string }>;
}) {
  const { assessmentId } = await params;
  const { amount } = await searchParams;
  const token = await getAssessmentCookie();
  if (!token) redirect("/check");

  const row = await getAssessmentById(assessmentId);
  if (!row || !safeEqual(row.session_token_hash, hashToken(token))) {
    redirect("/check");
  }

  if (
    row.qualification_status !== "QUALIFIED" &&
    row.qualification_status !== "MANUAL_REVIEW"
  ) {
    redirect(`/result/${assessmentId}`);
  }

  if (row.is_converted) {
    redirect(`/result/${assessmentId}`);
  }

  const assessment = toPublicAssessment(row);
  const initialAmount = Number(amount) || assessment.maxQualifiedAmount;

  return (
    <GrowthShell>
      <Header />
      <HeaderSpacer />
      <AnnouncementStrip />
      <main className="min-w-0 flex-1 overflow-x-clip bg-[linear-gradient(180deg,#F7F5F8_0%,#FFFFFF_42%)]">
        <ApplyForm assessment={assessment} initialAmount={initialAmount} />
      </main>
      <Footer />
    </GrowthShell>
  );
}
