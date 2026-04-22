"use client";

import { useState } from "react";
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

      {/* Penalty Stake */}
      <div className={styles.section}>
        <h2 style={{ fontSize: 20, marginBottom: 20 }}>Penalty Stake</h2>
        <div className={styles.inputRow}>
          <div className={styles.currencyInput}>
            <span className={styles.currencySymbol}>$</span>
            <input
              type="text"
              className="input-field"
              placeholder="500"
              value={penaltyStake}
              onChange={(e) => setPenaltyStake(e.target.value)}
              id="goal-penalty-stake"
              style={{ paddingLeft: 36 }}
            />
          </div>
        </div>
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
        <p className="text-muted" style={{ fontSize: 14, marginBottom: 20 }}>
          There is no retreat. Once locked, the discipline begins.
        </p>
        <button className="btn btn-primary" id="goal-lock-mission" style={{ padding: "16px 40px" }}>
          <span className="material-icons" style={{ fontSize: 18 }}>lock</span>
          LOCK MISSION
        </button>
      </div>
    </div>
  );
}
