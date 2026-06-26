import type { JupiterQuoteResponse, JupiterSwapResponse } from "@/lib/jupiter";

export type QuoteApiResponse = {
  quote: JupiterQuoteResponse;
  summary: import("@/lib/jupiter").JupiterQuoteSummary;
};

async function parseJson<T>(response: Response): Promise<T> {
  const body = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    throw new Error(body.error ?? "Request failed.");
  }
  return body;
}

export async function fetchSwapQuote(params: {
  inputMint: string;
  outputMint: string;
  amount: string;
  slippageBps: number;
}): Promise<QuoteApiResponse> {
  const search = new URLSearchParams({
    inputMint: params.inputMint,
    outputMint: params.outputMint,
    amount: params.amount,
    slippageBps: String(params.slippageBps),
  });

  const response = await fetch(`/api/jupiter/quote?${search.toString()}`);
  return parseJson<QuoteApiResponse>(response);
}

export async function fetchSwapTransaction(params: {
  quoteResponse: JupiterQuoteResponse;
  userPublicKey: string;
}): Promise<JupiterSwapResponse> {
  const response = await fetch("/api/jupiter/swap", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });

  return parseJson<JupiterSwapResponse>(response);
}

export async function sendSignedTransaction(
  signedTransactionBase64: string,
  lastValidBlockHeight?: number,
): Promise<{ signature: string }> {
  const response = await fetch("/api/solana/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      signedTransaction: signedTransactionBase64,
      lastValidBlockHeight,
    }),
  });

  return parseJson<{ signature: string }>(response);
}

export async function fetchTokenBalance(
  wallet: string,
  mint: string,
): Promise<number> {
  const search = new URLSearchParams({ wallet, mint });
  const response = await fetch(`/api/solana/balance?${search.toString()}`);
  const data = await parseJson<{ balance: number }>(response);
  return data.balance;
}
