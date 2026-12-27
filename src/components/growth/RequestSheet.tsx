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
            <div className="mt-2 flex flex-col items-center text-center">
              {/* Success ring + check */}
              <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-[#EB1260]/10" />
                <div className="absolute inset-[6px] rounded-full bg-[#EB1260]/15" />
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#EB1260] shadow-[0_0_24px_rgba(235,18,96,0.45)]">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-5 w-5"
                    aria-hidden
                  >
                    <path
                      d="M4 10.5l4.5 4.5 7.5-9"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <p className="tech-label text-[#EB1260]">{def.status}</p>
              <h2
                id="request-pane-title"
                className="mt-2 text-[24px] font-semibold tracking-tight text-ink sm:text-[30px]"
              >
                Thank you. We&apos;ll be in touch.
              </h2>
              <p className="mt-3 max-w-[38ch] text-[14px] leading-[1.55] text-slate">
                A SISCOM associate will contact{" "}
                <span className="font-medium text-ink">{done.contact}</span> on{" "}
                <span className="font-medium text-ink">{done.phone}</span>.
                {done.kind === "demo"
                  ? " Your free trial of up to 3 months starts when ISPHub goes live on your network."
                  : ""}
              </p>

              {/* Reference badge */}
              <div className="mt-6 flex w-full items-center justify-between gap-3 rounded-xl border border-steel bg-cloud px-4 py-3">
                <span className="font-[family-name:var(--font-mono)] text-[13px] font-semibold tracking-widest text-ink">
                  {done.ref}
                </span>
                <button
                  type="button"
                  onClick={() => void navigator.clipboard.writeText(done.ref)}
                  className="shrink-0 rounded-lg border border-steel bg-paper px-3 py-1 text-[12px] font-medium text-slate transition hover:border-ink hover:text-ink"
                  aria-label="Copy reference"
                >
                  Copy
                </button>
              </div>

              <div className="mt-8 flex w-full flex-wrap justify-center gap-3">
                {done.kind === "event" && values.event?.startsWith("Jan 2027") ? (
                  <a
                    className="inline-flex min-h-12 items-center rounded-[35px] border border-[#EB1260] px-[22px] text-[14px] font-medium text-ink hover:bg-[#F8E8F0]"
                    download="siscom-isp-meetup.ics"
                    href={`data:text/calendar;charset=utf-8,${encodeURIComponent(
                      [
                        "BEGIN:VCALENDAR",
                        "VERSION:2.0",
                        "PRODID:-//SISCOM//ISP meetups//EN",
                        "BEGIN:VEVENT",
                        "UID:isp-meetup-20270126@siscom.tech",
                        "DTSTAMP:20270101T000000Z",
                        "DTSTART;VALUE=DATE:20270126",
                        "SUMMARY:SISCOM ISP meetup",
                        "LOCATION:PAIX Data Centres",
                        "END:VEVENT",
                        "END:VCALENDAR",
                      ].join("\r\n"),
                    )}`}
                  >
                    Add to calendar
                  </a>
                ) : null}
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
