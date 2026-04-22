import { NextRequest, NextResponse } from "next/server";
import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
  clusterApiUrl,
  LAMPORTS_PER_SOL,
} from "@solana/web3.js";

/**
 * POST /api/stake
 * Body: { amountSOL: number, goalId: string, userId: string, userWallet: string }
 *
 * Builds an unsigned SOL transfer from user → escrow.
 * Returns the transaction serialized as base64 for the client to sign.
 */
export async function POST(req: NextRequest) {
  console.log("[API /api/stake] Received stake request");

  try {
    const { amountSOL, goalId, userId, userWallet } = await req.json();

    console.log("Stake route hit");
    console.log("Body:", { amountSOL, goalId, userId });
    console.log("Escrow key exists:", !!process.env.ESCROW_PRIVATE_KEY);
    console.log("[API /api/stake] Params:", { amountSOL, goalId, userId, userWallet });

    if (!amountSOL || !goalId || !userId || !userWallet) {
      console.error("[API /api/stake] Missing required fields");
      return NextResponse.json(
        { error: "Missing required fields: amountSOL, goalId, userId, userWallet" },
        { status: 400 }
      );
    }

    if (amountSOL <= 0 || amountSOL > 10) {
      console.error("[API /api/stake] Invalid amount:", amountSOL);
      return NextResponse.json(
        { error: "Amount must be between 0 and 10 SOL (devnet limit)" },
        { status: 400 }
      );
    }

    const escrowPubkey = process.env.NEXT_PUBLIC_ESCROW_PUBKEY;
    if (!escrowPubkey) {
      console.error("[API /api/stake] NEXT_PUBLIC_ESCROW_PUBKEY not set");
      return NextResponse.json(
        { error: "Escrow wallet not configured" },
        { status: 500 }
      );
    }

    const network = (process.env.NEXT_PUBLIC_SOLANA_NETWORK as "devnet" | "mainnet-beta") || "devnet";
    const connection = new Connection(clusterApiUrl(network), "confirmed");

    console.log("[API /api/stake] Building transaction on", network);

    const fromPubkey = new PublicKey(userWallet);
    const toPubkey = new PublicKey(escrowPubkey);
    const lamports = Math.round(amountSOL * LAMPORTS_PER_SOL);

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey,
        toPubkey,
        lamports,
      })
    );

    // Get recent blockhash
    const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash("confirmed");
    transaction.recentBlockhash = blockhash;
    transaction.lastValidBlockHeight = lastValidBlockHeight;
    transaction.feePayer = fromPubkey;

    // Serialize unsigned for client to sign
    const serializedTx = transaction
      .serialize({ requireAllSignatures: false })
      .toString("base64");

    console.log("[API /api/stake] Transaction built successfully, size:", serializedTx.length);

    return NextResponse.json({
      transaction: serializedTx,
      message: `Transfer ${amountSOL} SOL to escrow`,
    });
  } catch (error: any) {
    console.error("[API /api/stake] Error:", error.message);
    return NextResponse.json(
      { error: error.message || "Failed to build stake transaction" },
      { status: 500 }
    );
  }
}
