export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (url) return url.replace(/\/$/, "");
  return "http://localhost:3000";
}

export const SITE_NAME = "ChadWallet";
export const SITE_DESCRIPTION =
  "Discover trending Solana meme tokens, trade fast, and track your bags with ChadWallet.";
