import type {
  Profile,
  RecentToken,
  TokenRefBody,
  TradeHistory,
  UpsertProfileBody,
  WatchlistItem,
} from "@/types/database";

async function parseJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error ?? "Request failed.");
  }
  return data;
}

export async function upsertProfile(
  body: UpsertProfileBody,
): Promise<Profile> {
  const response = await fetch("/api/user/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await parseJson<{ profile: Profile }>(response);
  return data.profile;
}

export async function fetchWatchlist(
  privyUserId: string,
): Promise<WatchlistItem[]> {
  const response = await fetch(
    `/api/user/watchlist?privyUserId=${encodeURIComponent(privyUserId)}`,
  );
  const data = await parseJson<{ items: WatchlistItem[] }>(response);
  return data.items;
}

export async function addToWatchlist(body: TokenRefBody): Promise<WatchlistItem> {
  const response = await fetch("/api/user/watchlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await parseJson<{ item: WatchlistItem }>(response);
  return data.item;
}

export async function removeFromWatchlist(
  privyUserId: string,
  tokenAddress: string,
): Promise<void> {
  const response = await fetch("/api/user/watchlist", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ privyUserId, tokenAddress }),
  });

  await parseJson<{ ok: boolean }>(response);
}

export async function recordRecentTokenView(
  body: TokenRefBody,
): Promise<RecentToken> {
  const response = await fetch("/api/user/recent-tokens", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await parseJson<{ item: RecentToken }>(response);
  return data.item;
}

export async function fetchRecentTokens(
  privyUserId: string,
): Promise<RecentToken[]> {
  const response = await fetch(
    `/api/user/recent-tokens?privyUserId=${encodeURIComponent(privyUserId)}`,
  );
  const data = await parseJson<{ items: RecentToken[] }>(response);
  return data.items;
}

export async function fetchTradeHistory(
  privyUserId: string,
): Promise<TradeHistory[]> {
  const response = await fetch(
    `/api/user/trade-history?privyUserId=${encodeURIComponent(privyUserId)}`,
  );
  const data = await parseJson<{ items: TradeHistory[] }>(response);
  return data.items;
}

export async function appendTradeHistory(
  body: import("@/types/database").CreateTradeHistoryBody,
): Promise<TradeHistory> {
  const response = await fetch("/api/user/trade-history", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await parseJson<{ item: TradeHistory }>(response);
  return data.item;
}
