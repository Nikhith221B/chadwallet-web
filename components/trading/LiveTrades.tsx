"use client";

import { useEffect, useState } from "react";
import type { LiveTrade } from "@/types/token";
import {
  DataSourceBadge,
  DataState,
  SectionCard,
} from "@/components/trading/DataState";
import {
  formatCompactNumber,
  formatRelativeTime,
  formatUsd,
  truncateAddress,
} from "@/lib/format";
import { fetchTokenTradesClient } from "@/lib/tokens-client";
import { cn } from "@/lib/utils";

type LiveTradesProps = {
  tokenAddress: string;
};

export function LiveTrades({ tokenAddress }: LiveTradesProps) {
  const [trades, setTrades] = useState<LiveTrade[]>([]);
  const [source, setSource] = useState<"birdeye" | "mock">("mock");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchTokenTradesClient(tokenAddress);
        if (!cancelled) {
          setTrades(result.trades);
          setSource(result.source);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Failed to load trades.",
          );
          setTrades([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [tokenAddress]);

  return (
    <SectionCard
      title="Live trades"
      badge={<DataSourceBadge source={source} />}
    >
      <DataState
        loading={loading}
        error={error}
        empty={!loading && !error && trades.length === 0}
        emptyMessage="No recent trades found."
        loadingMessage="Loading trades…"
      >
        <div className="overflow-hidden rounded-xl border border-white/10">
          <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-3 border-b border-white/10 bg-black/20 px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            <span>Side</span>
            <span className="hidden sm:block">Wallet</span>
            <span className="text-right">Amount</span>
            <span className="text-right">Price</span>
            <span className="text-right">Time</span>
          </div>
          <ul className="divide-y divide-white/5">
            {trades.map((trade, index) => (
              <li
                key={`${trade.signature}-${trade.timestamp}-${index}`}
                className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-3 px-4 py-3 text-sm"
              >
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase",
                    trade.side === "buy"
                      ? "bg-[#39ff14]/10 text-[#39ff14]"
                      : "bg-red-500/10 text-red-400",
                  )}
                >
                  {trade.side}
                </span>
                <span
                  className="hidden font-mono text-zinc-400 sm:block"
                  title={trade.wallet}
                >
                  {truncateAddress(trade.wallet, 4, 4)}
                </span>
                <span className="text-right text-white">
                  {formatCompactNumber(trade.amount)}
                </span>
                <span className="text-right text-zinc-300">
                  {formatUsd(trade.price)}
                </span>
                <span className="text-right text-zinc-500">
                  {formatRelativeTime(trade.timestamp)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </DataState>
    </SectionCard>
  );
}
