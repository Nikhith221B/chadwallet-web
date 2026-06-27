"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDownUp, ExternalLink, Loader2, RefreshCw } from "lucide-react";
import { usePrivy } from "@privy-io/react-auth";
import {
  useSignTransaction,
  useWallets,
} from "@privy-io/react-auth/solana";
import { VersionedTransaction } from "@solana/web3.js";
import { Button } from "@/components/ui/Button";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { SOL_MINT } from "@/lib/constants";
import { formatPercent } from "@/lib/format";
import type { JupiterQuoteResult } from "@/lib/jupiter";
import { MAX_TEST_SWAP_SOL, percentToSlippageBps } from "@/lib/jupiter";
import {
  fetchSwapQuote,
  fetchSwapTransaction,
  sendSignedTransaction,
} from "@/lib/jupiter-client";
import { getSolanaExplorerUrl } from "@/lib/constants";
import { getSolanaWalletAddress } from "@/lib/solana-wallet";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { appendTradeHistory } from "@/lib/user-api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type SwapPanelProps = {
  tokenAddress: string;
  tokenSymbol: string;
  onSwapSuccess?: () => void;
};

type SwapMode = "buy" | "sell";

const SLIPPAGE_PRESETS = [0.5, 1, 2] as const;
const QUICK_BUY_AMOUNTS = ["0.01", "0.05", "0.1"] as const;

type SlippageMode = (typeof SLIPPAGE_PRESETS)[number] | "custom";

type SwapStatus = "idle" | "signing" | "sending" | "success" | "error";

function formatQuoteTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatSwapError(error: unknown): string {
  const message =
    error instanceof Error ? error.message : "Swap failed. Try again.";

  if (/403|forbidden|rate limit|429/i.test(message)) {
    return "Solana RPC blocked the request. Add NEXT_PUBLIC_SOLANA_RPC_URL and ALCHEMY_SOLANA_RPC_URL to .env.local (same Alchemy or Helius URL), restart the dev server, then retry.";
  }

  if (/insufficient|not enough/i.test(message)) {
    return "Insufficient balance for this swap amount plus fees.";
  }

  if (/simulation failed|preflight|blockhash not found|expired/i.test(message)) {
    return "Transaction expired or failed simulation. Refresh the quote and try again with a smaller amount.";
  }

  return message;
}

function toBase64(bytes: Uint8Array): string {
  if (typeof window === "undefined") return "";
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return window.btoa(binary);
}

