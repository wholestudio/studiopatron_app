"use client";

import type { ReactNode } from "react";

import { LenisProvider } from "@/shared/components/providers/lenis-provider";
import { QueryProvider } from "@/infra/query/provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <LenisProvider>{children}</LenisProvider>
    </QueryProvider>
  );
}
