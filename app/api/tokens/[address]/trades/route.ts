import {
  fetchTokenTrades,
  isValidSolanaAddress,
} from "@/lib/birdeye";
import { jsonError, jsonWithSource } from "@/lib/api-response";

type RouteContext = {
  params: Promise<{ address: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const { address } = await context.params;
  const decoded = decodeURIComponent(address);

  if (!isValidSolanaAddress(decoded)) {
    return jsonError("Invalid token address.", 400);
  }

  const { trades, source } = await fetchTokenTrades(decoded);
  return jsonWithSource(trades, source);
}
