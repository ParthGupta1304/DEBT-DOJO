import { NextRequest, NextResponse } from "next/server";
import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
  clusterApiUrl,
  LAMPORTS_PER_SOL,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import bs58 from "bs58";
import { getStake, updateStakeStatus } from "@/lib/stakes-store";

/**
 * POST /api/release
 * Body: { goalId: string, userId: string, pass: boolean }
 *
 * If pass: escrow → user wallet (full refund)
 * If fail: escrow → charity wallet (penalty donation)
 *
 * Signs with the escrow keypair server-side.
 */
export async function POST(req: NextRequest) {
  console.log("[API /api/release] Received release request");

  try {
    const { goalId, userId, pass } = await req.json();

    console.log("[API /api/release] Params:", { goalId, userId, pass });

    if (!goalId || !userId || typeof pass !== "boolean") {
      console.error("[API /api/release] Missing required fields");
      return NextResponse.json(
        { error: "Missing required fields: goalId, userId, pass (boolean)" },
        { status: 400 }
      );
    }

    // Load stake from store
    const stake = getStake(goalId, userId);
    if (!stake) {
      console.error("[API /api/release] No stake found for", goalId, userId);
      return NextResponse.json(
        { error: "No active stake found for this goal" },
        { status: 404 }
      );
    }

    if (stake.status !== "locked") {
      console.error("[API /api/release] Stake already released:", stake.status);
      return NextResponse.json(
        { error: `Stake already ${stake.status}` },
        { status: 400 }
      );
    }

    // Load escrow keypair
    const escrowPrivateKey = process.env.ESCROW_PRIVATE_KEY;
    if (!escrowPrivateKey) {
      console.error("[API /api/release] ESCROW_PRIVATE_KEY not set");
      return NextResponse.json(
        { error: "Escrow keypair not configured" },
        { status: 500 }
      );
    }

    const escrowKeypair = Keypair.fromSecretKey(bs58.decode(escrowPrivateKey));

    // Determine recipient
    let recipientPubkey: PublicKey;
    let newStatus: "returned" | "donated";

    if (pass) {
      // Return to user
      recipientPubkey = new PublicKey(stake.userWallet);
      newStatus = "returned";
      console.log("[API /api/release] PASS — returning SOL to user:", stake.userWallet);
    } else {
      // Donate to charity
      const charityWallet = process.env.CHARITY_WALLET;
      if (!charityWallet) {
        console.error("[API /api/release] CHARITY_WALLET not set");
        return NextResponse.json(
          { error: "Charity wallet not configured" },
          { status: 500 }
        );
      }
      recipientPubkey = new PublicKey(charityWallet);
      newStatus = "donated";
      console.log("[API /api/release] FAIL — donating SOL to charity:", charityWallet);
    }

    const network = (process.env.NEXT_PUBLIC_SOLANA_NETWORK as "devnet" | "mainnet-beta") || "devnet";
    const connection = new Connection(clusterApiUrl(network), "confirmed");

    const lamports = Math.round(stake.amountSOL * LAMPORTS_PER_SOL);

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: escrowKeypair.publicKey,
        toPubkey: recipientPubkey,
        lamports,
      })
    );

    console.log("[API /api/release] Sending release transaction:", stake.amountSOL, "SOL");

    const txSig = await sendAndConfirmTransaction(connection, transaction, [escrowKeypair], {
      commitment: "confirmed",
    });

    console.log("[API /api/release] Transaction confirmed:", txSig);

    // Update store
    updateStakeStatus(goalId, userId, newStatus);

    const explorerUrl = `https://explorer.solana.com/tx/${txSig}?cluster=${network}`;

    return NextResponse.json({
      txSig,
      explorerUrl,
      pass,
      message: pass
        ? `${stake.amountSOL} SOL returned to your wallet`
        : `${stake.amountSOL} SOL donated to charity`,
    });
  } catch (error: any) {
    console.error("[API /api/release] Error:", error.message);
    return NextResponse.json(
      { error: error.message || "Failed to release stake" },
      { status: 500 }
    );
  }
}
