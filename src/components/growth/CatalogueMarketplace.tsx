"use client";

import Image from "next/image";
import Link from "next/link";
import { GROWTH_PRODUCTS } from "@/lib/growth-catalog";
import { INFRA } from "@/lib/site-content";
import { useGrowthCart } from "@/lib/growth-cart";
import { useRequestOptional } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

const PRODUCT_META: Record<
  string,
  { image: string; objectPosition?: string }
> = {
  colo: { image: "/brand/catalogue/colo.jpg", objectPosition: "50% 45%" },
  tower: { image: "/brand/catalogue/g5.jpg", objectPosition: "60% 40%" },
  pole: { image: "/brand/catalogue/pole.jpg", objectPosition: "50% 35%" },
  fibre: { image: "/brand/catalogue/fibre.jpg", objectPosition: "50% 50%" },
  node: { image: "/brand/catalogue/node.jpg", objectPosition: "50% 50%" },
};

export function CatalogueMarketplace() {
  const { cart, openConfig } = useGrowthCart();
  const req = useRequestOptional();

  const cartCountByProduct = cart.reduce<Record<string, number>>((acc, item) => {
    acc[item.productId] = (acc[item.productId] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      {cart.length > 0 ? (
        <div className="mb-6 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/checkout"
            className="text-[13px] font-semibold text-siscom hover:underline"
          >
            View plan ({cart.length}) →
          </Link>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GROWTH_PRODUCTS.map((item) => {
          const meta = PRODUCT_META[item.id];
          const inCart = cartCountByProduct[item.id] ?? 0;
          return (
            <article
              key={item.id}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-steel bg-paper shadow-[var(--shadow-technical-card)]"
            >
              {inCart ? (
                <span className="absolute right-3 top-3 z-[1] rounded-full bg-siscom px-2.5 py-1 text-[11px] font-semibold text-white">
                  {inCart} in cart
                </span>
              ) : null}
              <div className="relative aspect-[16/9] bg-cloud">
                {meta ? (
                  <Image
                    src={meta.image}
                    alt=""
                    fill
                    className="object-cover"
                    style={{ objectPosition: meta.objectPosition }}
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[16px] font-semibold text-ink">{item.name}</h3>
                <p className="mt-1 text-[12px] font-medium text-slate">
                  {item.who}
                </p>
                <p className="mt-2 text-[13px] leading-[1.45] text-slate">
                  {item.desc}
                </p>
                <ul className="mt-3 space-y-1 text-[12px] text-ink">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-siscom">·</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <div>
                    <p className="text-[11px] font-medium text-slate">
                      {INFRA.priceLabel}
                    </p>
                    <p className="text-[13px] font-semibold text-ink">
                      {INFRA.priceValue}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="primary"
                    className="!min-h-10 !px-4 !text-[13px]"
                    onClick={() => openConfig(item.id)}
                  >
                    {INFRA.addCta}
                  </Button>
                </div>
              </div>
            </article>
          );
        })}

        <article className="flex flex-col rounded-2xl border border-dashed border-steel bg-cloud p-5">
          <h3 className="text-[16px] font-semibold text-ink">
            {INFRA.helperTitle}
          </h3>
          <p className="mt-1 text-[12px] font-medium text-slate">
            {INFRA.helperWho}
          </p>
          <p className="mt-2 flex-1 text-[13px] leading-[1.45] text-slate">
            {INFRA.helperBody}
          </p>
          <div className="mt-5">
            <Button
              type="button"
              variant="outline"
              className="!min-h-10 !px-4 !text-[13px]"
              onClick={() => req?.openRequest("call")}
            >
              {INFRA.helperCta}
            </Button>
          </div>
        </article>
      </div>

      <p className="mt-6 text-[13px] leading-[1.5] text-slate">{INFRA.note}</p>
    </div>
  );
}
