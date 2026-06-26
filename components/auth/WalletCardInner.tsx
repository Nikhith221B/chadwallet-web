"use client";

import { useEffect, useState } from "react";
import { Copy, LogOut, User, Wallet } from "lucide-react";
import { useLogout, usePrivy } from "@privy-io/react-auth";
import { useCreateWallet, useWallets } from "@privy-io/react-auth/solana";
import { Button } from "@/components/ui/Button";
import { truncateAddress } from "@/lib/format";
import { getSolanaWalletAddress } from "@/lib/solana-wallet";

export function WalletCardInner() {
  const { ready, authenticated, user } = usePrivy();
  const { logout } = useLogout();
  const { wallets } = useWallets();
  const { createWallet } = useCreateWallet();
  const [copied, setCopied] = useState(false);
  const [isCreatingWallet, setIsCreatingWallet] = useState(false);

  const walletAddress = getSolanaWalletAddress(user, wallets);
  const displayName =
    user?.google?.name ??
    user?.apple?.email ??
    user?.email?.address ??
    "Trader";

  useEffect(() => {
    if (!ready || !authenticated || walletAddress || isCreatingWallet) return;

    let cancelled = false;

    async function ensureWallet() {
      setIsCreatingWallet(true);
      try {
        await createWallet();
      } catch {
        // User may cancel wallet creation.
      } finally {
        if (!cancelled) setIsCreatingWallet(false);
      }
    }

    void ensureWallet();

    return () => {
      cancelled = true;
    };
  }, [
    authenticated,
    createWallet,
    isCreatingWallet,
    ready,
    walletAddress,
  ]);

  async function copyAddress() {
    if (!walletAddress) return;
    await navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  if (!ready) {
    return (
      <div className="h-36 animate-pulse rounded-2xl border border-white/10 bg-zinc-900/50" />
    );
  }

  if (!authenticated) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-4 text-sm text-zinc-400">
        Sign in from the header to view your Solana wallet and positions.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#39ff14]/10 text-[#39ff14]">
            <User className="h-5 w-5" />
          </div>
          <div>
            <p className="font-medium text-white">{displayName}</p>
            <p className="text-xs text-zinc-500">Connected via Privy</p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="px-3 py-2"
          type="button"
          onClick={() => logout()}
        >
          <LogOut className="h-4 w-4" />
        </Button>
      </div>

      <div className="rounded-xl border border-white/5 bg-black/20 p-3">
        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wide text-zinc-500">
          <Wallet className="h-3.5 w-3.5" />
          Solana wallet
        </div>
        {walletAddress ? (
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-sm text-white" title={walletAddress}>
              {truncateAddress(walletAddress, 6, 6)}
            </p>
            <Button
              variant="secondary"
              className="px-3 py-1.5 text-xs"
              type="button"
              onClick={() => void copyAddress()}
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        ) : (
          <p className="text-sm text-zinc-400">
            {isCreatingWallet
              ? "Creating embedded wallet..."
              : "No Solana wallet connected yet."}
          </p>
        )}
      </div>
    </div>
  );
}
