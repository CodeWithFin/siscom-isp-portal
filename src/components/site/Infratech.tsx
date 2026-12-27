import { ReqButton } from "@/components/site/ReqButton";

export function Infratech() {
  return (
    <section className="block" id="infratech">
      <div className="wrap">
        <div className="head">
          <div>
            <div className="eyebrow">Infratech</div>
            <h2>Licensed, routed, connected.</h2>
          </div>
        </div>
        <div className="svc">
          <article>
            <svg viewBox="0 0 48 48" fill="none" stroke="#eb1260" strokeWidth="2.4" aria-hidden="true">
              <circle cx="24" cy="24" r="17" />
              <ellipse cx="24" cy="24" rx="8" ry="17" />
              <path d="M7 24h34" />
            </svg>
            <h3>ASN and IP space</h3>
            <p>Your own ASN, IPv4 and IPv6.</p>
            <ReqButton kind="infratech" preset="ASN and IP space">
              Talk to us
            </ReqButton>
          </article>
          <article>
            <svg viewBox="0 0 48 48" fill="none" stroke="#08a6c9" strokeWidth="2.4" aria-hidden="true">
              <rect x="6" y="10" width="36" height="26" rx="3" />
              <path d="M12 28l7-7 6 5 9-9" />
            </svg>
            <h3>Billing</h3>
            <p>ISPHub. 3 months free.</p>
            <ReqButton kind="demo">Get a demo</ReqButton>
          </article>
          <article>
            <svg
              viewBox="0 0 48 48"
              fill="none"
              stroke="#eb1260"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 32q10 0 14-9t14-9h10" />
              <path d="M5 40h38" />
              <path d="M37 8l6 6-6 6" />
            </svg>
            <h3>IP transit</h3>
            <p>1–10 Gbps via Netco.</p>
            <ReqButton kind="infratech" preset="IP transit">
              Talk to us
            </ReqButton>
          </article>
          <article>
            <svg viewBox="0 0 48 48" fill="none" stroke="#08a6c9" strokeWidth="2.4" aria-hidden="true">
              <rect x="10" y="5" width="28" height="38" rx="3" />
              <path d="M16 15h16M16 23h16M16 31h10" />
            </svg>
            <h3>CA licensing</h3>
            <p>We handle your CA application.</p>
            <ReqButton kind="infratech" preset="CA licensing">
              Talk to us
            </ReqButton>
          </article>
          <article>
            <svg viewBox="0 0 48 48" fill="none" stroke="#eb1260" strokeWidth="2.4" aria-hidden="true">
              <circle cx="17" cy="17" r="7" />
              <circle cx="33" cy="19" r="5" />
              <path d="M5 40q2-12 12-12t12 12M29 30q10-2 14 10" />
            </svg>
            <h3>TESPOK membership</h3>
            <p>Join the industry body.</p>
            <ReqButton kind="infratech" preset="TESPOK membership">
              Talk to us
            </ReqButton>
          </article>
        </div>
      </div>
    </section>
  );
}
