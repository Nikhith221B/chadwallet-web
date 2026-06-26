import {
  fetchTokenOhlcv,
  isValidSolanaAddress,
} from "@/lib/birdeye";
import { jsonError, jsonWithSource } from "@/lib/api-response";

const VALID_TYPES = new Set(["1m", "5m", "15m", "1h", "4h", "1d"]);

type RouteContext = {
  params: Promise<{ address: string }>;
};

export async function GET(request: Request, context: RouteContext) {
  const { address } = await context.params;
  const decoded = decodeURIComponent(address);
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") ?? "1h";

  if (!isValidSolanaAddress(decoded)) {
    return jsonError("Invalid token address.", 400);
  }

  if (!VALID_TYPES.has(type)) {
    return jsonError(
      "Invalid type. Use one of: 1m, 5m, 15m, 1h, 4h, 1d.",
      400,
    );
  }

  const { candles, source } = await fetchTokenOhlcv(decoded, type);
  return jsonWithSource(candles, source);
}
