"use client";

import { useEffect, useState } from "react";
import type { Holder } from "@/types/token";
import {
  DataSourceBadge,
  DataState,
  SectionCard,
} from "@/components/trading/DataState";
import {
  formatCompactNumber,
  formatCompactUsd,
  formatPercent,
  truncateAddress,
} from "@/lib/format";
import { fetchTokenHoldersClient } from "@/lib/tokens-client";

type HoldersListProps = {
  tokenAddress: string;
};

export function HoldersList({ tokenAddress }: HoldersListProps) {
  const [holders, setHolders] = useState<Holder[]>([]);
  const [source, setSource] = useState<"birdeye" | "mock">("mock");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchTokenHoldersClient(tokenAddress);
        if (!cancelled) {
          setHolders(result.holders);
          setSource(result.source);
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Failed to load holders.",
          );
          setHolders([]);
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
      title="Top holders"
      badge={<DataSourceBadge source={source} />}
    >
      <DataState
        loading={loading}
        error={error}
        empty={!loading && !error && holders.length === 0}
        emptyMessage="No holder data available."
        loadingMessage="Loading holders…"
      >
        <div className="overflow-hidden rounded-xl border border-white/10">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-3 border-b border-white/10 bg-black/20 px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-zinc-500">
            <span>Wallet</span>
            <span className="text-right">Amount</span>
            <span className="hidden text-right sm:block">Value</span>
            <span className="text-right">Share</span>
          </div>
          <ul className="divide-y divide-white/5">
            {holders.map((holder, index) => (
              <li
                key={`${holder.owner}-${index}`}
                className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-3 px-4 py-3 text-sm"
              >
                <span
                  className="font-mono text-zinc-300"
                  title={holder.owner}
                >
                  {truncateAddress(holder.owner, 6, 4)}
                </span>
                <span className="text-right text-white">
                  {formatCompactNumber(holder.amount)}
                </span>
                <span className="hidden text-right text-zinc-400 sm:block">
                  {formatCompactUsd(holder.valueUsd)}
                </span>
                <span className="text-right text-[#39ff14]">
                  {formatPercent(holder.percentage, 1)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </DataState>
    </SectionCard>
  );
}
