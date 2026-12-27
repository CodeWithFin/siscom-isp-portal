import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LegalLink } from "@/components/site/LegalLink";
import { MkashStart } from "@/components/site/MkashStart";

export const metadata: Metadata = {
  title: "Working capital through Mkash · SISCOM",
  description: "Disclosures and terms for ISP working capital through our partner Mkash.",
};

export default function MkashPage() {
  return (
    <>
      <Header />
      <main className="isp flex-1">
        <section className="pg">
          <div className="wrap">
            <Link className="back" href="/#capital">
              ← Back to ISP Growth
            </Link>
            <div className="eyebrow">Capital · through our partner Mkash</div>
            <h1>Working capital for ISPs, through Mkash.</h1>
            <p className="lead">
              Verify your business, share your statements, see your instant score and apply. Repayment comes
              from your ISPHub collections. Read the disclosures and terms first.
            </p>
            <div className="facts">
              <div>
                <b>KES 100K–10M</b>
                <span>working capital range</span>
              </div>
              <div>
                <b>6 months</b>
                <span>of M-Pesa statements</span>
              </div>
              <div>
                <b>Mkash decides</b>
                <span>rates, fees and repayment</span>
              </div>
            </div>
            <div className="doc">
              <section aria-labelledby="dT">
                <h2 id="dT">Disclosures</h2>
                <ul>
                  <li>
                    SISCOM Technology does not lend. All lending products, including working capital, are
                    applied for and processed through Mkash, a regulated digital credit provider.
                  </li>
                  <li>
                    Your score and limit on this site are indicative. Every application is subject to
                    Mkash&apos;s verification and approval.
                  </li>
                  <li>
                    Mkash sets the rate, fees and repayment schedule, and shows them to you before you accept.
                    You are under no obligation to accept.
                  </li>
                  <li>
                    Your statements are uploaded to SISCOM to work out your monthly totals and score. The
                    files are processed in memory and are not stored.
                  </li>
                  <li>
                    When you apply, SISCOM shares these details with Mkash so it can process your application.
                  </li>
                  <li>
                    Mkash verifies your identity and the business&apos;s owners (KYC), assesses whether you
                    can repay before lending, and may check licensed credit reference bureaus.
                  </li>
                  <li>
                    Your billing moves to ISPHub. Repayments are collected from your ISPHub settlements at the
                    share set in Mkash&apos;s offer.
                  </li>
                  <li>
                    Only totals and percentages from your customer data are shared, never individual
                    subscriber records.
                  </li>
                </ul>
              </section>
              <section aria-labelledby="tT">
                <h2 id="tT">Terms and conditions</h2>
                <ul>
                  <li>By proceeding, you agree to the terms and conditions of Mkash.</li>
                  <li>
                    You confirm the information you provide is accurate and that you are authorised to apply
                    for the business.
                  </li>
                  <li>
                    Your data is handled under SISCOM&apos;s privacy notice and the Kenya Data Protection Act,
                    2019.
                  </li>
                </ul>
                <div className="links">
                  <span>Mkash&apos;s terms and licence are shared with you by Mkash before you sign.</span>
                  <br />
                  <LegalLink doc="privacy">SISCOM privacy notice</LegalLink> ·{" "}
                  <LegalLink doc="terms">Website terms</LegalLink>
                </div>
              </section>
            </div>
            <MkashStart />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
