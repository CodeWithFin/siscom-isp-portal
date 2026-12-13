"use client";

import Image from "next/image";
import { HERO } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

export function Hero() {
  const req = useRequestOptional();

  return (
    <section className="relative overflow-hidden bg-[#05070c] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_20%,#1a0f2e_0%,#05070c_55%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-8 lg:pb-0 lg:pt-14">
        <div className="max-w-xl self-center lg:pb-20">
          <p className="tech-label text-white/55">{HERO.kick}</p>
          <h1 className="mt-4 font-[family-name:var(--font-hero)] text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-[52px] lg:text-[64px]">
            {HERO.titleBefore}
            {HERO.titleNeon}
            {HERO.titleMid}
            <span className="text-siscom">{HERO.titlePink}</span>
          </h1>
          <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.55] text-white/72 sm:text-[17px]">
            {HERO.lede}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              type="button"
              variant="primary"
              onClick={() => scrollToHash("#infrastructure")}
            >
              {HERO.ctaPrimary}
            </Button>
            <Button
              type="button"
              variant="outlineLight"
              onClick={() => req?.openRequest("call")}
            >
              {HERO.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md items-end justify-center lg:max-w-none lg:justify-end">
          {/* Grid pattern */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.035) 1px,transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* Pink/magenta ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(220,0,120,0.28) 0%, rgba(140,0,220,0.12) 45%, transparent 70%)",
            }}
          />

          {/* Neon ring */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              border: "1px solid rgba(0,220,255,0.18)",
              boxShadow: "0 0 32px 2px rgba(0,220,255,0.08) inset",
            }}
          />

          {/* Floating card – top-left */}
          <div className="absolute left-0 top-[22%] z-[2] max-w-[170px] rounded-xl border border-white/10 bg-[#0d0e1e]/90 px-4 py-3 shadow-lg backdrop-blur-sm">
            <p className="font-[family-name:var(--font-display)] text-[22px] font-bold leading-none text-white">
              {HERO.tag1Title}
            </p>
            <p className="mt-1 text-[12px] text-white/55">{HERO.tag1Sub}</p>
          </div>

          {/* Floating card – bottom-right */}
          <div className="absolute bottom-[22%] right-0 z-[2] max-w-[200px] rounded-xl border border-white/10 bg-[#0d0e1e]/90 px-4 py-3 shadow-lg backdrop-blur-sm">
            <p className="font-[family-name:var(--font-display)] text-[22px] font-bold leading-none text-white">
              {HERO.tag2Title}
            </p>
            <p className="mt-1 text-[12px] text-white/55">{HERO.tag2Sub}</p>
          </div>

          {/* Tower – neon cyan glow */}
          <Image
            src="/brand/hero-tower.jpg"
            alt="Telecom tower with antennas against a clear blue sky"
            width={3430}
            height={4572}
            priority
            className="relative z-[1] h-auto w-[min(100%,420px)] object-contain lg:w-[min(100%,520px)]"
            style={{
              filter:
                "drop-shadow(0 0 18px rgba(0,230,255,0.65)) drop-shadow(0 0 48px rgba(0,180,255,0.35))",
            }}
          />
        </div>
      </div>
    </section>
  );
}
