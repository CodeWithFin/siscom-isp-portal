"use client";

import { useEffect, useState } from "react";
import { GROWTH_COUNTIES } from "@/lib/growth-catalog";
import {
  CONSENT_DATA,
  REQUEST_KINDS,
  type RequestKind,
} from "@/lib/site-content";
import { useRequest } from "@/lib/request-context";
import { Button } from "@/components/ui/Button";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-steel bg-paper px-3 py-2.5 text-[14px] text-ink outline-none transition focus:border-ink";

export function RequestSheet() {
  const { request, closeRequest } = useRequest();
  const [values, setValues] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{
    ref: string;
    contact: string;
    phone: string;
    kind: RequestKind;
  } | null>(null);

  useEffect(() => {
    if (!request) {
      setValues({});
      setConsent(false);
      setError("");
      setBusy(false);
      setDone(null);
      return;
    }
    const def = REQUEST_KINDS[request.kind];
    const extra = def.extra;
    const initial: Record<string, string> = {
      name: "",
      county: "",
      contact: "",
      phone: "",
      email: "",
      notes: "",
      [extra.k]:
        request.preset ||
        ("o" in extra && extra.o ? extra.o[0] : "") ||
        "",
    };
    setValues(initial);
    setConsent(false);
    setError("");
    setBusy(false);
    setDone(null);
  }, [request]);

  useEffect(() => {
    if (!request) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRequest();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [request, closeRequest]);

  if (!request) return null;

  const def = REQUEST_KINDS[request.kind];
  const extra = def.extra;

  async function submit() {
    if (busy || !consent || !request) return;
    const kind = request.kind;
    const need = ["name", "county", "contact", "phone", "email"] as const;
    for (const k of need) {
      if (!String(values[k] || "").trim()) {
        setError("Fill in all required fields.");
        return;
      }
    }
    if (
      extra.k !== "subs" &&
      !String(values[extra.k] || "").trim()
    ) {
      setError(`Add ${extra.l.toLowerCase()} to continue.`);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          isp: {
            name: values.name.trim(),
            county: values.county.trim(),
            contact: values.contact.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            notes: values.notes.trim(),
          },
          detailKey: extra.k,
          detailLabel: extra.l,
          detailValue: String(values[extra.k] || "").trim(),
          status: def.status,
          consent: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submit failed");
      setDone({
        ref: data.referenceCode as string,
        contact: values.contact.trim(),
        phone: values.phone.trim(),
        kind,
      });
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

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-pane-title"
    >
      <div className="mx-auto flex min-h-full max-w-2xl items-start px-4 py-8 sm:px-6 sm:py-12">
        <div className="w-full rounded-3xl border border-steel bg-paper p-5 shadow-[var(--shadow-graphite-card)] sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <p className="tech-label text-siscom">{def.tag}</p>
            <button
              type="button"
              onClick={closeRequest}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-steel text-[18px] text-ink hover:bg-cloud"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          {done ? (
            <div className="mt-4">
              <p className="tech-label text-slate">{def.status}</p>
              <h2
                id="request-pane-title"
                className="mt-2 text-[22px] font-semibold tracking-tight text-ink sm:text-[28px]"
              >
                Thank you. We&apos;ll be in touch.
              </h2>
              <p className="mt-4 font-[family-name:var(--font-mono)] text-[16px] font-semibold text-ink">
                {done.ref}
              </p>
              <p className="mt-3 text-[14px] leading-[1.5] text-slate">
                A SISCOM associate will contact {done.contact} on {done.phone}.
                {done.kind === "demo"
                  ? " Your free trial of up to 3 months starts when WASP goes live on your network."
                  : ""}
              </p>
              <div className="mt-8">
                <Button type="button" variant="primary" onClick={closeRequest}>
                  Done
                </Button>
              </div>
            </div>
          ) : (
            <>
              <h2
                id="request-pane-title"
                className="mt-2 text-[22px] font-semibold tracking-tight text-ink sm:text-[28px]"
              >
                {def.title}
              </h2>
              <p className="mt-2 text-[14px] text-slate">{def.sub}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[13px] font-medium text-charcoal">
                    ISP / business name
                  </span>
                  <input
                    className={fieldClass}
                    value={values.name || ""}
                    autoComplete="organization"
                    onChange={(e) =>
                      setValues((v) => ({ ...v, name: e.target.value }))
                    }
                  />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-charcoal">
                    County
                  </span>
                  <select
                    className={fieldClass}
                    value={values.county || ""}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, county: e.target.value }))
                    }
                  >
                    <option value="">Select…</option>
                    {GROWTH_COUNTIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-charcoal">
                    {extra.l}
                  </span>
                  {"o" in extra && extra.o ? (
                    <select
                      className={fieldClass}
                      value={values[extra.k] || ""}
                      onChange={(e) =>
                        setValues((v) => ({
                          ...v,
                          [extra.k]: e.target.value,
                        }))
                      }
                    >
                      {extra.o.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className={fieldClass}
                      type={"t" in extra && extra.t === "number" ? "number" : "text"}
                      placeholder={"ph" in extra ? extra.ph : undefined}
                      value={values[extra.k] || ""}
                      onChange={(e) =>
                        setValues((v) => ({
                          ...v,
                          [extra.k]: e.target.value,
                        }))
                      }
                    />
                  )}
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-charcoal">
                    Your name
                  </span>
                  <input
                    className={fieldClass}
                    value={values.contact || ""}
                    autoComplete="name"
                    onChange={(e) =>
                      setValues((v) => ({ ...v, contact: e.target.value }))
                    }
                  />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-charcoal">
                    Phone
                  </span>
                  <input
                    className={fieldClass}
                    type="tel"
                    placeholder="+254 7xx xxx xxx"
                    value={values.phone || ""}
                    autoComplete="tel"
                    onChange={(e) =>
                      setValues((v) => ({ ...v, phone: e.target.value }))
                    }
                  />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-charcoal">
                    Email
                  </span>
                  <input
                    className={fieldClass}
                    type="email"
                    value={values.email || ""}
                    autoComplete="email"
                    onChange={(e) =>
                      setValues((v) => ({ ...v, email: e.target.value }))
                    }
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[13px] font-medium text-charcoal">
                    Anything else? (optional)
                  </span>
                  <textarea
                    className={`${fieldClass} min-h-[88px]`}
                    value={values.notes || ""}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, notes: e.target.value }))
                    }
                  />
                </label>
              </div>

              <label className="mt-5 flex items-start gap-3 text-[13px] leading-[1.45] text-slate">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span>
                  <span className="font-medium text-ink">Use of my details. </span>
                  {CONSENT_DATA}
                </span>
              </label>

              {error ? (
                <p className="mt-4 text-[13px] font-medium text-[#EB1260]">
                  {error}
                </p>
              ) : null}

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button type="button" variant="outline" onClick={closeRequest}>
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  disabled={!consent || busy}
                  onClick={() => void submit()}
                >
                  {busy ? "Sending…" : def.submitLabel}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
