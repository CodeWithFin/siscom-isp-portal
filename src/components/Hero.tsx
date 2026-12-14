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
    <section
      className="relative overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(120% 90% at 80% 20%, #1a0f4a 0%, #05071a 60%)",
      }}
    >
      {/* Grid pattern – fades in from the left */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(90deg,transparent,#000 40%,#000)",
          WebkitMaskImage: "linear-gradient(90deg,transparent,#000 40%,#000)",
        }}
      />

      <div className="relative mx-auto grid min-h-[620px] max-w-6xl items-end gap-6 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Copy */}
        <div className="self-center py-14 lg:pb-[120px] lg:pt-14">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[#ff2d8f] px-[14px] py-[6px] text-[14px] font-bold text-white"
            style={{
              boxShadow:
                "0 0 18px rgba(255,45,143,0.4), inset 0 0 12px rgba(255,45,143,0.2)",
            }}
          >
            {HERO.kick}
          </span>

          <h1
            className="mt-5 font-[family-name:var(--font-hero)] font-semibold leading-[1.02] tracking-[-0.03em]"
            style={{ fontSize: "clamp(44px,7.4vw,92px)" }}
          >
            {HERO.titleBefore}
            <span
              style={{
                color: "#5ee6ff",
                textShadow:
                  "0 0 8px rgba(94,230,255,0.8), 0 0 28px rgba(94,230,255,0.53), 0 0 60px rgba(94,230,255,0.33)",
              }}
            >
              {HERO.titleNeon}
            </span>
            {HERO.titleMid}
            <span
              style={{
                color: "#ff2d8f",
                textShadow:
                  "0 0 10px rgba(255,45,143,0.67), 0 0 36px rgba(255,45,143,0.4)",
              }}
            >
              {HERO.titlePink}
            </span>
          </h1>

          <p
            className="mt-[22px] max-w-[48ch] text-[#d4d7f5]"
            style={{ fontSize: "clamp(17px,1.6vw,20px)" }}
          >
            {HERO.lede}
          </p>

          <div className="mt-[30px] flex flex-wrap gap-3">
            <Button
              type="button"
              variant="primary"
              onClick={() => scrollToHash("#infrastructure")}
              style={{ boxShadow: "0 0 24px rgba(255,45,143,0.53)" }}
            >
              {HERO.ctaPrimary}
            </Button>
            <Button
              type="button"
              variant="outlineLight"
              onClick={() => req?.openRequest("call")}
              style={{
                background: "transparent",
                borderColor: "#5ee6ff",
                boxShadow: "0 0 16px rgba(94,230,255,0.27)",
              }}
            >
              {HERO.ctaSecondary}
            </Button>
          </div>
        </div>

        {/* Image column */}
        <div className="relative flex items-end justify-center">
          {/* Neon ring – sits at the bottom of the image */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[60px] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full opacity-70"
            style={{
              border: "2px solid #ff2d8f",
              boxShadow:
                "0 0 30px rgba(255,45,143,0.53), inset 0 0 30px rgba(255,45,143,0.33)",
            }}
          />

          {/* Student hero image */}
          <Image
            src="/brand/hero-wifi.webp"
            alt="A smiling student using her phone, lit in neon pink and cyan"
            width={760}
            height={939}
            priority
            className="relative z-[1] h-auto w-[min(100%,500px)] object-contain"
            style={{
              filter: "drop-shadow(0 0 30px rgba(255,45,143,0.27))",
            }}
          />

          {/* Floating tag – top-left */}
          <div
            className="absolute left-0 top-[26%] z-[2] flex flex-col rounded-[14px] border border-[rgba(94,230,255,0.53)] px-[14px] py-[10px] backdrop-blur-md"
            style={{
              background: "rgba(5,7,26,0.8)",
              boxShadow: "0 0 18px rgba(94,230,255,0.2)",
            }}
          >
            <strong className="font-[family-name:var(--font-display)] text-[20px] font-bold leading-none text-white">
              {HERO.tag1Title}
            </strong>
            <span className="mt-1 text-[12px] text-[#c9cdef]">
              {HERO.tag1Sub}
            </span>
          </div>

          {/* Floating tag – mid-right */}
          <div
            className="absolute right-0 top-[52%] z-[2] flex flex-col rounded-[14px] border px-[14px] py-[10px] backdrop-blur-md"
            style={{
              background: "rgba(5,7,26,0.8)",
              borderColor: "rgba(255,45,143,0.6)",
              boxShadow: "0 0 18px rgba(255,45,143,0.27)",
            }}
          >
            <strong className="font-[family-name:var(--font-display)] text-[20px] font-bold leading-none text-white">
              {HERO.tag2Title}
            </strong>
            <span className="mt-1 text-[12px] text-[#c9cdef]">
              {HERO.tag2Sub}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
