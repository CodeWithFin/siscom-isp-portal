"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ReqButton } from "@/components/site/ReqButton";
import { useGrowthCartOptional } from "@/lib/growth-cart";
import { NAV, UTIL } from "@/lib/site-content";

const MENUS = [NAV.megaInfra, NAV.megaInfratech];

export function Header() {
  const count = useGrowthCartOptional()?.cart.length ?? 0;
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const closeAll = () => {
    setOpen(false);
    setMenu(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="isp" style={{ display: "contents" }}>
      <div className="util">
        <div className="wrap">
          <ReqButton kind="call" className="ulink">
            {UTIL.requestCall}
          </ReqButton>
          <Link href="/#events">{UTIL.meetups}</Link>
          <span className="sp">{UTIL.tagline}</span>
        </div>
      </div>

      <header className="bar">
        <div className="wrap" style={{ position: "relative" }}>
          <Link className="brand" href="/" onClick={closeAll}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/growth/siscom-logo.png" alt="SISCOM" width={120} height={22} />
            <span>ISP Growth</span>
          </Link>
          <button
            className="btn"
            id="menuBtn"
            type="button"
            aria-expanded={open}
            aria-controls="mainNav"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
          <nav ref={navRef} className={`nav${open ? " open" : ""}`} id="mainNav" aria-label="Main">
            {MENUS.map((m) => (
              <div className="mega" key={m.label}>
                <button
                  type="button"
                  aria-expanded={menu === m.label}
                  onClick={() => setMenu((cur) => (cur === m.label ? null : m.label))}
                >
                  {m.label}
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </button>
                <div className="panel" hidden={menu !== m.label}>
                  {m.links.map((l) => (
                    <Link key={l.title} href={l.href} onClick={closeAll}>
                      <b>{l.title}</b>
                      <span>{l.sub}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            {NAV.links.map((l) => (
              <Link key={l.href} href={l.href} onClick={closeAll}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link className="btn cartbtn" href="/checkout" onClick={closeAll}>
            Cart <span className="n">{count}</span>
          </Link>
        </div>
      </header>
    </div>
  );
}
