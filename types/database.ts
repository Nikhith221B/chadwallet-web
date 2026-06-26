export type Profile = {
  id: string;
  privy_user_id: string;
  wallet_address: string | null;
  email: string | null;
  name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type WatchlistItem = {
  id: string;
  profile_id: string;
  token_address: string;
  token_symbol: string | null;
  token_name: string | null;
  token_logo_uri: string | null;
  created_at: string;
};

export type RecentToken = {
  id: string;
  profile_id: string;
  token_address: string;
  token_symbol: string | null;
  token_name: string | null;
  token_logo_uri: string | null;
  viewed_at: string;
};

export type PositionCache = {
  id: string;
  profile_id: string;
  wallet_address: string;
  token_address: string;
  token_symbol: string | null;
  token_name: string | null;
  balance: number;
  value_usd: number;
  pnl_usd: number;
  pnl_percent: number;
  updated_at: string;
};

export type UpsertProfileBody = {
  privyUserId: string;
  walletAddress?: string;
  email?: string;
  name?: string;
  avatarUrl?: string;
};

export type TokenRefBody = {
  privyUserId: string;
  tokenAddress: string;
  tokenSymbol?: string;
  tokenName?: string;
  tokenLogoUri?: string;
};

export type TradeHistory = {
  id: string;
  profile_id: string | null;
  wallet_address: string;
  input_mint: string;
  output_mint: string;
  input_amount: number | null;
  output_amount: number | null;
  input_symbol: string | null;
  output_symbol: string | null;
  tx_signature: string | null;
  status: string;
  error_message: string | null;
  created_at: string;
};

export type CreateTradeHistoryBody = {
  privyUserId: string;
  walletAddress: string;
  inputMint: string;
  outputMint: string;
  inputAmount?: number;
  outputAmount?: number;
  inputSymbol?: string;
  outputSymbol?: string;
  txSignature?: string;
  status?: string;
  errorMessage?: string;
};
