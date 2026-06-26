export type SwapRequest = {
  quoteResponse: unknown;
  userPublicKey: string;
};

export type SwapQuoteParams = {
  inputMint: string;
  outputMint: string;
  amount: string;
  slippageBps?: number;
};

export type TradeHistoryEntry = {
  id: string;
  walletAddress: string;
  inputMint: string;
  outputMint: string;
  inputAmount?: number;
  outputAmount?: number;
  inputSymbol?: string;
  outputSymbol?: string;
  txSignature?: string;
  status: "pending" | "confirmed" | "failed";
  errorMessage?: string;
  createdAt: string;
};
