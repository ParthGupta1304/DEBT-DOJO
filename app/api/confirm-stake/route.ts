import { NextRequest, NextResponse } from "next/server";
import { Connection, clusterApiUrl, Transaction } from "@solana/web3.js";
import { saveStake } from "@/lib/stakes-store";

/**
 * POST /api/confirm-stake
 * Body: { signedTx: string (base64), goalId: string, userId: string, amountSOL: number, userWallet: string }
 *
 * Deserializes the signed transaction, sends it to devnet, and saves the stake record.
 */
export async function POST(req: NextRequest) {
  console.log("[API /api/confirm-stake] Received confirmation request");

  try {
    const { signedTx, goalId, userId, amountSOL, userWallet } = await req.json();

    console.log("[API /api/confirm-stake] Params:", { goalId, userId, amountSOL });

    if (!signedTx || !goalId || !userId || !amountSOL || !userWallet) {
      console.error("[API /api/confirm-stake] Missing required fields");
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const network = (process.env.NEXT_PUBLIC_SOLANA_NETWORK as "devnet" | "mainnet-beta") || "devnet";
    const connection = new Connection(clusterApiUrl(network), "confirmed");

    // Deserialize and send the signed transaction
    const txBuffer = Buffer.from(signedTx, "base64");
    const transaction = Transaction.from(txBuffer);

    console.log("[API /api/confirm-stake] Sending transaction to", network);

    const txSig = await connection.sendRawTransaction(transaction.serialize(), {
      skipPreflight: false,
      preflightCommitment: "confirmed",
    });

    console.log("[API /api/confirm-stake] Transaction sent:", txSig);

    // Wait for confirmation
    const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash("confirmed");
    await connection.confirmTransaction(
      { signature: txSig, blockhash, lastValidBlockHeight },
      "confirmed"
    );

    console.log("[API /api/confirm-stake] Transaction confirmed:", txSig);

    // Save to store
    saveStake({
      goalId,
      userId,
      amountSOL,
      txSig,
      userWallet,
      status: "locked",
      createdAt: Date.now(),
    });

    const explorerUrl = `https://explorer.solana.com/tx/${txSig}?cluster=${network}`;

    return NextResponse.json({
      txSig,
      explorerUrl,
      message: `${amountSOL} SOL staked successfully`,
    });
  } catch (error: any) {
    console.error("[API /api/confirm-stake] Error:", error.message);
    return NextResponse.json(
      { error: error.message || "Failed to confirm stake" },
      { status: 500 }
    );
  }
}
