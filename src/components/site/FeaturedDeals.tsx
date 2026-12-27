"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, type KeyboardEvent } from "react";
import { ReqButton } from "@/components/site/ReqButton";
import { GROWTH_PRODUCTS } from "@/lib/growth-catalog";
import { useGrowthCart } from "@/lib/growth-cart";

export function FeaturedDeals() {
  const { cart, openConfig } = useGrowthCart();
  const rail = useRef<HTMLDivElement>(null);

  const slide = (dir: 1 | -1) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.8), behavior: "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    slide(e.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <section className="block" id="infra" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <div className="eyebrow">Digital Infrastructure</div>
            <h2>Featured ISP deals</h2>
          </div>
          <div className="railnav">
            <button type="button" aria-label="Previous deals" onClick={() => slide(-1)}>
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
            <button type="button" aria-label="Next deals" onClick={() => slide(1)}>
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
          </div>
        </div>

        <div id="catalogue" ref={rail} tabIndex={0} aria-label="Featured ISP deals" onKeyDown={onKeyDown}>
          {GROWTH_PRODUCTS.map((p) => {
            const inCart = cart.filter((c) => c.productId === p.id).length;
            return (
              <article className="card" key={p.id}>
                {inCart ? <span className="incart">{inCart} in cart</span> : null}
                <div className="art ph">
                  <img src={`/growth/cat-${p.id}.webp`} alt="" loading="lazy" />
                </div>
                <div className="body">
                  <div>
                    <h3>{p.name}</h3>
                    <div className="who">{p.who}</div>
                  </div>
                  <div className="foot">
                    <div>
                      <div className="k">Lease or own</div>
                      <div className="v">12–36 months</div>
                    </div>
                    <button className="btn primary" type="button" onClick={() => openConfig(p.id)}>
                      Add to cart
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
          <article className="card">
            <div className="art">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="#7a80aa"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="24" cy="22" r="8" />
                <circle cx="42" cy="24" r="6" />
                <path d="M8 52 Q10 36 24 36 Q38 36 40 52" />
                <path d="M40 40 Q52 38 56 52" />
              </svg>
            </div>
            <div className="body">
              <div>
                <h3>Not sure what you need?</h3>
                <div className="who">We&apos;ll plan the build with you</div>
              </div>
              <div className="foot">
                <div />
                <ReqButton kind="call">Request a call</ReqButton>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
