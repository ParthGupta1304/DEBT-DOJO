"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { Transaction } from "@solana/web3.js";
import styles from "./page.module.css";

const objectives = [
  {
    id: "payoff",
    title: "Pay Off Debt",
    description: "Aggressively attack your highest interest balances.",
    icon: "gps_fixed",
  },
  {
    id: "freeze",
    title: "No New Spend",
    description: "Absolute freeze on all non-essential transactions.",
    icon: "ac_unit",
  },
  {
    id: "cut",
    title: "Cut EMI Ratio",
    description: "Restructure and reduce your monthly obligations.",
    icon: "content_cut",
  },
];

export default function GoalsPage() {
  const [selectedObjective, setSelectedObjective] = useState<string | null>(null);
  const [targetAmount, setTargetAmount] = useState("");
  const [penaltyStake, setPenaltyStake] = useState("");
  const [duration, setDuration] = useState("90");
  const [isStaking, setIsStaking] = useState(false);
  const [stakeStatus, setStakeStatus] = useState<string | null>(null);
  const [stakeTxSig, setStakeTxSig] = useState<string | null>(null);

  const router = useRouter();
  const { publicKey, sendTransaction, connected, wallet } = useWallet();
  const { connection } = useConnection();

  console.log("[GoalsPage] Rendering. Wallet connected:", connected, "pubkey:", publicKey?.toBase58());

  const handleLockMission = async () => {
    console.log("[GoalsPage] Lock Mission clicked");

    // Validate inputs
    if (!selectedObjective) {
      setStakeStatus("Select an objective first");
      return;
    }
    if (!penaltyStake || parseFloat(penaltyStake) <= 0) {
      setStakeStatus("Enter a penalty stake amount in SOL");
      return;
    }

    // Check wallet connected
    if (!connected || !publicKey) {
      console.log("[GoalsPage] Wallet not connected, prompting user");
      setStakeStatus("Connect your Phantom wallet first (use the button in the navbar)");
      return;
    }

    const amountSOL = parseFloat(penaltyStake);
    if (amountSOL > 10) {
      setStakeStatus("Max 10 SOL on devnet. Keep it small, warrior.");
      return;
    }

    setIsStaking(true);
    setStakeStatus("Building transaction...");

    try {
      // 1. Request unsigned transaction from backend
      console.log("[GoalsPage] Requesting unsigned tx from /api/stake");
      const stakeRes = await fetch("/api/stake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountSOL,
          goalId: selectedObjective,
          userId: publicKey.toBase58(), // using wallet as userId for demo
          userWallet: publicKey.toBase58(),
        }),
      });

      if (!stakeRes.ok) {
        const err = await stakeRes.json();
        console.log("Stake error response:", err);
        throw new Error(err.error || "Failed to build transaction");
      }

      const { transaction: txBase64 } = await stakeRes.json();
      console.log("[GoalsPage] Got unsigned tx, deserializing...");

      // 2. Deserialize and sign with wallet
      const txBuffer = Buffer.from(txBase64, "base64");
      const transaction = Transaction.from(txBuffer);

      setStakeStatus("Approve the transaction in your wallet...");
      console.log("[GoalsPage] Requesting wallet signature...");

      const txSig = await sendTransaction(transaction, connection);
      console.log("[GoalsPage] Transaction sent:", txSig);

      // 3. Confirm with backend
      setStakeStatus("Confirming on Solana devnet...");

      // Wait for confirmation client-side first
      const latestBlockhash = await connection.getLatestBlockhash("confirmed");
      await connection.confirmTransaction(
        { signature: txSig, ...latestBlockhash },
        "confirmed"
      );

      console.log("[GoalsPage] Transaction confirmed, notifying backend...");

      const confirmRes = await fetch("/api/confirm-stake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          signedTx: txBase64, // The backend already has the tx; we pass the sig
          goalId: selectedObjective,
          userId: publicKey.toBase58(),
          amountSOL,
          userWallet: publicKey.toBase58(),
        }),
      });

      if (!confirmRes.ok) {
        // Stake was sent on-chain but backend confirmation failed
        // Still proceed since the SOL is in escrow
        console.warn("[GoalsPage] Backend confirm failed, but tx is on-chain:", txSig);
      }

      setStakeTxSig(txSig);
      setStakeStatus(`${amountSOL} SOL staked. Mission locked.`);

      console.log("[GoalsPage] Stake complete! Navigating to /chat in 2s");

      // Navigate to chat after short delay
      setTimeout(() => {
        router.push("/chat");
      }, 2000);
    } catch (error: any) {
      console.error("[GoalsPage] Staking error:", error);
      setStakeStatus(`Error: ${error.message || "Transaction failed"}`);
    } finally {
      setIsStaking(false);
    }
  };

  const network = process.env.NEXT_PUBLIC_SOLANA_NETWORK || "devnet";

  return (
    <div className={styles.goalsPage}>
      <div className={styles.header}>
        <span className="label-caps text-primary">MISSION BRIEFING</span>
        <h1 style={{ fontSize: 32, marginTop: 8 }}>Define Your Mission</h1>
        <p className="text-muted" style={{ marginTop: 8 }}>
          Select your target, set your stakes, and commit to the discipline.
        </p>
      </div>

      {/* Objective Selection */}
      <div className={styles.section}>
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>Objective Selection</h2>
        <div className={styles.objectiveGrid}>
          {objectives.map((obj) => (
            <button
              key={obj.id}
              className={`card ${styles.objectiveCard} ${
                selectedObjective === obj.id ? styles.objectiveCardSelected : ""
              }`}
              onClick={() => setSelectedObjective(obj.id)}
              id={`objective-${obj.id}`}
            >
              <div className={styles.objectiveIcon}>
                <span className="material-icons">{obj.icon}</span>
              </div>
              <h3 style={{ fontSize: 16, marginBottom: 8 }}>{obj.title}</h3>
              <p className="text-muted" style={{ fontSize: 13, lineHeight: 1.5 }}>
                {obj.description}
              </p>
              {selectedObjective === obj.id && (
                <div className={styles.selectedIndicator}>
                  <span className="material-icons" style={{ fontSize: 16 }}>check</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Target Amount */}
      <div className={styles.section}>
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>Target Amount</h2>
        <div className={styles.inputRow}>
          <div className={styles.currencyInput}>
            <span className={styles.currencySymbol}>$</span>
            <input
              type="text"
              className="input-field"
              placeholder="10,000"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              id="goal-target-amount"
              style={{ paddingLeft: 36 }}
            />
          </div>
        </div>
      </div>

      {/* SOL Penalty Stake */}
      <div className={styles.section}>
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>
          SOL Penalty Stake
          <span className="text-muted" style={{ fontSize: 13, fontWeight: 400, marginLeft: 8 }}>
            (Solana {network})
          </span>
        </h2>
        <p className="text-muted" style={{ fontSize: 14, marginBottom: 16 }}>
          Lock SOL in escrow. Hit your goal → get it back. Fail → it goes to charity. Real stakes. No excuses.
        </p>
        <div className={styles.inputRow}>
          <div className={styles.currencyInput}>
            <span className={styles.currencySymbol} style={{ fontFamily: "var(--font-headline)" }}>◎</span>
            <input
              type="number"
              className="input-field"
              placeholder="0.1"
              value={penaltyStake}
              onChange={(e) => setPenaltyStake(e.target.value)}
              id="goal-penalty-stake"
              style={{ paddingLeft: 36 }}
              step="0.01"
              min="0.01"
              max="10"
            />
          </div>
        </div>
        {!connected && (
          <p style={{ fontSize: 13, color: "var(--color-warning)", marginTop: 12 }}>
            <span className="material-icons" style={{ fontSize: 14, verticalAlign: "middle", marginRight: 4 }}>warning</span>
            Connect your wallet in the navbar to stake SOL
          </p>
        )}
      </div>

      {/* Duration */}
      <div className={styles.section}>
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>Duration</h2>
        <div className={styles.durationGrid}>
          {["30", "60", "90", "180", "365"].map((d) => (
            <button
              key={d}
              className={`${styles.durationBtn} ${
                duration === d ? styles.durationBtnActive : ""
              }`}
              onClick={() => setDuration(d)}
              id={`duration-${d}`}
            >
              {d} days
            </button>
          ))}
        </div>
      </div>

      <div className={styles.commitSection}>
        {/* Status message */}
        {stakeStatus && (
          <div style={{
            padding: "12px 20px",
            marginBottom: 20,
            background: stakeTxSig ? "rgba(74, 124, 89, 0.12)" : "rgba(192, 57, 43, 0.08)",
            border: `1px solid ${stakeTxSig ? "var(--color-success)" : "var(--color-border)"}`,
            fontSize: 14,
            fontFamily: "var(--font-headline)",
            color: stakeTxSig ? "var(--color-success)" : "var(--color-on-surface)",
          }}>
            {stakeStatus}
            {stakeTxSig && (
              <a
                href={`https://explorer.solana.com/tx/${stakeTxSig}?cluster=${network}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  marginTop: 8,
                  fontSize: 12,
                  color: "var(--color-primary-soft)",
                }}
              >
                View on Solana Explorer →
              </a>
            )}
          </div>
        )}

        <p className="text-muted" style={{ fontSize: 14, marginBottom: 20 }}>
          There is no retreat. Once locked, the discipline begins.
        </p>
        <button
          className="btn btn-primary"
          id="goal-lock-mission"
          style={{ padding: "16px 40px" }}
          onClick={handleLockMission}
          disabled={isStaking}
        >
          {isStaking ? (
            <>
              <span className="material-icons" style={{ fontSize: 18, animation: "glowPulse 1s infinite" }}>hourglass_top</span>
              STAKING...
            </>
          ) : (
            <>
              <span className="material-icons" style={{ fontSize: 18 }}>lock</span>
              LOCK MISSION ({penaltyStake || "0"} SOL)
            </>
          )}
        </button>
      </div>
    </div>
  );
}
