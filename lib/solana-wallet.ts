"use client";

import type { User } from "@privy-io/react-auth";
import type { ConnectedStandardSolanaWallet } from "@privy-io/react-auth/solana";

export function getSolanaWalletFromUser(user: User | null): string | undefined {
  if (!user) return undefined;

  const linkedSolanaWallet = user.linkedAccounts.find(
    (account) => account.type === "wallet" && account.chainType === "solana",
  );

  if (linkedSolanaWallet?.type === "wallet") {
    return linkedSolanaWallet.address;
  }

  return undefined;
}

export function getSolanaWalletAddress(
  user: User | null,
  wallets: ConnectedStandardSolanaWallet[],
): string | undefined {
  if (wallets[0]?.address) {
    return wallets[0].address;
  }

  return getSolanaWalletFromUser(user);
}
