import { jsonError } from "@/lib/api-response";
import { isSupabaseServiceConfigured } from "@/lib/supabase/config";

export function requireSupabaseService() {
  if (!isSupabaseServiceConfigured()) {
    return jsonError("Supabase is not configured on the server.", 503);
  }
  return null;
}

export function parsePrivyUserId(
  value: string | null | undefined,
): string | null {
  const trimmed = value?.trim();
  return trimmed || null;
}

export function isValidPrivyUserId(value: string): boolean {
  return value.length >= 8 && value.length <= 128;
}
