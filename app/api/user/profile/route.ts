import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import {
  isValidPrivyUserId,
  parsePrivyUserId,
  requireSupabaseService,
} from "@/lib/supabase/api-utils";
import { upsertProfileRecord } from "@/lib/supabase/user-server";
import type { UpsertProfileBody } from "@/types/database";

export async function POST(request: Request) {
  const configError = requireSupabaseService();
  if (configError) return configError;

  let body: UpsertProfileBody;
  try {
    body = (await request.json()) as UpsertProfileBody;
  } catch {
    return jsonError("Invalid JSON body.");
  }

  const privyUserId = parsePrivyUserId(body.privyUserId);
  if (!privyUserId || !isValidPrivyUserId(privyUserId)) {
    return jsonError("A valid privyUserId is required.");
  }

  try {
    const profile = await upsertProfileRecord({
      privyUserId,
      walletAddress: body.walletAddress?.trim(),
      email: body.email?.trim(),
      name: body.name?.trim(),
      avatarUrl: body.avatarUrl?.trim(),
    });

    return NextResponse.json({ profile });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upsert profile.";
    return jsonError(message, 500);
  }
}
