"use client";

import { useMemo, type ReactNode } from "react";
import { PrivyProvider as PrivyProviderBase } from "@privy-io/react-auth";
import { toSolanaWalletConnectors } from "@privy-io/react-auth/solana";
import { createSolanaRpc, createSolanaRpcSubscriptions } from "@solana/kit";
import {
  getPrivyAppId,
  getSolanaRpcUrl,
  getSolanaWsUrl,
  isPrivyConfigured,
  isSolanaRpcConfigured,
} from "@/lib/privy-config";

type PrivyProviderProps = {
  children: ReactNode;
};

function PrivySetupWarning() {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-center text-xs text-amber-200">
      Privy is not configured. Add{" "}
      <code className="rounded bg-black/30 px-1">NEXT_PUBLIC_PRIVY_APP_ID</code>{" "}
      to <code className="rounded bg-black/30 px-1">.env.local</code> to enable
      sign-in.
    </div>
  );
}

function SolanaRpcWarning() {
  if (process.env.NODE_ENV !== "development" || !isPrivyConfigured()) {
    return null;
  }

  if (isSolanaRpcConfigured()) return null;

  return (
    <div className="border-b border-red-500/30 bg-red-500/10 px-4 py-2 text-center text-xs text-red-200">
      Solana RPC is not configured. Swaps will fail until you add{" "}
      <code className="rounded bg-black/30 px-1">NEXT_PUBLIC_SOLANA_RPC_URL</code>{" "}
      and{" "}
      <code className="rounded bg-black/30 px-1">ALCHEMY_SOLANA_RPC_URL</code>{" "}
      (same Alchemy or Helius URL) to{" "}
      <code className="rounded bg-black/30 px-1">.env.local</code>, then restart
      the dev server.
    </div>
  );
}

export function PrivyProvider({ children }: PrivyProviderProps) {
  const appId = getPrivyAppId();
  const rpcUrl = getSolanaRpcUrl();
  const wsUrl = getSolanaWsUrl(rpcUrl);

  const solanaConnectors = useMemo(() => toSolanaWalletConnectors(), []);

  if (!isPrivyConfigured() || !appId) {
    return (
      <>
        <PrivySetupWarning />
        {children}
      </>
    );
  }

  return (
    <PrivyProviderBase
      appId={appId}
      config={{
        loginMethods: ["google"],
        appearance: {
          theme: "dark",
          accentColor: "#39ff14",
          walletChainType: "solana-only",
          logo: "/brand/logo/light.png",
        },
        embeddedWallets: {
          solana: {
            createOnLogin: "users-without-wallets",
          },
        },
        externalWallets: {
          solana: {
            connectors: solanaConnectors,
          },
        },
        solana: {
          rpcs: {
            "solana:mainnet": {
              rpc: createSolanaRpc(rpcUrl),
              rpcSubscriptions: createSolanaRpcSubscriptions(wsUrl),
            },
          },
        },
      }}
    >
      <SolanaRpcWarning />
      {children}
    </PrivyProviderBase>
  );
}
