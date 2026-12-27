"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { ReqButton } from "@/components/site/ReqButton";
import { VideoCard } from "@/components/site/VideoCard";
import { useGrowthCart } from "@/lib/growth-cart";

const TOTAL = 3;

export function Portfolio() {
  const { openConfig } = useGrowthCart();
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const current = () => {
    const el = rail.current;
    return el ? Math.round(el.scrollLeft / Math.max(1, el.clientWidth)) : 0;
  };

  const go = (i: number) => {
    const el = rail.current;
    if (!el) return;
    el.scrollTo({ left: ((i + TOTAL) % TOTAL) * el.clientWidth, behavior: "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go(current() + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <section id="portfolio">
      <div className="wrap">
        <div className="pf-top">
          <div>
            <div className="pf-count">
              Portfolio · 0{index + 1} / 0{TOTAL}
            </div>
            <h2 style={{ marginTop: 6 }}>Portfolio highlights</h2>
          </div>
          <div className="pf-nav">
            <button type="button" aria-label="Previous" onClick={() => go(current() - 1)}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M15 6l-6 6 6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button type="button" aria-label="Next" onClick={() => go(current() + 1)}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M9 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <span className="pf-dots">
              {Array.from({ length: TOTAL }, (_, i) => (
                <i key={i} className={i === index ? "on" : undefined} />
              ))}
            </span>
          </div>
        </div>

        <div
          className="pf-rail"
          ref={rail}
          tabIndex={0}
          aria-label="Portfolio highlights"
          onScroll={() => setIndex(current())}
          onKeyDown={onKeyDown}
        >
          <article className="pf" aria-label="PAIX">
            <div>
              <h3>PAIX</h3>
              <p>
                Carrier-neutral, Tier III data centres across Africa. SISCOM partners with PAIX on colocation,
                connectivity and digital infrastructure.
              </p>
              <div className="tags">
                <span>Data centre</span>
                <span>Tier III</span>
                <span>Colocation partner</span>
              </div>
              <div className="acts">
                <button className="btn primary" type="button" onClick={() => openConfig("colo")}>
                  Lease colocation
                </button>
              </div>
            </div>
            <VideoCard
              src="https://www.siscom.tech/partners/videos/paix.mp4"
              external
              poster="/growth/paix-poster.jpg"
              alt="PAIX data centre briefing with the SISCOM team"
              playLabel="Play the PAIX video"
              kicker="Play video · PAIX"
              caption="Africa's carrier-neutral data centre backbone"
            />
          </article>

          <article className="pf" aria-label="NETCO">
            <div>
              <h3>NETCO</h3>
              <p>
                An ISP connecting homes, businesses and campuses. SISCOM leased it colocation at PAIX, its
                ASN, cross-connects and Cisco gear, and partners with it at the Cooperative University.
              </p>
              <div className="tags">
                <span>ISP</span>
                <span>PAIX · Tier III</span>
                <span>Joint venture</span>
              </div>
              <div className="acts">
                <ReqButton kind="partner" className="btn primary">
                  Partner with SISCOM
                </ReqButton>
                <Link className="btn" href="/isphub">
                  See Netco&apos;s growth
                </Link>
              </div>
            </div>
            <VideoCard
              tall
              src="/growth/netco-coopa.mp4"
              poster="/growth/netco-coopa-poster.jpg"
              alt="Michael Maina, Director, NETCO, at the Cooperative University build"
              playLabel="Play the NETCO video"
              kicker="Play video · NETCO"
              caption="Building the network at the Cooperative University"
            />
          </article>

          <article className="pf" aria-label="Lyrid">
            <div>
              <h3>Lyrid</h3>
              <p>
                A multi-cloud PaaS for deployment, Kubernetes, managed databases and storage. SISCOM
                co-locates Lyrid&apos;s infrastructure at Tier III facilities in Kenya.
              </p>
              <div className="tags">
                <span>Cloud PaaS</span>
                <span>Tier III</span>
                <span>Nairobi</span>
              </div>
            </div>
            <div className="media word">
              <div>
                <b>Lyrid</b>
                <br />
                <span>Cloud infrastructure, Nairobi</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
