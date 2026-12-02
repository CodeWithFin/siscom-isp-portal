"use client";

import { Button } from "./ui/Button";

export function AnnouncementStrip() {
  return (
    <div className="w-full bg-navy px-4 py-2.5">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 sm:justify-between">
        <p className="text-center text-[12px] leading-snug font-medium text-white/90 sm:text-left sm:text-[13px]">
          For Tier 4 and 5 ISPs · Growth and working capital from KES 100,000 to
          KES 10 million.
        </p>
        <Button
          href="/check"
          variant="primary"
          className="!hidden !min-h-8 shrink-0 !px-4 !text-[12px] sm:!inline-flex"
        >
          Check now
        </Button>
      </div>
    </div>
  );
}
