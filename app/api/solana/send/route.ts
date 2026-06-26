import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { sendAndConfirmRawTransaction } from "@/lib/solana";

export async function POST(request: Request) {
  let body: { signedTransaction?: string };
  try {
    body = (await request.json()) as { signedTransaction?: string };
  } catch {
    return jsonError("Invalid JSON body.");
  }

  const encoded = body.signedTransaction?.trim();
  if (!encoded) {
    return jsonError("signedTransaction is required.");
  }

  const lastValidBlockHeightRaw = (body as { lastValidBlockHeight?: number })
    .lastValidBlockHeight;
  const lastValidBlockHeight =
    typeof lastValidBlockHeightRaw === "number" &&
    Number.isFinite(lastValidBlockHeightRaw)
      ? lastValidBlockHeightRaw
      : undefined;

  try {
    const bytes = Buffer.from(encoded, "base64");
    if (bytes.length === 0) {
      return jsonError("signedTransaction is empty.");
    }

    const signature = await sendAndConfirmRawTransaction(
      new Uint8Array(bytes),
      lastValidBlockHeight,
    );

    return NextResponse.json({ signature });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to send transaction.";
    return jsonError(message, 502);
  }
}
