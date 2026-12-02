import type { ReactNode } from "react";

const STEPS = ["Cart", "Your ISP", "Financing", "Review", "Terms"] as const;
const STEPS_SHORT = ["Cart", "ISP", "Finance", "Review", "Terms"] as const;

export function CheckoutProgress({
  step,
  title = (
    <>
      SISCOM <span className="text-siscom">CHECKOUT</span>
    </>
  ),
}: {
  step: number;
  title?: ReactNode;
}) {
  const current = Math.max(0, Math.min(STEPS.length - 1, step));

  return (
    <div
      className="w-full"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={STEPS.length}
      aria-valuenow={current + 1}
      aria-label={`Step ${current + 1} of ${STEPS.length}: ${STEPS[current]}`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="tech-label text-slate">{title}</p>
        <p className="text-[12px] font-medium text-slate">
          Step {current + 1} of {STEPS.length}
        </p>
      </div>
      <div className="mt-4 flex gap-1.5">
        {STEPS.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <div key={s} className="min-w-0 flex-1">
              <div className="relative h-1.5 overflow-hidden rounded-full bg-steel/80">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-out ${
                    done || active
                      ? "bg-[radial-gradient(97.54%_50.91%_at_50%_2.46%,#7B1B3D_0%,#EB1260_100%)]"
                      : "bg-transparent"
                  } ${active ? "shadow-[0_0_12px_rgba(235,18,96,0.35)]" : ""}`}
                  style={{ width: done || active ? "100%" : "0%" }}
                />
              </div>
              <p
                className={`mt-2 truncate text-[10px] font-medium transition-colors duration-300 sm:text-[11px] ${
                  done
                    ? "text-siscom"
                    : active
                      ? "text-ink"
                      : "text-slate/45"
                }`}
              >
                <span className="hidden sm:inline">
                  <span className="tabular-nums">{i + 1}.</span> {s}
                </span>
                <span className="sm:hidden">{STEPS_SHORT[i]}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { STEPS as CHECKOUT_STEPS };
