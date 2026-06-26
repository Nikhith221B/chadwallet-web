"use client";

import type { ReactNode } from "react";

type SupabaseProviderProps = {
  children: ReactNode;
};

/** Supabase provider — wired in Phase 4. */
export function SupabaseProvider({ children }: SupabaseProviderProps) {
  return <>{children}</>;
}
