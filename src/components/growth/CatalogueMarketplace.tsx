"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GROWTH_PRODUCTS } from "@/lib/growth-catalog";
import { useGrowthCart } from "@/lib/growth-cart";

type Category = "all" | "core" | "last-mile" | "hardware";

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "All infrastructure" },
  { id: "core", label: "Core & capacity" },
  { id: "last-mile", label: "Last mile & routes" },
  { id: "hardware", label: "Hardware & CPE" },
];

const PRODUCT_META: Record<
  string,
  {
    image: string;
    objectPosition?: string;
    category: Exclude<Category, "all">;
    terms: string;
  }
> = {
  colo: {
    image: "/brand/catalogue/colo.jpg",
    objectPosition: "50% 45%",
    category: "core",
    terms: "Lease 12–36 mo",
  },
  pole: {
    image: "/brand/catalogue/pole.jpg",
    objectPosition: "50% 35%",
    category: "last-mile",
    terms: "Route lease",
  },
  fibre: {
    image: "/brand/catalogue/fibre.jpg",
    objectPosition: "50% 50%",
    category: "last-mile",
    terms: "Lease 12–36 mo",
  },
  node: {
    image: "/brand/catalogue/node.jpg",
    objectPosition: "50% 50%",
    category: "hardware",
    terms: "Lease 12–36 mo",
  },
  asn: {
    image: "/brand/catalogue/asn.jpg",
    objectPosition: "50% 55%",
    category: "core",
    terms: "Annual / lease",
  },
  cap: {
    image: "/brand/catalogue/cap.jpg",
    objectPosition: "40% 50%",
    category: "core",
    terms: "12–36 mo term",
  },
  g5: {
    image: "/brand/catalogue/g5.jpg",
    objectPosition: "70% 55%",
    category: "hardware",
    terms: "Lease 12–36 mo",
  },
};

export function CatalogueMarketplace() {
  const { cart, openConfig } = useGrowthCart();
  const [category, setCategory] = useState<Category>("all");

  const visible =
    category === "all"
      ? GROWTH_PRODUCTS
      : GROWTH_PRODUCTS.filter((p) => PRODUCT_META[p.id]?.category === category);

  const cartCountByProduct = cart.reduce<Record<string, number>>((acc, item) => {
    acc[item.productId] = (acc[item.productId] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      {/* Filter bar + cart summary */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter infrastructure products"
        >
          {CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c.id)}
                className={`inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium transition ${
                  active
                    ? "bg-ink text-white"
                    : "border border-steel bg-paper text-charcoal hover:border-ink/30"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {cart.length > 0 ? (
          <Link
            href="/checkout"
            className="inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-white transition hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(235,18,96,0.3)] [background-image:radial-gradient(97.54%_50.91%_at_50%_2.46%,#7B1B3D_0%,#EB1260_100%)]"
          >
            View plan ({cart.length}) →
          </Link>
        ) : (
          <p className="text-[13px] font-medium text-slate">
            {visible.length} {visible.length === 1 ? "product" : "products"} ·
            Financed by SISCOM Capital
          </p>
        )}
      </div>

      {/* Marketplace product grid */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const meta = PRODUCT_META[item.id] ?? {
            image: "/brand/cashflow-bg.jpg",
            category: "core" as const,
            terms: "Lease 12–36 mo",
          };
          const inCart = cartCountByProduct[item.id] ?? 0;

          return (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-steel bg-paper shadow-[var(--shadow-technical-card)] transition hover:border-ink/25 hover:shadow-[0_14px_34px_rgba(4,8,37,0.08)]"
            >
              <button
                type="button"
                onClick={() => openConfig(item.id)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-cloud text-left"
              >
                <Image
                  src={meta.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  style={{ objectPosition: meta.objectPosition ?? "50% 50%" }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

                <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  {item.who}
                </span>

                <span className="absolute top-3 right-3 inline-flex items-center rounded-full bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-ink">
                  {meta.terms}
                </span>

                {inCart > 0 ? (
                  <span className="absolute right-3 bottom-3 inline-flex items-center rounded-full bg-siscom px-2.5 py-1 text-[11px] font-semibold text-white">
                    {inCart} in cart
                  </span>
                ) : null}
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-[family-name:var(--font-display)] text-[18px] font-semibold tracking-tight text-ink">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-slate">
                  {item.desc}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-steel/80 pt-3.5">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-[12.5px] font-medium text-charcoal"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-siscom" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => openConfig(item.id)}
                    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[35px] border border-[#EB1260] bg-transparent px-4 text-[13px] font-medium text-[#040825] transition hover:bg-[#F8E8F0]"
                  >
                    {inCart > 0 ? "Configure another" : "Configure & add"}
                    <span aria-hidden>→</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
