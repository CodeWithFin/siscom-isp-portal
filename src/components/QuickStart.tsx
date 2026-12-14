"use client";

import { QUICK_START } from "@/lib/site-content";
import { useRequestOptional } from "@/lib/request-context";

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
    <div className="relative z-[3] -mt-10 bg-navy-mid px-4 pb-0 pt-10 sm:-mt-12 sm:px-6 sm:pt-12">
      <nav
        aria-label="Start here"
        className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl sm:grid-cols-2 lg:grid-cols-4"
      >
        {QUICK_START.map((item, i) => {
          const className = `flex min-h-24 items-center gap-3.5 px-5 py-4 text-left transition hover:bg-slate-50 ${
            i < QUICK_START.length - 1 ? "border-b border-slate-200 sm:border-b-0 lg:border-r" : ""
          } ${i % 2 === 0 && i < 2 ? "sm:border-r sm:border-slate-200" : ""} ${i < 2 ? "sm:border-b sm:border-slate-200 lg:border-b-0" : ""}`;

          if (item.kind === "request") {
            return (
              <button
                key={item.id}
                type="button"
                className={className}
                onClick={() => req?.openRequest(item.request)}
              >
                <span>
                  <b className="block font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#0B0D26]">
                    {item.title}
                  </b>
                  <span className="text-[13px] text-slate-500">{item.sub}</span>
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
              <span>
                <b className="block font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#0B0D26]">
                  {item.title}
                </b>
                <span className="text-[13px] text-slate-500">{item.sub}</span>
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
