import type { SwapQuoteParams } from "@/types/trade";
import { getServerSolanaRpcUrl } from "@/lib/privy-config";

export const JUPITER_QUOTE_URL = "https://lite-api.jup.ag/swap/v1/quote";
export const JUPITER_SWAP_URL = "https://lite-api.jup.ag/swap/v1/swap";
export const SOL_DECIMALS = 9;
export const MAX_TEST_SWAP_SOL = 0.1;

export type JupiterRouteStep = {
  swapInfo?: {
    label?: string;
    ammKey?: string;
    inputMint?: string;
    outputMint?: string;
  };
  percent?: number;
};

export type JupiterQuoteResponse = {
  inputMint: string;
  inAmount: string;
  outputMint: string;
  outAmount: string;
  otherAmountThreshold: string;
  swapMode: string;
  slippageBps: number;
  priceImpactPct: string;
  routePlan?: JupiterRouteStep[];
  contextSlot?: number;
  timeTaken?: number;
  error?: string;
  message?: string;
};

export type JupiterQuoteSummary = {
  inAmountUi: string;
  outAmountUi: string;
  priceImpactPct: number;
  slippageBps: number;
  routeLabels: string[];
  minReceivedUi: string;
};

export type JupiterQuoteResult = {
  quote: JupiterQuoteResponse;
  summary: JupiterQuoteSummary;
};

function isValidMint(mint: string): boolean {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint);
}

export function percentToSlippageBps(percent: number): number {
  return Math.round(percent * 100);
}

export function parseHumanAmount(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;

  return parsed;
}

export function toRawAmount(humanAmount: number, decimals: number): string {
  const raw = Math.floor(humanAmount * 10 ** decimals);
  if (raw <= 0) {
    throw new Error("Amount is too small for this token.");
  }
  return String(raw);
}

export function fromRawAmount(rawAmount: string, decimals: number): number {
  return Number(rawAmount) / 10 ** decimals;
}

export function formatQuoteAmount(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  if (value < 0.000001) return value.toExponential(4);
  if (value >= 1_000_000) return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return value.toLocaleString("en-US", { maximumFractionDigits: maxDecimals });
}

export function summarizeRoute(quote: JupiterQuoteResponse): string[] {
  const labels =
    quote.routePlan
      ?.map((step) => step.swapInfo?.label)
      .filter((label): label is string => Boolean(label)) ?? [];

  return [...new Set(labels)];
}

export function buildQuoteSummary(
  quote: JupiterQuoteResponse,
  inputDecimals: number,
  outputDecimals: number,
): JupiterQuoteSummary {
  const inUi = fromRawAmount(quote.inAmount, inputDecimals);
  const outUi = fromRawAmount(quote.outAmount, outputDecimals);
  const minUi = fromRawAmount(quote.otherAmountThreshold, outputDecimals);

  return {
    inAmountUi: formatQuoteAmount(inUi),
    outAmountUi: formatQuoteAmount(outUi),
    minReceivedUi: formatQuoteAmount(minUi),
    priceImpactPct: Number(quote.priceImpactPct ?? 0),
    slippageBps: quote.slippageBps,
    routeLabels: summarizeRoute(quote),
  };
}

export async function getMintDecimals(mint: string): Promise<number> {
  if (mint === "So11111111111111111111111111111111111111112") {
    return SOL_DECIMALS;
  }

  const rpcUrl = getServerSolanaRpcUrl();

  const { Connection, PublicKey } = await import("@solana/web3.js");
  const connection = new Connection(rpcUrl, "confirmed");
  const accountInfo = await connection.getParsedAccountInfo(new PublicKey(mint));

  const parsed = accountInfo.value?.data;
  if (
    parsed &&
    typeof parsed === "object" &&
    "parsed" in parsed &&
    parsed.parsed &&
    typeof parsed.parsed === "object" &&
    "info" in parsed.parsed &&
    parsed.parsed.info &&
    typeof parsed.parsed.info === "object" &&
    "decimals" in parsed.parsed.info &&
    typeof parsed.parsed.info.decimals === "number"
  ) {
    return parsed.parsed.info.decimals;
  }

  throw new Error("Unable to resolve token decimals.");
}

export async function fetchJupiterQuote(
  params: SwapQuoteParams,
): Promise<JupiterQuoteResult> {
  const { inputMint, outputMint, amount, slippageBps = 100 } = params;

  if (!isValidMint(inputMint) || !isValidMint(outputMint)) {
    throw new Error("Invalid mint address.");
  }

  const humanAmount = parseHumanAmount(amount);
  if (humanAmount == null) {
    throw new Error("Invalid amount.");
  }

  const [inputDecimals, outputDecimals] = await Promise.all([
    getMintDecimals(inputMint),
    getMintDecimals(outputMint),
  ]);

  const rawAmount = toRawAmount(humanAmount, inputDecimals);

  const url = new URL(JUPITER_QUOTE_URL);
  url.searchParams.set("inputMint", inputMint);
  url.searchParams.set("outputMint", outputMint);
  url.searchParams.set("amount", rawAmount);
  url.searchParams.set("slippageBps", String(slippageBps));
  url.searchParams.set("restrictIntermediateTokens", "true");

  const response = await fetch(url.toString(), {
    next: { revalidate: 0 },
  });

  const quote = (await response.json()) as JupiterQuoteResponse;

  if (!response.ok || quote.error) {
    throw new Error(
      quote.error ?? quote.message ?? "Jupiter quote request failed.",
    );
  }

  if (!quote.inAmount || !quote.outAmount) {
    throw new Error("Jupiter returned an incomplete quote.");
  }

  return {
    quote,
    summary: buildQuoteSummary(quote, inputDecimals, outputDecimals),
  };
}

export type JupiterSwapResponse = {
  swapTransaction: string;
  lastValidBlockHeight: number;
  prioritizationFeeLamports?: number;
  error?: string;
  message?: string;
};

export async function fetchJupiterSwapTransaction(
  quoteResponse: JupiterQuoteResponse,
  userPublicKey: string,
): Promise<JupiterSwapResponse> {
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(userPublicKey)) {
    throw new Error("Invalid wallet address.");
  }

  const response = await fetch(JUPITER_SWAP_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      quoteResponse,
      userPublicKey,
      wrapAndUnwrapSol: true,
      dynamicComputeUnitLimit: true,
    }),
    next: { revalidate: 0 },
  });

  const payload = (await response.json()) as JupiterSwapResponse;

  if (!response.ok || payload.error) {
    throw new Error(
      payload.error ?? payload.message ?? "Jupiter swap request failed.",
    );
  }

  if (!payload.swapTransaction) {
    throw new Error("Jupiter returned an incomplete swap transaction.");
  }

  return payload;
}
