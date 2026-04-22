"use client";

import dynamic from "next/dynamic";

// WalletMultiButton uses browser APIs, so it must be loaded client-only
const WalletMultiButton = dynamic(
  () =>
    import("@solana/wallet-adapter-react-ui").then(
      (mod) => mod.WalletMultiButton
    ),
  { ssr: false }
);

export default function WalletButton() {
  return (
    <WalletMultiButton
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        color: "var(--color-on-surface)",
        fontFamily: "var(--font-headline)",
        fontSize: "12px",
        fontWeight: 700,
        letterSpacing: "0.08em",
        height: "38px",
        borderRadius: 0,
        padding: "0 16px",
      }}
    />
  );
}
