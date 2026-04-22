/**
 * Generate a new Solana Keypair for escrow use.
 * Run once: npx ts-node scripts/make-wallet.ts
 * Then save the output to your .env.local
 */

import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";

const keypair = Keypair.generate();

console.log("=== DebtDojo Escrow Wallet ===");
console.log("");
console.log("ESCROW_PRIVATE_KEY=" + bs58.encode(keypair.secretKey));
console.log("NEXT_PUBLIC_ESCROW_PUBKEY=" + keypair.publicKey.toBase58());
console.log("");
console.log("Add both lines to your .env.local file.");
console.log("Fund this wallet on devnet: https://faucet.solana.com");