export function SwapPanel({
  tokenAddress,
  tokenSymbol,
  onSwapSuccess,
}: SwapPanelProps) {
  const { authenticated, user } = usePrivy();
  const { wallets } = useWallets();
  const { signTransaction } = useSignTransaction();

  const [mode, setMode] = useState<SwapMode>("buy");
  const [amount, setAmount] = useState("");
  const [slippageMode, setSlippageMode] = useState<SlippageMode>(1);
  const [customSlippage, setCustomSlippage] = useState("3");
  const [quote, setQuote] = useState<JupiterQuoteResult | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [swapStatus, setSwapStatus] = useState<SwapStatus>("idle");
  const [swapError, setSwapError] = useState<string | null>(null);
  const [txSignature, setTxSignature] = useState<string | null>(null);
  const requestId = useRef(0);

  const debouncedAmount = useDebouncedValue(amount, 450);
  const walletAddress = getSolanaWalletAddress(user, wallets);
  const wallet = wallets[0];

  const inputMint = mode === "buy" ? SOL_MINT : tokenAddress;
  const outputMint = mode === "buy" ? tokenAddress : SOL_MINT;
  const inputSymbol = mode === "buy" ? "SOL" : tokenSymbol;
  const outputSymbol = mode === "buy" ? tokenSymbol : "SOL";

  const slippagePercent = useMemo(() => {
    if (slippageMode === "custom") {
      const parsed = Number(customSlippage);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    }
    return slippageMode;
  }, [customSlippage, slippageMode]);

  const slippageBps = useMemo(() => {
    if (slippagePercent == null) return null;
    return percentToSlippageBps(slippagePercent);
  }, [slippagePercent]);

  const isAmountValid = useMemo(() => {
    const parsed = Number(debouncedAmount);
    return debouncedAmount.trim().length > 0 && Number.isFinite(parsed) && parsed > 0;
  }, [debouncedAmount]);

  const canQuote =
    authenticated &&
    isAmountValid &&
    slippageBps != null &&
    slippageBps >= 1 &&
    slippageBps <= 5000;

  const isHighTestAmount =
    mode === "buy" &&
    Number(amount) > MAX_TEST_SWAP_SOL &&
    Number.isFinite(Number(amount));

  const resetQuoteState = useCallback(() => {
    setQuote(null);
    setQuoteError(null);
    setLastUpdated(null);
    setSwapStatus("idle");
    setSwapError(null);
    setTxSignature(null);
  }, []);

  const loadQuote = useCallback(async () => {
    if (!canQuote || slippageBps == null) {
      setQuote(null);
      setQuoteError(null);
      return;
    }

    const currentRequest = ++requestId.current;
    setIsLoading(true);
    setQuoteError(null);

    try {
      const result = await fetchSwapQuote({
        inputMint,
        outputMint,
        amount: debouncedAmount,
        slippageBps,
      });

      if (currentRequest !== requestId.current) return;

      setQuote(result);
      setLastUpdated(new Date());
      setSwapStatus("idle");
      setSwapError(null);
      setTxSignature(null);
    } catch (error) {
      if (currentRequest !== requestId.current) return;

      setQuote(null);
      setQuoteError(
        error instanceof Error ? error.message : "Failed to fetch quote.",
      );
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, [canQuote, debouncedAmount, inputMint, outputMint, slippageBps]);

  useEffect(() => {
    if (!canQuote) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      void loadQuote().catch(() => {
        if (!cancelled) {
          // loadQuote already sets error state.
        }
      });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [canQuote, loadQuote]);

  const handleModeChange = (value: SwapMode) => {
    setMode(value);
    resetQuoteState();
  };

  const handleExecuteSwap = async () => {
    if (!quote || !wallet || !walletAddress || !user || slippageBps == null) {
      setSwapError("Connect your wallet and fetch a quote before swapping.");
      setSwapStatus("error");
      return;
    }

    setSwapStatus("signing");
    setSwapError(null);
    setTxSignature(null);

    let historyStatus: "pending" | "confirmed" | "failed" = "pending";
    let historyError: string | undefined;
    let confirmedSignature: string | undefined;
    let historyQuote = quote;

    try {
      const freshQuote = await fetchSwapQuote({
        inputMint,
        outputMint,
        amount: debouncedAmount,
        slippageBps: slippageBps!,
      });
      historyQuote = freshQuote;

      const swap = await fetchSwapTransaction({
        quoteResponse: freshQuote.quote,
        userPublicKey: walletAddress,
      });

      setQuote(freshQuote);
      setLastUpdated(new Date());

      const transactionBytes = Uint8Array.from(
        atob(swap.swapTransaction),
        (char) => char.charCodeAt(0),
      );

      VersionedTransaction.deserialize(transactionBytes);

      const { signedTransaction } = await signTransaction({
        transaction: transactionBytes,
        wallet,
        chain: "solana:mainnet",
      });

      setSwapStatus("sending");

      const { signature } = await sendSignedTransaction(
        toBase64(signedTransaction),
        swap.lastValidBlockHeight,
      );

      confirmedSignature = signature;
      historyStatus = "confirmed";
      setTxSignature(signature);
      setSwapStatus("success");
      toast.success("Swap confirmed on mainnet", {
        description: "View the transaction on Solscan.",
        action: {
          label: "Open",
          onClick: () =>
            window.open(getSolanaExplorerUrl(signature), "_blank"),
        },
      });
      onSwapSuccess?.();
    } catch (error) {
      historyStatus = "failed";
      historyError = formatSwapError(error);
      setSwapError(historyError);
      setSwapStatus("error");
      toast.error("Swap failed", { description: historyError });
    } finally {
      if (isSupabaseConfigured() && user) {
        void appendTradeHistory({
          privyUserId: user.id,
          walletAddress,
          inputMint: historyQuote.quote.inputMint,
          outputMint: historyQuote.quote.outputMint,
          inputAmount: Number(amount),
          outputAmount: Number(
            historyQuote.summary.outAmountUi.replace(/,/g, ""),
          ),
          inputSymbol,
          outputSymbol,
          txSignature: confirmedSignature,
          status: historyStatus,
          errorMessage: historyError,
        }).catch(() => {
          // Trade history is best-effort.
        });
      }
    }
  };

  const handlePrimaryAction = async () => {
    if (!quote) {
      await loadQuote();
      return;
    }
    await handleExecuteSwap();
  };

  const routeSummary =
    quote?.summary.routeLabels.join(" → ") || "Route pending";

  const isSwapping = swapStatus === "signing" || swapStatus === "sending";

  return (
    <div id="swap-panel" className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400">
          Buy / Sell
        </h2>
        <div className="flex rounded-full border border-white/10 p-0.5">
          {(["buy", "sell"] as const).map((value) => (
            <button
              key={value}
              type="button"
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold capitalize transition",
                mode === value
                  ? "bg-[#39ff14] text-black"
                  : "text-zinc-400 hover:text-white",
              )}
              onClick={() => handleModeChange(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-zinc-500">
        Real Solana mainnet swap — uses your wallet&apos;s SOL. Success only
        when a Solscan link appears below.
      </p>

      <div className="space-y-3 rounded-xl border border-white/10 bg-black/20 p-4">
        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-wide text-zinc-500">
            You pay
          </span>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-900/80 px-3 py-3">
            <input
              type="number"
              min="0"
              step="any"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              disabled={!authenticated || isSwapping}
              className="min-w-0 flex-1 bg-transparent text-lg font-medium text-white outline-none placeholder:text-zinc-600 disabled:opacity-50"
            />
            <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-sm font-medium text-white">
              {inputSymbol}
            </span>
          </div>
        </label>

        {mode === "buy" && (
          <div className="flex flex-wrap gap-2">
            {QUICK_BUY_AMOUNTS.map((quickAmount) => (
              <button
                key={quickAmount}
                type="button"
                className={cn(
                  "rounded-full border px-3 py-1 text-xs transition",
                  amount === quickAmount
                    ? "border-[#39ff14]/60 bg-[#39ff14]/10 text-[#39ff14]"
                    : "border-white/10 text-zinc-400 hover:text-white",
                )}
                onClick={() => setAmount(quickAmount)}
                disabled={!authenticated || isSwapping}
              >
                {quickAmount} SOL
              </button>
            ))}
          </div>
        )}

        {isHighTestAmount && (
          <p className="text-xs text-amber-300">
            Start with small amounts while testing. Recommended max:{" "}
            {MAX_TEST_SWAP_SOL} SOL.
          </p>
        )}

        <div className="flex justify-center">
          <div className="rounded-full border border-white/10 bg-zinc-900 p-2 text-zinc-400">
            <ArrowDownUp className="h-4 w-4" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-900/40 px-3 py-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs uppercase tracking-wide text-zinc-500">
              You receive
            </p>
            {isLoading && (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#39ff14]" />
            )}
          </div>
          <p className="mt-1 text-lg font-medium text-white">
            {quote?.summary.outAmountUi ?? "—"} {outputSymbol}
          </p>
          {quote && (
            <p className="mt-1 text-xs text-zinc-500">
              Min received: {quote.summary.minReceivedUi} {outputSymbol}
            </p>
          )}
          {!authenticated && (
            <p className="mt-1 text-xs text-zinc-600">
              Sign in to fetch live Jupiter quotes.
            </p>
          )}
          {quoteError && (
            <p className="mt-2 text-xs text-red-400">{quoteError}</p>
          )}
        </div>

        <details className="rounded-lg border border-white/10 bg-zinc-900/40 px-3 py-2">
          <summary className="cursor-pointer text-xs uppercase tracking-wide text-zinc-400">
            Advanced
          </summary>
          <div className="mt-3 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-white/5 bg-zinc-900/50 px-3 py-2">
                <p className="text-zinc-500">Price impact</p>
                <p
                  className={cn(
                    "mt-1 font-medium",
                    (quote?.summary.priceImpactPct ?? 0) > 1
                      ? "text-red-400"
                      : "text-[#39ff14]",
                  )}
                >
                  {quote ? formatPercent(quote.summary.priceImpactPct, 2) : "—"}
                </p>
              </div>
              <div className="rounded-lg border border-white/5 bg-zinc-900/50 px-3 py-2">
                <p className="text-zinc-500">Route</p>
                <p
                  className="mt-1 truncate font-medium text-zinc-300"
                  title={routeSummary}
                >
                  {quote ? routeSummary : "—"}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Slippage
              </p>
              <div className="flex flex-wrap gap-2">
                {SLIPPAGE_PRESETS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    disabled={isSwapping}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs transition",
                      slippageMode === value
                        ? "border-[#39ff14]/50 bg-[#39ff14]/10 text-[#39ff14]"
                        : "border-white/10 text-zinc-400 hover:text-white",
                    )}
                    onClick={() => setSlippageMode(value)}
                  >
                    {value}%
                  </button>
                ))}
                <button
                  type="button"
                  disabled={isSwapping}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs transition",
                    slippageMode === "custom"
                      ? "border-[#39ff14]/50 bg-[#39ff14]/10 text-[#39ff14]"
                      : "border-white/10 text-zinc-400 hover:text-white",
                  )}
                  onClick={() => setSlippageMode("custom")}
                >
                  Custom
                </button>
              </div>
              {slippageMode === "custom" && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0.01"
                    max="50"
                    step="0.01"
                    value={customSlippage}
                    onChange={(event) => setCustomSlippage(event.target.value)}
                    disabled={isSwapping}
                    className="w-full rounded-xl border border-white/10 bg-zinc-900/80 px-3 py-2 text-sm text-white outline-none"
                  />
                  <span className="text-sm text-zinc-500">%</span>
                </div>
              )}
            </div>
          </div>
        </details>

        <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span>
            {lastUpdated
              ? `Quote updated ${formatQuoteTime(lastUpdated)}`
              : "Quote refreshes as you type"}
          </span>
          <button
            type="button"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:text-white disabled:opacity-40"
            disabled={!canQuote || isLoading || isSwapping}
            onClick={() => void loadQuote()}
            aria-label="Refresh quote"
          >
            <RefreshCw className={cn("h-3 w-3", isLoading && "animate-spin")} />
          </button>
        </div>

        <Button
          type="button"
          className="w-full"
          disabled={
            !authenticated ||
            !wallet ||
            !canQuote ||
            isLoading ||
            isSwapping ||
            swapStatus === "success"
          }
          onClick={() => void handlePrimaryAction()}
        >
          {!quote
            ? "Get quote"
            : swapStatus === "signing"
            ? "Confirm in wallet…"
            : swapStatus === "sending"
              ? "Sending transaction…"
              : swapStatus === "success"
                ? "Swap complete"
                : mode === "buy"
                  ? `Buy ${tokenSymbol}`
                  : `Sell ${tokenSymbol}`}
        </Button>

        {swapStatus === "success" && txSignature && (
          <p className="text-xs text-[#39ff14]">
            Swap confirmed on mainnet.
          </p>
        )}

        {swapError && (
          <p className="text-xs text-red-400">{swapError}</p>
        )}

        {txSignature && (
          <a
            href={getSolanaExplorerUrl(txSignature)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[#39ff14] hover:underline"
          >
            View on Solscan
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
