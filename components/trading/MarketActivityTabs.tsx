"use client";

import { useState } from "react";
import { HoldersList } from "@/components/trading/HoldersList";
import { LiveTrades } from "@/components/trading/LiveTrades";
import { cn } from "@/lib/utils";

type MarketActivityTabsProps = {
  tokenAddress: string;
};

export function MarketActivityTabs({ tokenAddress }: MarketActivityTabsProps) {
  const [tab, setTab] = useState<"trades" | "holders">("trades");

  return (
    <div className="fomo-card space-y-3 p-3 sm:p-4">
      <div className="flex items-center gap-2">
        {([
          { key: "trades", label: "Live trades" },
          { key: "holders", label: "Holders" },
        ] as const).map((item) => (
          <button
            key={item.key}
            type="button"
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold uppercase transition",
              tab === item.key
                ? "border-[#39ff14] bg-[#39ff14] text-black"
                : "border-white/10 text-zinc-400 hover:text-white",
            )}
            onClick={() => setTab(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "trades" ? (
        <LiveTrades tokenAddress={tokenAddress} />
      ) : (
        <HoldersList tokenAddress={tokenAddress} />
      )}
    </div>
  );
}
