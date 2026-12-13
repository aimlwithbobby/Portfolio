"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

export function SiteChrome({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();

  if (searchParams.get("embed") === "1") {
    return null;
  }

  return <>{children}</>;
}