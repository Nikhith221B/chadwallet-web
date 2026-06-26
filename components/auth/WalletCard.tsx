"use client";

import dynamic from "next/dynamic";
import { isPrivyConfigured } from "@/lib/privy-config";

const WalletCardInner = dynamic(
  () =>
    import("@/components/auth/WalletCardInner").then(
      (module) => module.WalletCardInner,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-36 animate-pulse rounded-2xl border border-white/10 bg-zinc-900/50" />
    ),
  },
);

export function WalletCard() {
  if (!isPrivyConfigured()) {
    return (
      <div className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-zinc-500">
        Connect Privy in <code>.env.local</code> to enable wallet sign-in.
      </div>
    );
  }

  return <WalletCardInner />;
}
