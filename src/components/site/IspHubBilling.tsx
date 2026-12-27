import Link from "next/link";
import { ReqButton } from "@/components/site/ReqButton";

export function IspHubBilling() {
  return (
    <section id="billing">
      <div className="wrap">
        <div className="eyebrow">ISPHub · the operating system for ISPs in Africa</div>
        <h2>Billing built around the needs of ISP growth.</h2>
        <div className="hubgrid">
          <div className="hubprice">
            <div className="free">Up to 3 months free</div>
            <p style={{ marginTop: 6 }}>Then transparent, predictable pricing:</p>
            <div className="tiers">
              <div>
                <b>KES 10</b>
                <span>per PPPoE sub / month</span>
              </div>
              <div>
                <b>5%</b>
                <span>of hotspot revenue</span>
              </div>
            </div>
            <p className="pp">Plus access to a payment partner who invests in your growth.</p>
            <div className="acts">
              <ReqButton kind="demo" className="btn primary">
                Request a demo
              </ReqButton>
              <Link className="lnk" href="/isphub">
                See how SISCOM supported Netco&apos;s growth →
              </Link>
            </div>
          </div>
          <div className="hubfeat">
            <div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="8" r="4" />
                <path d="M2 21a7 7 0 0 1 14 0M17 11h5M19.5 8.5v5" />
              </svg>
              <b>Billing that just works</b>
              <span>PPPoE, hotspot and vouchers on one dashboard.</span>
            </div>
            <div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <b>Full transparency</b>
              <span>Every payment traced to a subscriber.</span>
            </div>
            <div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
              </svg>
              <b>Real-time settlement</b>
              <span>Collections settle as subscribers pay.</span>
            </div>
            <div>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 12l5 5L20 6" />
              </svg>
              <b>Automatic reconciliation</b>
              <span>M-Pesa matched to invoices. No spreadsheets.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
