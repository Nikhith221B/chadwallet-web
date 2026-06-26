"use client";

import { useEffect, useRef } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { useWallets } from "@privy-io/react-auth/solana";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getSolanaWalletAddress } from "@/lib/solana-wallet";
import { upsertProfile } from "@/lib/user-api";

function getProfileFields(user: NonNullable<ReturnType<typeof usePrivy>["user"]>) {
  const googleAccount = user.google;
  const emailAccount = user.email;

  return {
    email:
      googleAccount?.email ??
      emailAccount?.address ??
      user.apple?.email ??
      undefined,
    name: googleAccount?.name ?? undefined,
  };
}

export function ProfileSync() {
  const { ready, authenticated, user } = usePrivy();
  const { wallets } = useWallets();
  const lastSyncKey = useRef<string | null>(null);

  useEffect(() => {
    if (!ready || !authenticated || !user || !isSupabaseConfigured()) {
      return;
    }

    const walletAddress = getSolanaWalletAddress(user, wallets);
    const syncKey = `${user.id}:${walletAddress ?? ""}`;
    if (lastSyncKey.current === syncKey) {
      return;
    }

    const { email, name } = getProfileFields(user);

    void upsertProfile({
      privyUserId: user.id,
      walletAddress,
      email,
      name,
    })
      .then(() => {
        lastSyncKey.current = syncKey;
      })
      .catch(() => {
        // Profile sync is best-effort until Supabase env is configured.
      });
  }, [authenticated, ready, user, wallets]);

  return null;
}
