import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import {
  isValidPrivyUserId,
  parsePrivyUserId,
  requireSupabaseService,
} from "@/lib/supabase/api-utils";
import {
  addWatchlistItem,
  listWatchlist,
  removeWatchlistItem,
} from "@/lib/supabase/user-server";
import type { TokenRefBody } from "@/types/database";

export async function GET(request: Request) {
  const configError = requireSupabaseService();
  if (configError) return configError;

  const privyUserId = parsePrivyUserId(
    new URL(request.url).searchParams.get("privyUserId"),
  );

  if (!privyUserId || !isValidPrivyUserId(privyUserId)) {
    return jsonError("A valid privyUserId query param is required.");
  }

  try {
    const items = await listWatchlist(privyUserId);
    return NextResponse.json({ items });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load watchlist.";
    return jsonError(message, 500);
  }
}

export async function POST(request: Request) {
  const configError = requireSupabaseService();
  if (configError) return configError;

  let body: TokenRefBody;
  try {
    body = (await request.json()) as TokenRefBody;
  } catch {
    return jsonError("Invalid JSON body.");
  }

  const privyUserId = parsePrivyUserId(body.privyUserId);
  const tokenAddress = body.tokenAddress?.trim();

  if (!privyUserId || !isValidPrivyUserId(privyUserId)) {
    return jsonError("A valid privyUserId is required.");
  }
  if (!tokenAddress) {
    return jsonError("tokenAddress is required.");
  }

  try {
    const item = await addWatchlistItem(privyUserId, {
      tokenAddress,
      tokenSymbol: body.tokenSymbol?.trim(),
      tokenName: body.tokenName?.trim(),
      tokenLogoUri: body.tokenLogoUri?.trim(),
    });

    return NextResponse.json({ item });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to add watchlist item.";
    return jsonError(message, 500);
  }
}

export async function DELETE(request: Request) {
  const configError = requireSupabaseService();
  if (configError) return configError;

  let body: Pick<TokenRefBody, "privyUserId" | "tokenAddress">;
  try {
    body = (await request.json()) as Pick<
      TokenRefBody,
      "privyUserId" | "tokenAddress"
    >;
  } catch {
    return jsonError("Invalid JSON body.");
  }

  const privyUserId = parsePrivyUserId(body.privyUserId);
  const tokenAddress = body.tokenAddress?.trim();

  if (!privyUserId || !isValidPrivyUserId(privyUserId)) {
    return jsonError("A valid privyUserId is required.");
  }
  if (!tokenAddress) {
    return jsonError("tokenAddress is required.");
  }

  try {
    await removeWatchlistItem(privyUserId, tokenAddress);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to remove watchlist item.";
    return jsonError(message, 500);
  }
}
