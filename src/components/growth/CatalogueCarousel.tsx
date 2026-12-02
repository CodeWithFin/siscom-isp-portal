"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { GROWTH_PRODUCTS } from "@/lib/growth-catalog";
import { useGrowthCart } from "@/lib/growth-cart";

const PRODUCT_MEDIA: Record<
  string,
  { image: string; objectPosition?: string; tagline: string }
> = {
  colo: {
    image: "/brand/catalogue/colo.jpg",
    objectPosition: "50% 45%",
    tagline: "Rack space and power where your network core lives",
  },
  pole: {
    image: "/brand/catalogue/pole.jpg",
    objectPosition: "50% 35%",
    tagline: "Aerial routes without owning the poles",
  },
  fibre: {
    image: "/brand/catalogue/fibre.jpg",
    objectPosition: "50% 50%",
    tagline: "Backbone and drops sized for your build",
  },
  node: {
    image: "/brand/catalogue/node.jpg",
    objectPosition: "50% 50%",
    tagline: "Aggregation and access gear, ready to rack",
  },
  asn: {
    image: "/brand/catalogue/asn.jpg",
    objectPosition: "50% 55%",
    tagline: "Your own number and address space",
  },
  cap: {
    image: "/brand/catalogue/cap.jpg",
    objectPosition: "40% 50%",
    tagline: "Dedicated capacity that scales with demand",
  },
  g5: {
    image: "/brand/catalogue/g5.jpg",
    objectPosition: "70% 55%",
    tagline: "Radios and CPE for the last hundred metres",
  },
};

/** Superpower testimonials dash: inactive flex 1, active flex 8, 8s linear fill */
const AUTO_MS = 8000;

export function CatalogueCarousel() {
  const { openConfig } = useGrowthCart();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fillKey, setFillKey] = useState(0);
  const [fillWidth, setFillWidth] = useState("0%");
  const [fillTransition, setFillTransition] = useState("none");
  const total = GROWTH_PRODUCTS.length;

  const syncActive = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-card]")];
    if (!cards.length) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((card, i) => {
      const center = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    if (best !== activeRef.current) {
      activeRef.current = best;
      setActive(best);
      setFillKey((k) => k + 1);
    }
  }, []);

  const scrollTo = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelectorAll<HTMLElement>("[data-card]")[index];
    if (!card) return;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, []);

  const goTo = useCallback(
    (index: number) => {
      activeRef.current = index;
      setActive(index);
      setFillKey((k) => k + 1);
      scrollTo(index);
    },
    [scrollTo],
  );

  const pauseAuto = useCallback(() => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
    resumeTimer.current = setTimeout(() => {
      setPaused(false);
      setFillKey((k) => k + 1);
    }, AUTO_MS);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    syncActive();
    const onScroll = () => syncActive();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncActive);
    };
  }, [syncActive]);

  // Superpower fill: reset to 0, then width → 100% over AUTO_MS; advance on complete
  useEffect(() => {
    if (paused) {
      setFillTransition("none");
      return;
    }
    setFillTransition("none");
    setFillWidth("0%");
    let cancelled = false;
    const start = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cancelled) return;
        setFillTransition(`width ${AUTO_MS}ms linear`);
        setFillWidth("100%");
      });
    });
    advanceTimer.current = setTimeout(() => {
      if (cancelled) return;
      goTo((activeRef.current + 1) % total);
    }, AUTO_MS);
    return () => {
      cancelled = true;
      cancelAnimationFrame(start);
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, [active, fillKey, paused, goTo, total]);

  useEffect(() => {
    return () => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  return (
    <div className="mt-10">
      <div
        ref={scrollerRef}
        onPointerDown={pauseAuto}
        onWheel={pauseAuto}
        onTouchStart={pauseAuto}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {/* lead spacer so first card can center */}
        <div className="w-[max(0px,calc(50%-min(256px,44vw)))] shrink-0 snap-none sm:w-[max(0px,calc(50%-min(256px,41vw)))]" />

        {GROWTH_PRODUCTS.map((item, i) => {
          const media = PRODUCT_MEDIA[item.id] ?? {
            image: "/brand/cashflow-bg.jpg",
            tagline: item.bullets[0] ?? item.desc,
          };
          const focused = i === active;
          return (
            <article
              key={item.id}
              data-card
              className={`w-[min(512px,88vw)] shrink-0 snap-center transition-opacity duration-300 sm:w-[min(512px,82vw)] ${
                focused ? "opacity-100" : "opacity-[0.38]"
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  scrollTo(i);
                  openConfig(item.id);
                }}
                className="group block w-full text-left"
              >
                <div className="relative aspect-[512/296] overflow-hidden rounded-[8px] bg-[#e8e8e6]">
                  <Image
                    src={media.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 82vw, 512px"
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    style={{
                      objectPosition: media.objectPosition ?? "50% 50%",
                    }}
                  />
                </div>

                <p className="mt-4 text-[13px] font-semibold tracking-tight text-[#18181b]">
                  {item.who}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-[20px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#18181b] sm:text-[22px]">
                  {item.name}. {item.desc.replace(/\.$/, "")}.
                </h3>
                <p className="mt-2 text-[14px] leading-[1.4] text-[#18181b]/55">
                  {media.tagline}
                </p>
              </button>

              <button
                type="button"
                onClick={() => openConfig(item.id)}
                className={`mt-4 inline-flex h-9 items-center rounded-full border px-4 text-[13px] font-medium transition ${
                  focused
                    ? "border-[#18181b]/15 bg-white text-[#18181b] hover:border-[#18181b]/30"
                    : "border-transparent bg-transparent text-[#18181b]/50"
                }`}
              >
                Configure
              </button>
            </article>
          );
        })}

        <div className="w-[max(0px,calc(50%-min(256px,44vw)))] shrink-0 snap-none sm:w-[max(0px,calc(50%-min(256px,41vw)))]" />
      </div>

      <div className="mt-6 flex items-center gap-3 sm:mt-8 sm:gap-4">
        <div
          className="flex min-w-0 flex-1 items-center"
          style={{ gap: 6 }}
          role="tablist"
          aria-label="Infrastructure catalogue"
        >
          {GROWTH_PRODUCTS.map((item, i) => {
            const on = i === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-label={`Show ${item.name}`}
                aria-selected={on}
                onClick={() => {
                  setPaused(false);
                  if (resumeTimer.current) clearTimeout(resumeTimer.current);
                  goTo(i);
                }}
                className="relative h-1 overflow-hidden rounded-full"
                style={{
                  flex: on ? "8 1 0%" : "1 1 0%",
                  background: "rgba(24, 24, 27, 0.2)",
                  transition: "flex-grow 0.75s cubic-bezier(0.45, 0, 0.55, 1)",
                }}
              >
                {on ? (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-[#18181b]"
                    style={{
                      width: fillWidth,
                      transition: fillTransition,
                    }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
        <p className="shrink-0 text-[12px] tabular-nums tracking-tight text-[rgba(24,24,27,0.5)] sm:text-[14px]">
          {active + 1} / {total}
        </p>
      </div>
    </div>
  );
}
