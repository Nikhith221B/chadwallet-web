"use client";

import dynamic from "next/dynamic";
import { isPrivyConfigured } from "@/lib/privy-config";

const AuthButtonInner = dynamic(
  () =>
    import("@/components/auth/AuthButtonInner").then(
      (module) => module.AuthButtonInner,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-9 w-24 animate-pulse rounded-full bg-zinc-800" />
    ),
  },
);

type AuthButtonProps = {
  compact?: boolean;
};

export function AuthButton({ compact = false }: AuthButtonProps) {
  if (!isPrivyConfigured()) {
    return (
      <span className="hidden text-xs text-zinc-500 sm:inline">
        Auth unavailable
      </span>
    );
  }

  return <AuthButtonInner compact={compact} />;
}
