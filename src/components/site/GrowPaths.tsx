import Link from "next/link";
import type { CSSProperties } from "react";

export function GrowPaths() {
  return (
    <section className="block" id="grow">
      <div className="wrap">
        <div className="head">
          <div>
            <div className="eyebrow">Where do you want to grow?</div>
            <h2>More subs. Bigger network.</h2>
          </div>
        </div>
        <div className="grow">
          <Link href="/#infra" style={{ "--c": "#5ee6ff" } as CSSProperties}>
            <svg
              viewBox="0 0 64 64"
              fill="none"
              stroke="#5ee6ff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="20" width="22" height="36" rx="2" />
              <rect x="34" y="8" width="22" height="48" rx="2" />
              <path d="M14 28h10M14 36h10M40 16h10M40 24h10M40 32h10" />
            </svg>
            <h3>More businesses</h3>
            <p>Dark fibre, L2, transit.</p>
            <span className="go">→</span>
          </Link>
          <Link href="/#infra" style={{ "--c": "#eb1260" } as CSSProperties}>
            <svg
              viewBox="0 0 64 64"
              fill="none"
              stroke="#eb1260"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 30L32 10l24 20v24H8z" />
              <path d="M24 54V38h16v16" />
              <path d="M22 24a14 14 0 0 1 20 0" stroke="#5ee6ff" />
            </svg>
            <h3>More homes</h3>
            <p>FTTH on KPLC poles.</p>
            <span className="go">→</span>
          </Link>
          <Link href="/#infra" style={{ "--c": "#ffc35a" } as CSSProperties}>
            <svg
              viewBox="0 0 64 64"
              fill="none"
              stroke="#ffc35a"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 24a38 38 0 0 1 52 0" />
              <path d="M14 33a26 26 0 0 1 36 0" />
              <path d="M22 42a14 14 0 0 1 20 0" />
              <circle cx="32" cy="51" r="3" fill="#ffc35a" />
            </svg>
            <h3>More hotspots</h3>
            <p>Towers, radios, ISPHub.</p>
            <span className="go">→</span>
          </Link>
          <Link href="/#portfolio" style={{ "--c": "#4ade9a" } as CSSProperties}>
            <svg
              viewBox="0 0 64 64"
              fill="none"
              stroke="#4ade9a"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M32 58s18-15 18-30a18 18 0 0 0-36 0c0 15 18 30 18 30z" />
              <circle cx="32" cy="28" r="6" />
            </svg>
            <h3>New regions</h3>
            <p>Lease or joint venture.</p>
            <span className="go">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
