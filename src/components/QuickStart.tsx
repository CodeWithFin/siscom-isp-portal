"use client";

import { QUICK_START } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

export function QuickStart() {
  const req = useRequestOptional();

  return (
    <div className="relative z-[3] -mt-10 px-4 sm:-mt-12 sm:px-6">
      <nav
        aria-label="Start here"
        className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4"
      >
        {QUICK_START.map((item, i) => {
          const className = `flex min-h-20 items-center gap-3.5 px-5 py-4 text-left transition hover:bg-white/5 ${
            i < QUICK_START.length - 1 ? "border-b border-white/10 sm:border-b-0 lg:border-r lg:border-white/10" : ""
          } ${i % 2 === 0 && i < 2 ? "sm:border-r sm:border-white/10" : ""} ${i < 2 ? "sm:border-b sm:border-white/10 lg:border-b-0" : ""}`;

          if (item.kind === "request") {
            return (
              <button
                key={item.id}
                type="button"
                className={className}
                onClick={() => req?.openRequest(item.request)}
              >
                <span className="flex flex-col gap-2">
                  <b className="block font-[family-name:var(--font-display)] text-[15px] font-semibold text-paper">
                    {item.title}
                  </b>
                  <span className="text-[12px] text-white/60">{item.sub}</span>
                  <Button
                    type="button"
                    variant="outline"
                    className="!min-h-8 !px-3.5 !text-[11px] !text-[#EB1260] mt-1 self-start"
                    onClick={(e) => { e.stopPropagation(); req?.openRequest(item.request); }}
                  >
                    Get started →
                  </Button>
                </span>
              </button>
            );
          }

          return (
            <a
              key={item.id}
              href={item.href}
              className={className}
              onClick={(e) => {
                e.preventDefault();
                scrollToHash(item.href);
              }}
            >
              <span className="flex flex-col gap-2">
                <b className="block font-[family-name:var(--font-display)] text-[15px] font-semibold text-paper">
                  {item.title}
                </b>
                <span className="text-[12px] text-white/60">{item.sub}</span>
                <Button
                  href={item.href}
                  variant="outline"
                  className="!min-h-8 !px-3.5 !text-[11px] !text-[#EB1260] mt-1 self-start"
                  onClick={(e) => { e.preventDefault(); scrollToHash(item.href); }}
                >
                  Explore →
                </Button>
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
