import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { getTokenBalance } from "@/lib/solana";

function isValidAddress(value: string): boolean {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wallet = searchParams.get("wallet")?.trim() ?? "";
  const mint = searchParams.get("mint")?.trim() ?? "";

  if (!isValidAddress(wallet) || !isValidAddress(mint)) {
    return jsonError("Valid wallet and mint query params are required.");
  }

  try {
    const balance = await getTokenBalance(wallet, mint);
    return NextResponse.json({ balance });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load token balance.";
    return jsonError(message, 502);
  }
}
