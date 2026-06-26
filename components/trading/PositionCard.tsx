"use client";

import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { usePrivy } from "@privy-io/react-auth";
import { useWallets } from "@privy-io/react-auth/solana";
import { fetchTokenBalance } from "@/lib/jupiter-client";
import {
  formatCompactUsd,
  formatPercent,
  formatTokenAmount,
} from "@/lib/format";
import { getSolanaWalletAddress } from "@/lib/solana-wallet";

type PositionCardProps = {
  tokenAddress: string;
  tokenSymbol: string;
  tokenPrice?: number;
  refreshNonce?: number;
};

export function PositionCard({
  tokenAddress,
  tokenSymbol,
  tokenPrice,
  refreshNonce = 0,
}: PositionCardProps) {
  const { ready, authenticated, user } = usePrivy();
  const { wallets } = useWallets();
  const [balance, setBalance] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const walletAddress = getSolanaWalletAddress(user, wallets);
  const canLoadBalance = ready && authenticated && Boolean(walletAddress);

  useEffect(() => {
    if (!canLoadBalance || !walletAddress) {
      return;
    }

    let cancelled = false;
    const activeWallet = walletAddress;

    const timer = window.setTimeout(() => {
      void (async () => {
        setIsLoading(true);
        setError(null);

        try {
          const nextBalance = await fetchTokenBalance(
            activeWallet,
            tokenAddress,
          );
          if (!cancelled) {
            setBalance(nextBalance);
          }
        } catch (loadError) {
          if (!cancelled) {
            setBalance(null);
            setError(
              loadError instanceof Error
                ? loadError.message
                : "Failed to load balance.",
            );
          }
        } finally {
          if (!cancelled) {
            setIsLoading(false);
          }
        }
      })();
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [canLoadBalance, refreshNonce, tokenAddress, walletAddress]);

  if (!ready) {
    return (
      <div className="h-28 animate-pulse rounded-xl border border-white/10 bg-zinc-900/50" />
    );
  }

  if (!authenticated) {
    return (
      <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-500">
        Sign in to track your {tokenSymbol} position.
      </div>
    );
  }

  const valueUsd =
    balance != null && tokenPrice != null ? balance * tokenPrice : null;

  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-400">
        <TrendingUp className="h-4 w-4" />
        Your position
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-zinc-500">Balance</span>
          <span className="font-medium text-white">
            {!walletAddress
              ? "No wallet"
              : isLoading
                ? "Loading…"
                : `${formatTokenAmount(balance ?? 0)} ${tokenSymbol}`}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-zinc-500">Value</span>
          <span className="font-medium text-white">
            {formatCompactUsd(valueUsd ?? 0)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-zinc-500">Avg entry</span>
          <span className="font-medium text-zinc-400">—</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-zinc-500">PnL</span>
          <span className="font-medium text-zinc-400">
            {formatPercent(0)} ({formatCompactUsd(0)})
          </span>
        </div>
      </div>

      {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
    </div>
  );
}
