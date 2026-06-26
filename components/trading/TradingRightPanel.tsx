"use client";

import { useState } from "react";
import { WalletCard } from "@/components/auth/WalletCard";
import { PositionCard } from "@/components/trading/PositionCard";
import { SwapPanel } from "@/components/trading/SwapPanel";

type TradingRightPanelProps = {
  tokenAddress: string;
  tokenSymbol: string;
  tokenPrice?: number;
};

export function TradingRightPanel({
  tokenAddress,
  tokenSymbol,
  tokenPrice,
}: TradingRightPanelProps) {
  const [refreshNonce, setRefreshNonce] = useState(0);

  return (
    <div className="space-y-4">
      <WalletCard />
      <SwapPanel
        tokenAddress={tokenAddress}
        tokenSymbol={tokenSymbol}
        onSwapSuccess={() => setRefreshNonce((value) => value + 1)}
      />
      <PositionCard
        tokenAddress={tokenAddress}
        tokenSymbol={tokenSymbol}
        tokenPrice={tokenPrice}
        refreshNonce={refreshNonce}
      />
    </div>
  );
}
