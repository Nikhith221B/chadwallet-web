import { Connection, PublicKey, VersionedTransaction } from "@solana/web3.js";
import { getServerSolanaRpcUrl } from "@/lib/privy-config";

export function getServerConnection(): Connection {
  return new Connection(getServerSolanaRpcUrl(), "confirmed");
}

export async function sendAndConfirmRawTransaction(
  signedTransaction: Uint8Array,
  lastValidBlockHeight?: number,
): Promise<string> {
  const connection = getServerConnection();
  const transaction = VersionedTransaction.deserialize(signedTransaction);
  const blockhash = transaction.message.recentBlockhash;

  let signature: string;
  try {
    signature = await connection.sendRawTransaction(signedTransaction, {
      skipPreflight: false,
      maxRetries: 3,
      preflightCommitment: "confirmed",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to broadcast transaction.";
    throw new Error(message);
  }

  let result;
  if (lastValidBlockHeight != null) {
    result = await connection.confirmTransaction(
      { signature, blockhash, lastValidBlockHeight },
      "confirmed",
    );
  } else {
    result = await connection.confirmTransaction(signature, "confirmed");
  }

  if (result.value.err) {
    throw new Error(`Transaction failed on-chain: ${JSON.stringify(result.value.err)}`);
  }

  return signature;
}

export async function getTokenBalance(
  walletAddress: string,
  mintAddress: string,
): Promise<number> {
  const connection = getServerConnection();
  const owner = new PublicKey(walletAddress);
  const mint = new PublicKey(mintAddress);

  if (mintAddress === "So11111111111111111111111111111111111111112") {
    const lamports = await connection.getBalance(owner);
    return lamports / 1_000_000_000;
  }

  const accounts = await connection.getParsedTokenAccountsByOwner(owner, {
    mint,
  });

  const tokenAmount = accounts.value[0]?.account.data;
  if (
    tokenAmount &&
    "parsed" in tokenAmount &&
    tokenAmount.parsed &&
    typeof tokenAmount.parsed === "object" &&
    "info" in tokenAmount.parsed
  ) {
    const info = tokenAmount.parsed.info as {
      tokenAmount?: { uiAmount?: number | null };
    };
    return info.tokenAmount?.uiAmount ?? 0;
  }

  return 0;
}
