"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  GROWTH_COUNTIES,
  PAY_PLANS,
  defaultConfig,
  getProduct,
  itemSpec,
} from "@/lib/growth-catalog";
import { CONSENT_DATA } from "@/lib/site-content";
import { useGrowthCart } from "@/lib/growth-cart";
import { Button } from "@/components/ui/Button";
import { CheckoutProgress } from "./CheckoutProgress";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-steel bg-paper px-3 py-2.5 text-[14px] text-ink outline-none transition focus:border-ink";

function Field({
  label,
  children,
  optional,
  bad,
}: {
  label: string;
  children: React.ReactNode;
  optional?: boolean;
  bad?: boolean;
}) {
  return (
    <label className={`block ${bad ? "rounded-xl ring-2 ring-[#EB1260]/40" : ""}`}>
      <span className="text-[13px] font-medium text-charcoal">
        {label}
        {optional ? " (optional)" : ""}
      </span>
      {children}
    </label>
  );
}

export function GrowthConsole({
  variant = "checkout",
  productId,
}: {
  variant?: "checkout" | "config";
  productId?: string;
}) {
  const router = useRouter();
  const {
    cart,
    addItem,
    removeItem,
    updatePlan,
    clearCart,
    checkoutStep,
    isp,
    terms,
    setCheckoutStep,
    setIsp,
    setTerms,
    resetCheckout,
  } = useGrowthCart();

  const [cfg, setCfg] = useState<Record<string, string>>({});
  const [plan, setPlan] = useState("Lease, 24 months");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [badFields, setBadFields] = useState<string[]>([]);
  const [doneRef, setDoneRef] = useState<string | null>(null);

  const isConfig = variant === "config";
  const product = productId ? getProduct(productId) : null;

  useEffect(() => {
    if (isConfig && productId && getProduct(productId)) {
      setCfg(defaultConfig(productId));
      setPlan("Lease, 24 months");
      setError("");
    }
  }, [isConfig, productId]);

  if (isConfig && productId && !product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-[22px] font-semibold text-ink">Product not found</h1>
        <Button href="/#infrastructure" variant="primary" className="mt-6">
          Browse infrastructure
        </Button>
      </div>
    );
  }

  function validateIsp(): boolean {
    const need = ["name", "county", "contact", "email", "phone"] as const;
    const bad: string[] = [];
    for (const k of need) {
      const v = String(isp[k] || "").trim();
      const fail =
        !v || (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      if (fail) bad.push(k);
    }
    setBadFields(bad);
    if (bad.length) {
      setError(
        bad[0] === "email" && isp.email
          ? "Enter a valid email address."
          : "Fill in the highlighted fields to continue.",
      );
      return false;
    }
    setError("");
    return true;
  }

  async function submit() {
    if (busy) return;
    if (!terms.data || !terms.accurate) {
      setError("Confirm the terms to request a call.");
      return;
    }
    if (!cart.length) {
      setError("Add infrastructure to your cart before requesting a call.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/growth/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isp: {
            name: isp.name.trim(),
            reg: isp.reg.trim() || "—",
            ca: isp.ca.trim() || "—",
            county: isp.county.trim(),
            billing: isp.billing.trim() || "—",
            channels: isp.channels.trim() || "—",
            contact: isp.contact.trim(),
            email: isp.email.trim(),
            phone: isp.phone.trim(),
            notes: isp.notes.trim(),
            subs: Number(isp.subs) || 1,
            arpu: Number(isp.arpu) || 1,
          },
          items: cart.map((c) => {
            const pr = getProduct(c.productId)!;
            return {
              productId: c.productId,
              product: pr.name,
              spec: itemSpec(c),
              config: c.config,
              plan: c.plan,
            };
          }),
          financing: null,
          accessFinance: true,
          monthlyCollections: 0,
          indicativeLimit: 0,
          consent: {
            wasp: true,
            deduct: true,
            data: true,
            accurate: true,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submit failed");
      clearCart();
      setDoneRef(data.referenceCode as string);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Your request did not go through. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  function onBack() {
    setError("");
    if (isConfig) {
      router.push("/#infrastructure");
      return;
    }
    if (checkoutStep === 0) {
      router.push("/#infrastructure");
      return;
    }
    setCheckoutStep(checkoutStep - 1);
  }

  function onNext() {
    if (isConfig) {
      if (!product) return;
      const miss = product.fields.find(
        (fl) =>
          !fl.optional &&
          fl.k !== "route" &&
          fl.k !== "model" &&
          !String(cfg[fl.k] || "").trim(),
      );
      if (miss) {
        setError(`Add ${miss.l.toLowerCase()} to continue.`);
        return;
      }
      addItem({ productId: product.id, config: { ...cfg }, plan });
      setCheckoutStep(0);
      router.push("/checkout");
      return;
    }

    if (checkoutStep === 0 && cart.length === 0) {
      setError("Add at least one item to your cart, or request a call from the homepage.");
      return;
    }

    if (checkoutStep === 1 && !validateIsp()) return;

    if (checkoutStep === 3) {
      void submit();
      return;
    }

    setError("");
    setCheckoutStep(checkoutStep + 1);
  }

  const nextDisabled =
    !isConfig &&
    checkoutStep === 3 &&
    (!terms.data || !terms.accurate || busy || !cart.length);

  const nextLabel = isConfig
    ? "Add to cart"
    : checkoutStep === 3
      ? busy
        ? "Sending…"
        : "Request a call"
      : checkoutStep === 2
        ? "Confirm and continue"
        : "Continue";

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {!doneRef && !isConfig ? <CheckoutProgress step={checkoutStep} /> : null}
      {isConfig ? (
        <div className="flex items-center justify-between gap-3">
          <p className="tech-label text-slate">
            SISCOM <span className="text-siscom">CONFIGURE</span>
          </p>
          <Button
            href="/#infrastructure"
            variant="outline"
            className="!min-h-9 !px-4 !text-[13px]"
          >
            Close
          </Button>
        </div>
      ) : null}

      <div className="mt-8 overflow-hidden rounded-3xl border border-steel bg-paper shadow-[var(--shadow-graphite-card)]">
        <div className="min-w-0 px-5 py-6 sm:px-8 sm:py-8">
          {doneRef ? (
            <div className="text-center">
              <p className="tech-label text-siscom">Call requested</p>
              <h2
                id="growth-pane-title"
                className="display-section mt-3"
              >
                Thank you. We&apos;ll be in touch.
              </h2>
              <p className="mt-4 font-[family-name:var(--font-mono)] text-[18px] font-semibold tracking-wide text-ink">
                {doneRef}
              </p>
              <p className="mx-auto mt-4 max-w-lg text-[14px] leading-[1.5] text-slate">
                A SISCOM associate will contact {isp.contact || "you"} on{" "}
                {isp.phone || "your phone"}, confirm your sites and send a
                written quote. No payment is taken now.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setDoneRef(null);
                    resetCheckout();
                    setCheckoutStep(0);
                  }}
                >
                  Start another
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    setDoneRef(null);
                    resetCheckout();
                    router.push(`/growth/confirmation/${doneRef}`);
                  }}
                >
                  Done
                </Button>
              </div>
            </div>
          ) : isConfig && product ? (
            <>
              <p className="tech-label text-slate">{product.who}</p>
              <h2
                id="growth-pane-title"
                className="mt-2 text-[22px] font-semibold text-ink"
              >
                {product.name}
              </h2>
              <p className="mt-2 text-[14px] text-slate">{product.desc}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {product.fields.map((fl) => (
                  <Field key={fl.k} label={fl.l} optional={fl.optional}>
                    {fl.t === "select" ? (
                      <select
                        className={fieldClass}
                        value={cfg[fl.k] ?? ""}
                        onChange={(e) =>
                          setCfg((c) => ({ ...c, [fl.k]: e.target.value }))
                        }
                      >
                        {(fl.o ?? []).map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        className={fieldClass}
                        type={fl.t}
                        value={cfg[fl.k] ?? ""}
                        min={fl.min}
                        max={fl.max}
                        placeholder={fl.ph}
                        onChange={(e) =>
                          setCfg((c) => ({ ...c, [fl.k]: e.target.value }))
                        }
                      />
                    )}
                  </Field>
                ))}
                <Field label="How do you want to pay?">
                  <select
                    className={fieldClass}
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                  >
                    {PAY_PLANS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <span className="mt-1 block text-[12px] text-slate">
                    Lease or lease to own over 12 to 36 months. Quoted after
                    review.
                  </span>
                </Field>
              </div>
              {error ? (
                <p className="mt-4 text-[13px] font-medium text-[#EB1260]">
                  {error}
                </p>
              ) : null}
            </>
          ) : checkoutStep === 0 ? (
            <>
              <h2
                id="growth-pane-title"
                className="text-[22px] font-semibold text-ink"
              >
                Your cart
              </h2>
              <p className="mt-2 text-[14px] text-slate">
                Review your infrastructure, then request a call for your quote.
              </p>
              <ul className="mt-6 space-y-3">
                {cart.length === 0 ? (
                  <li className="rounded-2xl border border-dashed border-steel bg-cloud px-4 py-6 text-[14px] text-slate">
                    Your cart is empty.{" "}
                    <button
                      type="button"
                      className="font-semibold text-siscom underline"
                      onClick={() => router.push("/#infrastructure")}
                    >
                      Browse infrastructure
                    </button>
                    .
                  </li>
                ) : (
                  cart.map((c) => {
                    const pr = getProduct(c.productId);
                    if (!pr) return null;
                    return (
                      <li
                        key={c.id}
                        className="flex flex-col gap-3 rounded-2xl border border-steel bg-cloud p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="text-[15px] font-semibold text-ink">
                            {pr.name}
                          </p>
                          <p className="mt-1 text-[13px] text-slate">
                            {itemSpec(c)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <select
                            className={`${fieldClass} !mt-0 max-w-[200px]`}
                            value={c.plan}
                            aria-label={`Payment plan for ${pr.name}`}
                            onChange={(e) => updatePlan(c.id, e.target.value)}
                          >
                            {PAY_PLANS.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            className="text-[13px] font-medium text-siscom"
                            onClick={() => removeItem(c.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </li>
                    );
                  })
                )}
              </ul>
              <p className="mt-4 text-[12px] text-slate">
                Every deal is leased or leased-to-own from SISCOM Technology
                over 12 to 36 months.
              </p>
              {error ? (
                <p className="mt-4 text-[13px] font-medium text-[#EB1260]">
                  {error}
                </p>
              ) : null}
            </>
          ) : checkoutStep === 1 ? (
            <>
              <h2
                id="growth-pane-title"
                className="text-[22px] font-semibold text-ink"
              >
                Your details
              </h2>
              <p className="mt-2 text-[14px] text-slate">
                Tell us how to reach you. An associate will confirm sites and
                send a written quote.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {(
                  [
                    ["name", "ISP / business name", "text"],
                    ["county", "County", "select"],
                    ["ca", "CA licence number (optional)", "text"],
                    ["reg", "Business registration (optional)", "text"],
                    ["contact", "Your name", "text"],
                    ["phone", "Phone", "tel"],
                    ["email", "Email", "email"],
                  ] as const
                ).map(([key, label, type]) => (
                  <Field
                    key={key}
                    label={label}
                    bad={badFields.includes(key)}
                  >
                    {type === "select" ? (
                      <select
                        className={fieldClass}
                        value={isp.county}
                        onChange={(e) => setIsp({ county: e.target.value })}
                      >
                        <option value="">Select…</option>
                        {GROWTH_COUNTIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        className={fieldClass}
                        type={type === "tel" ? "tel" : type === "email" ? "email" : "text"}
                        value={isp[key]}
                        placeholder={
                          key === "phone" ? "+254 7xx xxx xxx" : undefined
                        }
                        onChange={(e) => setIsp({ [key]: e.target.value })}
                      />
                    )}
                  </Field>
                ))}
                <label className="block sm:col-span-2">
                  <span className="text-[13px] font-medium text-charcoal">
                    Anything else? (optional)
                  </span>
                  <textarea
                    className={`${fieldClass} min-h-[88px]`}
                    value={isp.notes}
                    placeholder="Sites, routes, timing"
                    onChange={(e) => setIsp({ notes: e.target.value })}
                  />
                </label>
              </div>
              {error ? (
                <p className="mt-4 text-[13px] font-medium text-[#EB1260]">
                  {error}
                </p>
              ) : null}
            </>
          ) : checkoutStep === 2 ? (
            <>
              <h2
                id="growth-pane-title"
                className="text-[22px] font-semibold text-ink"
              >
                Review your request
              </h2>
              <p className="mt-2 text-[14px] text-slate">
                Check everything before you request a call.
              </p>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-steel bg-cloud p-4">
                  <h3 className="text-[14px] font-semibold text-ink">
                    Your details
                  </h3>
                  <dl className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
                    <div>
                      <dt className="text-slate">Business</dt>
                      <dd className="font-medium text-ink">{isp.name}</dd>
                    </div>
                    <div>
                      <dt className="text-slate">County</dt>
                      <dd className="font-medium text-ink">{isp.county}</dd>
                    </div>
                    <div>
                      <dt className="text-slate">Contact</dt>
                      <dd className="font-medium text-ink">
                        {isp.contact} · {isp.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate">Email</dt>
                      <dd className="font-medium text-ink">{isp.email}</dd>
                    </div>
                  </dl>
                </div>
                <div className="rounded-2xl border border-steel bg-cloud p-4">
                  <h3 className="text-[14px] font-semibold text-ink">
                    Infrastructure ({cart.length})
                  </h3>
                  <ul className="mt-3 space-y-2 text-[13px]">
                    {cart.map((c) => {
                      const pr = getProduct(c.productId);
                      return (
                        <li key={c.id} className="text-ink">
                          <span className="font-medium">{pr?.name}</span>
                          <span className="text-slate">
                            {" "}
                            · {itemSpec(c)} · {c.plan}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </>
          ) : (
            <>
              <h2
                id="growth-pane-title"
                className="text-[22px] font-semibold text-ink"
              >
                Request a call
              </h2>
              <p className="mt-2 text-[14px] text-slate">
                Confirm these terms so an associate can call you with a written
                quote.
              </p>
              <div className="mt-6 space-y-3">
                <label className="flex items-start gap-3 rounded-2xl border border-steel bg-cloud p-4 text-[13px] leading-[1.45] text-slate">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={terms.data}
                    onChange={(e) => setTerms({ data: e.target.checked })}
                  />
                  <span>
                    <span className="font-medium text-ink">
                      Use of my details.{" "}
                    </span>
                    {CONSENT_DATA}
                  </span>
                </label>
                <label className="flex items-start gap-3 rounded-2xl border border-steel bg-cloud p-4 text-[13px] leading-[1.45] text-slate">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={terms.accurate}
                    onChange={(e) => setTerms({ accurate: e.target.checked })}
                  />
                  <span>
                    <span className="font-medium text-ink">
                      Accurate information.{" "}
                    </span>
                    I confirm the details and cart items I submitted are
                    accurate to the best of my knowledge. Submitting a request
                    does not create a contract; prices and lease terms are
                    confirmed only in a written agreement with SISCOM
                    Technology.
                  </span>
                </label>
              </div>
              {error ? (
                <p className="mt-4 text-[13px] font-medium text-[#EB1260]">
                  {error}
                </p>
              ) : null}
            </>
          )}
        </div>

        {!doneRef ? (
          <div className="flex flex-col-reverse gap-3 border-t border-steel bg-cloud px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <Button type="button" variant="outline" onClick={onBack}>
              {isConfig || checkoutStep === 0 ? "Back" : "Back"}
            </Button>
            <Button
              type="button"
              variant="primary"
              disabled={nextDisabled}
              onClick={onNext}
            >
              {nextLabel}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
