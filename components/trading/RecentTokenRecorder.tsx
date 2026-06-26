"use client";

import { useEffect, useRef } from "react";
import { usePrivy } from "@privy-io/react-auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { recordRecentTokenView } from "@/lib/user-api";

type RecentTokenRecorderProps = {
  tokenAddress: string;
  tokenSymbol?: string;
  tokenName?: string;
  tokenLogoUri?: string;
};

export function RecentTokenRecorder({
  tokenAddress,
  tokenSymbol,
  tokenName,
  tokenLogoUri,
}: RecentTokenRecorderProps) {
  const { ready, authenticated, user } = usePrivy();
  const lastRecorded = useRef<string | null>(null);

  useEffect(() => {
    if (
      !ready ||
      !authenticated ||
      !user ||
      !isSupabaseConfigured() ||
      !tokenAddress
    ) {
      return;
    }

    const recordKey = `${user.id}:${tokenAddress}`;
    if (lastRecorded.current === recordKey) {
      return;
    }

    void recordRecentTokenView({
      privyUserId: user.id,
      tokenAddress,
      tokenSymbol,
      tokenName,
      tokenLogoUri,
    })
      .then(() => {
        lastRecorded.current = recordKey;
      })
      .catch(() => {
        // Recent token tracking is best-effort.
      });
  }, [
    authenticated,
    ready,
    tokenAddress,
    tokenLogoUri,
    tokenName,
    tokenSymbol,
    user,
  ]);

  return null;
}
