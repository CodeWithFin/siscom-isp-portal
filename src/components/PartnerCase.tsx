"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PORTFOLIO } from "@/lib/site-content";

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={dir === "l" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}

export function PartnerCase() {
  const items = PORTFOLIO.items;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const item = items[index];
  const label = `PORTFOLIO · ${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;

  useEffect(() => {
    setPlaying(false);
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  }, [index]);

  async function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.pause();
      setPlaying(false);
      return;
    }
    try {
      await v.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }

  const arrow =
    "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-siscom text-siscom transition hover:bg-siscom/10";

  return (
    <section
      id="partner"
      className="scroll-mt-20 border-b border-steel bg-paper lg:scroll-mt-24"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)] lg:items-center lg:gap-12">
        <div className="flex flex-col">
          <p className="text-xs font-semibold tracking-[0.14em] text-siscom">{label}</p>
          <h2 className="mt-2 text-[clamp(24px,4vw,36px)] font-semibold text-ink">
            {PORTFOLIO.title}
          </h2>
          <p className="mt-3 text-xl font-semibold leading-snug text-ink sm:text-2xl">
            {item.name}{" "}
            <span className="text-base font-normal leading-relaxed text-slate sm:text-lg">
              {item.body}
            </span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-steel bg-cloud px-3 py-1 text-xs font-medium text-ink"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex gap-2">
              <button type="button" aria-label="Previous portfolio item" className={arrow}
                onClick={() => setIndex((index - 1 + items.length) % items.length)}>
                <Chevron dir="l" />
              </button>
              <button type="button" aria-label="Next portfolio item" className={arrow}
                onClick={() => setIndex((index + 1) % items.length)}>
                <Chevron dir="r" />
              </button>
            </div>
            <div className="flex gap-2" role="tablist" aria-label="Portfolio slides">
              {items.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${s.name}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 w-2.5 shrink-0 rounded-full transition ${
                    i === index ? "bg-siscom" : "bg-steel hover:bg-slate/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative w-full overflow-hidden rounded-[28px] border border-[#040548] bg-[radial-gradient(50.91%_97.54%_at_50%_2.46%,#11127C_0%,#040548_100%)] p-1.5 shadow-[0_16px_30px_rgba(132,0,255,0.3)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-[#040548]">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className={`object-cover transition-opacity duration-300 ${playing ? "opacity-0" : "opacity-100"}`}
            />
            <video
              key={item.video}
              ref={videoRef}
              src={item.video}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
              playsInline
              preload="none"
              onEnded={() => setPlaying(false)}
              onPause={() => setPlaying(false)}
              onPlay={() => setPlaying(true)}
            />
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${playing ? "opacity-0" : "opacity-100"}`}
              style={{
                background:
                  "linear-gradient(180deg,rgba(4,5,72,.18) 0%,rgba(4,5,72,.04) 42%,rgba(4,5,72,.78) 100%)",
              }}
            />
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? `Pause ${item.name} video` : `Play ${item.name} video`}
              className={`group absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${playing ? "opacity-0 hover:opacity-100" : "opacity-100"}`}
            >
              <span className="inline-flex h-[4.4rem] w-[4.4rem] items-center justify-center rounded-full bg-siscom text-white shadow-[0_12px_32px_rgba(4,5,72,0.45)] transition group-hover:scale-105">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  {playing ? (
                    <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                  ) : (
                    <path d="M8 5v14l11-7z" />
                  )}
                </svg>
              </span>
            </button>
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 pb-5 pt-16 transition-opacity duration-300 ${playing ? "opacity-0" : "opacity-100"}`}
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] text-siscom">
                PLAY VIDEO · {item.name.toUpperCase()}
              </p>
              <p className="mt-1 text-base font-semibold leading-snug text-white sm:text-lg">
                {item.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
