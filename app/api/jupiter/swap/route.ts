import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import {
  fetchJupiterSwapTransaction,
  type JupiterQuoteResponse,
} from "@/lib/jupiter";

function isValidMint(mint: string): boolean {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint);
}

function isValidPublicKey(value: string): boolean {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value);
}

function isQuoteResponse(value: unknown): value is JupiterQuoteResponse {
  if (!value || typeof value !== "object") return false;
  const quote = value as JupiterQuoteResponse;
  return (
    isValidMint(quote.inputMint) &&
    isValidMint(quote.outputMint) &&
    typeof quote.inAmount === "string" &&
    typeof quote.outAmount === "string"
  );
}

export async function POST(request: Request) {
  let body: { quoteResponse?: unknown; userPublicKey?: string };
  try {
    body = (await request.json()) as {
      quoteResponse?: unknown;
      userPublicKey?: string;
    };
  } catch {
    return jsonError("Invalid JSON body.");
  }

  const userPublicKey = body.userPublicKey?.trim() ?? "";
  if (!isValidPublicKey(userPublicKey)) {
    return jsonError("A valid userPublicKey is required.");
  }

  if (!isQuoteResponse(body.quoteResponse)) {
    return jsonError("A valid Jupiter quoteResponse is required.");
  }

  try {
    const swap = await fetchJupiterSwapTransaction(
      body.quoteResponse,
      userPublicKey,
    );

    return NextResponse.json(swap, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to build Jupiter swap transaction.";
    return jsonError(message, 502);
  }
}
