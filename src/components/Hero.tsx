"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";

const CARDS = [
  {
    title: "Infrastructure",
    body: "Finance fibre, poles, nodes and capacity for your last mile.",
    href: "#infrastructure",
    image: "/brand/hero-infra-tower.jpg",
    imageAlt: "Cell tower and utility pole against a sunset sky",
    objectPosition: "55% 35%",
  },
  {
    title: "Working capital",
    body: "Score your M-Pesa cash flow and see what you qualify for.",
    href: "/check",
    image: "/brand/hero-capital-cash.jpg",
    imageAlt: "Stack of Euro banknotes",
    objectPosition: "50% 50%",
  },
] as const;

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

function SelectChevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M4.5 2.5L8 6L4.5 9.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Starlink's homepage uses a WebGL canvas backdrop: deep navy with soft
 * atmospheric mist (not a bright Earth-at-night photo). This approximates it.
 */
function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute inset-0 bg-[#05070c]" />

      {/* Soft navy mist — brighter center-left like Starlink's canvas */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 75% 60% at 30% 46%, rgba(72, 96, 140, 0.55) 0%, rgba(52, 72, 110, 0.28) 42%, transparent 72%),
            radial-gradient(ellipse 60% 50% at 62% 58%, rgba(40, 58, 92, 0.4) 0%, transparent 68%),
            radial-gradient(ellipse 95% 55% at 48% 108%, rgba(32, 46, 74, 0.65) 0%, transparent 58%),
            radial-gradient(ellipse 45% 35% at 78% 30%, rgba(55, 75, 115, 0.22) 0%, transparent 70%),
            linear-gradient(180deg, #03050a 0%, #080d18 42%, #05080f 100%)
          `,
        }}
      />

      {/* Soft horizontal atmosphere band */}
      <div
        className="absolute inset-x-0 top-[16%] h-[58%] opacity-80 blur-3xl"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(80, 108, 158, 0.18) 26%, rgba(110, 138, 185, 0.22) 40%, rgba(70, 95, 140, 0.14) 58%, transparent 100%)",
        }}
      />

      {/* Fine grain so it doesn't read as flat CSS */}
      <div
        className="absolute inset-0 opacity-[0.28] mix-blend-soft-light"
        style={{
          backgroundImage: "url(/brand/hero-noise.svg)",
          backgroundSize: "160px 160px",
        }}
      />

      {/* Soft vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 45%, transparent 35%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#05070c] font-[family-name:var(--font-hero)] text-white">
      <HeroBackdrop />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-3.5rem)] w-full max-w-[1440px] flex-col justify-center px-4 py-8 sm:min-h-[calc(100svh-4rem)] sm:px-8 sm:py-10 lg:min-h-[calc(100svh-4.5rem)] lg:py-12">
        <div className="grid min-w-0 gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(480px,726px)] lg:gap-x-10 xl:gap-x-12">
          <h1 className="max-w-[11ch] self-center text-[clamp(2.25rem,9vw,5.25rem)] font-bold leading-[1.05] tracking-[0.01em] text-white lg:row-start-1">
            Grow your network.
          </h1>

          <div className="flex w-full flex-col gap-[15px] lg:row-start-1">
            {CARDS.map((card) => {
              const isHash = card.href.startsWith("#");
              const className =
                "group relative block h-[210px] overflow-hidden rounded-[4px] sm:h-[260px] lg:h-[278px]";
              const onHashClick = (e: MouseEvent<HTMLAnchorElement>) => {
                e.preventDefault();
                scrollToHash(card.href);
              };
              const content = (
                <>
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 726px"
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    style={{ objectPosition: card.objectPosition }}
                  />

                  {/* Stronger scrim so white type stays readable on bright photos */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: [
                        "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.55) 18%, rgba(0,0,0,0.28) 38%, rgba(0,0,0,0.08) 58%, transparent 72%)",
                        "linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 42%, transparent 70%)",
                      ].join(", "),
                    }}
                  />

                  <p className="absolute top-4 left-4 z-10 max-w-[calc(100%-7rem)] text-[22px] font-bold leading-[1.2] text-white [text-shadow:0_1px_18px_rgba(0,0,0,0.35)] sm:top-[30px] sm:left-[30px] sm:max-w-[calc(100%-8.5rem)] sm:text-[34px] lg:text-[40px] lg:leading-[48px]">
                    {card.title}
                  </p>

                  <span className="absolute top-4 right-4 z-10 inline-flex h-8 items-center gap-[5px] rounded-[4px] bg-white pr-3 pl-3.5 text-[13px] font-bold text-black transition group-hover:bg-white/92 sm:top-9 sm:right-[30px] sm:h-9 sm:pr-[15px] sm:pl-5 sm:text-[17px]">
                    Select
                    <SelectChevron />
                  </span>

                  <p className="absolute top-[3.75rem] right-4 left-4 z-10 text-[14px] leading-[20px] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.4)] sm:top-[88px] sm:right-[30px] sm:left-[30px] sm:text-[17px] sm:leading-[22px]">
                    {card.body}
                  </p>
                </>
              );

              if (isHash) {
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    onClick={onHashClick}
                    className={className}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <Link key={card.title} href={card.href} className={className}>
                  {content}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:col-start-2">
            <p className="text-[14px] text-white/70 sm:text-[15px]">
              Not sure what plan is right for you?
            </p>
            <Link
              href="/check"
              className="inline-flex h-11 w-full items-center justify-center rounded-[35px] px-5 text-[14px] font-medium text-white transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(235,18,96,0.35)] sm:h-11 sm:w-auto sm:min-w-[168px] sm:text-[15px] [background-image:radial-gradient(97.54%_50.91%_at_50%_2.46%,#7B1B3D_0%,#EB1260_100%)]"
            >
              Help me choose →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
