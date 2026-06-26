import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import {
  isValidPrivyUserId,
  parsePrivyUserId,
  requireSupabaseService,
} from "@/lib/supabase/api-utils";
import {
  appendTradeHistory,
  listTradeHistory,
} from "@/lib/supabase/user-server";
import type { CreateTradeHistoryBody } from "@/types/database";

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
    const items = await listTradeHistory(privyUserId);
    return NextResponse.json({ items });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load trade history.";
    return jsonError(message, 500);
  }
}

export async function POST(request: Request) {
  const configError = requireSupabaseService();
  if (configError) return configError;

  let body: CreateTradeHistoryBody;
  try {
    body = (await request.json()) as CreateTradeHistoryBody;
  } catch {
    return jsonError("Invalid JSON body.");
  }

  const privyUserId = parsePrivyUserId(body.privyUserId);
  const walletAddress = body.walletAddress?.trim();
  const inputMint = body.inputMint?.trim();
  const outputMint = body.outputMint?.trim();

  if (!privyUserId || !isValidPrivyUserId(privyUserId)) {
    return jsonError("A valid privyUserId is required.");
  }
  if (!walletAddress || !inputMint || !outputMint) {
    return jsonError("walletAddress, inputMint, and outputMint are required.");
  }

  try {
    const item = await appendTradeHistory({
      ...body,
      privyUserId,
      walletAddress,
      inputMint,
      outputMint,
    });

    return NextResponse.json({ item });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to append trade history.";
    return jsonError(message, 500);
  }
}
