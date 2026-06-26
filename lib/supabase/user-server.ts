import type {
  CreateTradeHistoryBody,
  Profile,
  RecentToken,
  TradeHistory,
  UpsertProfileBody,
  WatchlistItem,
} from "@/types/database";
import { createServiceClient } from "@/lib/supabase/server";

export async function getProfileByPrivyId(
  privyUserId: string,
): Promise<Profile | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("privy_user_id", privyUserId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data as Profile | null;
}

export async function upsertProfileRecord(
  body: UpsertProfileBody,
): Promise<Profile> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        privy_user_id: body.privyUserId,
        wallet_address: body.walletAddress ?? null,
        email: body.email ?? null,
        name: body.name ?? null,
        avatar_url: body.avatarUrl ?? null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "privy_user_id" },
    )
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Profile;
}

export async function requireProfileId(privyUserId: string): Promise<string> {
  const profile = await getProfileByPrivyId(privyUserId);
  if (!profile) {
    throw new Error("Profile not found. Sign in and sync your profile first.");
  }
  return profile.id;
}

export async function listWatchlist(
  privyUserId: string,
): Promise<WatchlistItem[]> {
  const profileId = await requireProfileId(privyUserId);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("watchlists")
    .select("*")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as WatchlistItem[];
}

export async function addWatchlistItem(
  privyUserId: string,
  item: {
    tokenAddress: string;
    tokenSymbol?: string;
    tokenName?: string;
    tokenLogoUri?: string;
  },
): Promise<WatchlistItem> {
  const profileId = await requireProfileId(privyUserId);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("watchlists")
    .upsert(
      {
        profile_id: profileId,
        token_address: item.tokenAddress,
        token_symbol: item.tokenSymbol ?? null,
        token_name: item.tokenName ?? null,
        token_logo_uri: item.tokenLogoUri ?? null,
      },
      { onConflict: "profile_id,token_address" },
    )
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as WatchlistItem;
}

export async function removeWatchlistItem(
  privyUserId: string,
  tokenAddress: string,
): Promise<void> {
  const profileId = await requireProfileId(privyUserId);
  const supabase = createServiceClient();
  const { error } = await supabase
    .from("watchlists")
    .delete()
    .eq("profile_id", profileId)
    .eq("token_address", tokenAddress);

  if (error) {
    throw new Error(error.message);
  }
}

export async function recordRecentToken(
  privyUserId: string,
  item: {
    tokenAddress: string;
    tokenSymbol?: string;
    tokenName?: string;
    tokenLogoUri?: string;
  },
): Promise<RecentToken> {
  const profileId = await requireProfileId(privyUserId);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("recent_tokens")
    .upsert(
      {
        profile_id: profileId,
        token_address: item.tokenAddress,
        token_symbol: item.tokenSymbol ?? null,
        token_name: item.tokenName ?? null,
        token_logo_uri: item.tokenLogoUri ?? null,
        viewed_at: new Date().toISOString(),
      },
      { onConflict: "profile_id,token_address" },
    )
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as RecentToken;
}

export async function listRecentTokens(
  privyUserId: string,
): Promise<RecentToken[]> {
  const profileId = await requireProfileId(privyUserId);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("recent_tokens")
    .select("*")
    .eq("profile_id", profileId)
    .order("viewed_at", { ascending: false })
    .limit(20);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as RecentToken[];
}

export async function listTradeHistory(
  privyUserId: string,
): Promise<TradeHistory[]> {
  const profileId = await requireProfileId(privyUserId);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("trade_history")
    .select("*")
    .eq("profile_id", profileId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as TradeHistory[];
}

export async function appendTradeHistory(
  body: CreateTradeHistoryBody,
): Promise<TradeHistory> {
  const profileId = await requireProfileId(body.privyUserId);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("trade_history")
    .insert({
      profile_id: profileId,
      wallet_address: body.walletAddress,
      input_mint: body.inputMint,
      output_mint: body.outputMint,
      input_amount: body.inputAmount ?? null,
      output_amount: body.outputAmount ?? null,
      input_symbol: body.inputSymbol ?? null,
      output_symbol: body.outputSymbol ?? null,
      tx_signature: body.txSignature ?? null,
      status: body.status ?? "pending",
      error_message: body.errorMessage ?? null,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as TradeHistory;
}
