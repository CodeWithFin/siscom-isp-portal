"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { RequestKind } from "@/lib/site-content";

type RequestState = {
  kind: RequestKind;
  preset?: string;
} | null;

type RequestContextValue = {
  request: RequestState;
  openRequest: (kind: RequestKind, preset?: string) => void;
  closeRequest: () => void;
};

const RequestContext = createContext<RequestContextValue | null>(null);

export function RequestProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<RequestState>(null);

  const openRequest = useCallback((kind: RequestKind, preset?: string) => {
    setRequest({ kind, preset });
  }, []);

  const closeRequest = useCallback(() => setRequest(null), []);

  const value = useMemo(
    () => ({ request, openRequest, closeRequest }),
    [request, openRequest, closeRequest],
  );

  return (
    <RequestContext.Provider value={value}>{children}</RequestContext.Provider>
  );
}

export function useRequest() {
  const ctx = useContext(RequestContext);
  if (!ctx) throw new Error("useRequest must be used within RequestProvider");
  return ctx;
}

export function useRequestOptional() {
  return useContext(RequestContext);
}
