"use client";

import type { ReactNode } from "react";
import { useRequest } from "@/lib/request-context";
import type { RequestKind } from "@/lib/site-content";

export function ReqButton({
  kind,
  preset,
  className = "btn",
  children,
}: {
  kind: RequestKind;
  preset?: string;
  className?: string;
  children: ReactNode;
}) {
  const { openRequest } = useRequest();
  return (
    <button type="button" className={className} onClick={() => openRequest(kind, preset)}>
      {children}
    </button>
  );
}
