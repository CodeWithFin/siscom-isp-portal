/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ReqButton } from "@/components/site/ReqButton";
import { VideoCard } from "@/components/site/VideoCard";

export const metadata: Metadata = {
  title: "Netco's growth with ISPHub · SISCOM",
  description: "See how SISCOM supported Netco's growth.",
};

const SHOTS = [
  ["shot-home", "isphub.siscom.tech", "Home: infrastructure, billing and capital in one place"],
  ["shot-check", "isphub.siscom.tech/check", "Working capital check with Mkash"],
  ["shot-checkout", "isphub.siscom.tech/checkout", "Lease checkout: cart to quote"],
  ["shot-events", "isphub.siscom.tech/events", "ISP meetups, 2027"],
];

export default function IspHubPage() {
  return (
    <>
      <Header />
      <main className="isp flex-1">
        <section className="pg">
          <div className="wrap">
            <Link className="back" href="/#billing">
              ← Back to ISP Growth
            </Link>
            <div className="eyebrow">ISPHub · case study</div>
            <h1>See how SISCOM supported Netco&apos;s growth.</h1>
            <div className="story">
              <div>
                <p className="lead" style={{ marginTop: 0 }}>
                  NETCO connects homes, businesses and campuses. SISCOM leased it colocation at PAIX, its own
                  ASN, cross-connects and Cisco equipment, and partners with it to roll out the network at the
                  Cooperative University.
                </p>
                <div className="chips">
                  <span>Colocation at PAIX · Tier III</span>
                  <span>Own ASN</span>
                  <span>Cross-connects</span>
                  <span>Cisco equipment on lease</span>
                  <span>Cooperative University rollout</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
                  <ReqButton kind="demo" className="btn primary">
                    Request an ISPHub demo
                  </ReqButton>
                  <ReqButton kind="partner">Partner with SISCOM</ReqButton>
                </div>
              </div>
              <VideoCard
                tall
                src="/growth/netco-coopa.mp4"
                poster="/growth/netco-coopa-poster.jpg"
                alt="Michael Maina, Director, NETCO, at the Cooperative University build"
                playLabel="Play the NETCO video"
                kicker="Michael Maina · Director, NETCO"
                caption="At the Cooperative University build"
              />
            </div>
            <h2 style={{ marginTop: "clamp(48px,6vw,72px)" }}>ISPHub on the web</h2>
            <div className="shots">
              {SHOTS.map(([file, url, caption]) => (
                <figure className="shot" key={file}>
                  <div className="chrome">
                    <i />
                    <i />
                    <i />
                    <span>{url}</span>
                  </div>
                  <img src={`/growth/${file}.webp`} alt={caption} loading="lazy" width={1389} height={868} />
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
