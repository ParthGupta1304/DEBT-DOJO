import { Keypair } from "@solana/web3.js";

const kp = Keypair.generate();
console.log('ESCROW_PRIVATE_KEY=' + JSON.stringify(Array.from(kp.secretKey)));
console.log('NEXT_PUBLIC_ESCROW_PUBKEY=' + kp.publicKey.toBase58());
