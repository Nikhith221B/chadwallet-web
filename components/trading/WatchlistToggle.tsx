"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { usePrivy } from "@privy-io/react-auth";
import { Button } from "@/components/ui/Button";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  addToWatchlist,
  fetchWatchlist,
  removeFromWatchlist,
} from "@/lib/user-api";
import { cn } from "@/lib/utils";

type WatchlistToggleProps = {
  tokenAddress: string;
  tokenSymbol?: string;
  tokenName?: string;
  tokenLogoUri?: string;
};

export function WatchlistToggle({
  tokenAddress,
  tokenSymbol,
  tokenName,
  tokenLogoUri,
}: WatchlistToggleProps) {
  const { ready, authenticated, user } = usePrivy();
  const [isWatchlisted, setIsWatchlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const canLoadWatchlist =
    ready &&
    authenticated &&
    Boolean(user) &&
    isSupabaseConfigured() &&
    Boolean(tokenAddress);

  useEffect(() => {
    if (!canLoadWatchlist || !user) {
      return;
    }

    let cancelled = false;

    void fetchWatchlist(user.id)
      .then((items) => {
        if (!cancelled) {
          setIsWatchlisted(
            items.some((item) => item.token_address === tokenAddress),
          );
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsWatchlisted(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [canLoadWatchlist, tokenAddress, user]);

  if (!isSupabaseConfigured()) {
    return null;
  }

  if (!ready || !authenticated) {
    return (
      <Button
        variant="secondary"
        className="gap-2 px-3 py-2 text-xs opacity-60"
        type="button"
        disabled
        aria-label="Sign in to watchlist tokens"
      >
        <Star className="h-4 w-4" />
        Watch
      </Button>
    );
  }

  async function handleToggle() {
    if (!user || isLoading) return;

    setIsLoading(true);
    try {
      if (isWatchlisted) {
        await removeFromWatchlist(user.id, tokenAddress);
        setIsWatchlisted(false);
      } else {
        await addToWatchlist({
          privyUserId: user.id,
          tokenAddress,
          tokenSymbol,
          tokenName,
          tokenLogoUri,
        });
        setIsWatchlisted(true);
      }
    } catch {
      // Keep current state on failure.
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button
      variant="secondary"
      className={cn(
        "gap-2 px-3 py-2 text-xs sm:text-sm",
        isWatchlisted && "border-[#39ff14]/40 text-[#39ff14]",
      )}
      type="button"
      disabled={isLoading}
      aria-label={isWatchlisted ? "Remove from watchlist" : "Add to watchlist"}
      aria-pressed={isWatchlisted}
      onClick={() => void handleToggle()}
    >
      <Star
        className={cn("h-4 w-4", isWatchlisted && "fill-current")}
      />
      {isWatchlisted ? "Watching" : "Watch"}
    </Button>
  );
}
