"use client";

import type { ReactNode } from "react";
import { GrowthCartProvider } from "@/lib/growth-cart";
import { RequestProvider } from "@/lib/request-context";
import { RequestSheet } from "@/components/growth/RequestSheet";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <GrowthCartProvider>
      <RequestProvider>
        {children}
        <RequestSheet />
      </RequestProvider>
    </GrowthCartProvider>
  );
}
