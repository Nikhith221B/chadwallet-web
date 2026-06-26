import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { fetchJupiterQuote, parseHumanAmount } from "@/lib/jupiter";

function isValidMint(mint: string): boolean {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const inputMint = searchParams.get("inputMint")?.trim() ?? "";
  const outputMint = searchParams.get("outputMint")?.trim() ?? "";
  const amount = searchParams.get("amount")?.trim() ?? "";
  const slippageBpsParam = searchParams.get("slippageBps");

  if (!isValidMint(inputMint) || !isValidMint(outputMint)) {
    return jsonError("Valid inputMint and outputMint are required.");
  }

  if (inputMint === outputMint) {
    return jsonError("Input and output mints must differ.");
  }

  if (parseHumanAmount(amount) == null) {
    return jsonError("A valid positive amount is required.");
  }

  let slippageBps = 100;
  if (slippageBpsParam != null) {
    const parsed = Number(slippageBpsParam);
    if (!Number.isFinite(parsed) || parsed < 1 || parsed > 5000) {
      return jsonError("slippageBps must be between 1 and 5000.");
    }
    slippageBps = Math.round(parsed);
  }

  try {
    const result = await fetchJupiterQuote({
      inputMint,
      outputMint,
      amount,
      slippageBps,
    });

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch Jupiter quote.";
    return jsonError(message, 502);
  }
}
