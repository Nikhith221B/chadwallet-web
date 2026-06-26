const DEFAULT_PUBLIC_RPC = "https://solana-rpc.publicnode.com";

export function getPrivyAppId(): string | undefined {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID?.trim();
  return appId || undefined;
}

/** Client-visible RPC URL (required for Privy wallet signing in the browser). */
export function getSolanaRpcUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SOLANA_RPC_URL?.trim() ||
    process.env.ALCHEMY_SOLANA_RPC_URL?.trim() ||
    DEFAULT_PUBLIC_RPC
  );
}

/** Server-side RPC URL for sending and confirming transactions. */
export function getServerSolanaRpcUrl(): string {
  return (
    process.env.ALCHEMY_SOLANA_RPC_URL?.trim() ||
    process.env.NEXT_PUBLIC_SOLANA_RPC_URL?.trim() ||
    DEFAULT_PUBLIC_RPC
  );
}

export function getSolanaWsUrl(rpcUrl: string): string {
  if (rpcUrl.startsWith("https://")) {
    return rpcUrl.replace("https://", "wss://");
  }
  if (rpcUrl.startsWith("http://")) {
    return rpcUrl.replace("http://", "ws://");
  }
  return "wss://api.mainnet-beta.solana.com";
}

export function isPrivyConfigured(): boolean {
  return Boolean(getPrivyAppId());
}

export function isSolanaRpcConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SOLANA_RPC_URL?.trim() ||
      process.env.ALCHEMY_SOLANA_RPC_URL?.trim(),
  );
}
