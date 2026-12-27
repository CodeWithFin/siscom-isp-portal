import Link from "next/link";
import { ReqButton } from "@/components/site/ReqButton";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="copy">
          <span className="kick">SISCOM Technology · for ISPs in Kenya</span>
          <h1>
            Great{" "}
            <span className="neon" style={{ whiteSpace: "nowrap" }}>
              Wi‑Fi
            </span>{" "}
            starts with <span className="pk">great infrastructure.</span>
          </h1>
          <p className="lede">Lease the infrastructure. Bill on ISPHub. Grow your subs.</p>
          <div className="cta">
            <Link className="btn primary" href="/#infra">
              See ISP deals
            </Link>
            <ReqButton kind="call">Request a call</ReqButton>
          </div>
        </div>
        <div className="her">
          <span className="ring" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/growth/hero.webp"
            width={760}
            height={939}
            fetchPriority="high"
            alt="A smiling student using her phone, lit in neon pink and cyan"
          />
          <div className="htag t1">
            <b>1–10 Gbps</b>
            <span>upstream</span>
          </div>
          <div className="htag t2">
            <b>Lease or own</b>
            <span>12–36 months</span>
          </div>
        </div>
      </div>
    </section>
  );
}
