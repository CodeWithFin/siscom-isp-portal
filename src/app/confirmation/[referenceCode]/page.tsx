import { notFound } from "next/navigation";
import { AnnouncementStrip } from "@/components/AnnouncementStrip";
import { ConfirmationClient } from "@/components/ConfirmationClient";
import { Footer } from "@/components/Footer";
import { Header, HeaderSpacer } from "@/components/Header";
import { getApplicationByReference } from "@/lib/assessments";

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ referenceCode: string }>;
}) {
  const { referenceCode } = await params;
  const application = await getApplicationByReference(
    decodeURIComponent(referenceCode),
  );

  if (!application) notFound();

  return (
    <>
      <Header />
      <HeaderSpacer />
      <AnnouncementStrip />
      <main className="min-w-0 flex-1 overflow-x-clip">
        <ConfirmationClient
          referenceCode={application.reference_code}
          ispName={application.isp_name}
          phoneNumber={application.phone_number}
          requestedAmount={Number(application.requested_amount)}
        />
      </main>
      <Footer />
    </>
  );
}
