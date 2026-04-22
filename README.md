<p align="center">
  <img src="public/logo.png" alt="DebtDojo Logo" width="120" />
</p>

<h1 align="center">DebtDojo</h1>

<p align="center">
  <strong>Financial Discipline. No Excuses.</strong><br/>
  AI coaching + blockchain-enforced accountability to eliminate your debt.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2.4-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Solana-Devnet-9945FF?logo=solana" alt="Solana" />
  <img src="https://img.shields.io/badge/Clerk-Auth-6C47FF?logo=clerk" alt="Clerk" />
  <img src="https://img.shields.io/badge/Gemini-AI-4285F4?logo=google" alt="Gemini AI" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript" alt="TypeScript" />
</p>

---

## 🥋 What is DebtDojo?

DebtDojo is a **behavioral finance platform** that combines an AI sensei, real crypto stakes, and brutal accountability to help Gen-Z and millennials conquer debt.

> _"Budgeting apps track your failures silently. DebtDojo makes failure expensive."_

### The Flow

1. **Set a Mission** — Choose a financial objective (pay off debt, freeze spending, cut EMI ratio)
2. **Stake SOL** — Lock real Solana tokens into an on-chain escrow via Phantom Wallet
3. **Get Coached** — An AI Sensei analyzes your spending and holds you accountable with zero mercy
4. **Face The Verdict** — Upload your bank statements. AI judges pass or fail
5. **Consequences** — Hit your goal → SOL returned. Fail → automatically donated to charity

---

## ✨ Features

| Feature | Description |
|---|---|
| **🏯 Dojo Floor** | Mission control dashboard — total debt, monthly payments, interest saved, projected freedom date |
| **💬 Sensei Chat** | AI-powered financial coach that interrogates your spending and demands accountability |
| **⚖️ The Verdict** | Upload bank statements for AI-driven judgment — pass/fail with category-level breakdowns |
| **🔥 The Roast** | Weekly shame report roasting every wasteful transaction line-by-line |
| **🎯 Mission Goals** | Set objectives with durations (30–365 days) and penalty stake amounts |
| **💎 SOL Staking** | On-chain Solana escrow via Phantom wallet — fully transparent and verifiable on Solana Explorer |
| **🔐 Auth** | Clerk authentication with dark theme, OAuth support, and protected routes |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| **Language** | TypeScript 5 |
| **Styling** | CSS Modules + Custom Design System (Japanese dojo aesthetic) |
| **Authentication** | [Clerk](https://clerk.com) (v7 with dark theme) |
| **Blockchain** | [Solana](https://solana.com) (Web3.js, Wallet Adapter, Phantom) |
| **AI** | [Google Gemini](https://ai.google.dev) (2.5 Flash) |
| **Fonts** | Space Grotesk, Inter, Noto Serif (Google Fonts) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- A [Clerk](https://clerk.com) account (free tier works)
- A [Phantom Wallet](https://phantom.app) browser extension (for Solana staking)

### 1. Clone the Repository

```bash
git clone https://github.com/ParthGupta1304/DEBT-DOJO.git
cd DEBT-DOJO
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/signin
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/signup
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard

# Solana
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_ESCROW_PUBKEY=your_escrow_public_key
ESCROW_PRIVATE_KEY=[your_escrow_keypair_array]
CHARITY_WALLET=charity_wallet_public_key

# Gemini AI
GEMINI_API_KEY=your_gemini_api_key
```

> **Generating an Escrow Keypair:**
> ```bash
> npx ts-node scripts/generate-keypair.ts
> ```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
DEBT-DOJO/
├── app/
│   ├── api/
│   │   ├── stake/            # POST — Build unsigned SOL transfer to escrow
│   │   ├── confirm-stake/    # POST — Confirm and record stake on-chain
│   │   └── release/          # POST — Return SOL (pass) or donate (fail)
│   ├── chat/                 # Sensei Chat AI interface
│   ├── components/
│   │   ├── Navbar.tsx        # Auth-aware navigation (Clerk Show/UserButton)
│   │   ├── Sidebar.tsx       # App sidebar navigation
│   │   ├── FallingLeaves.tsx # Animated cherry blossom background
│   │   ├── WalletProvider.tsx# Solana wallet adapter context
│   │   └── WalletButton.tsx  # Phantom connect button
│   ├── dashboard/            # Dojo Floor — mission control
│   ├── goals/                # Mission setup + SOL staking flow
│   ├── roast/                # Weekly spending roast
│   ├── verdict/              # Bank statement upload + AI judgment
│   ├── signin/[[...signin]]/ # Clerk Sign In
│   ├── signup/[[...signup]]/ # Clerk Sign Up
│   ├── layout.tsx            # Root layout (ClerkProvider + WalletProvider)
│   ├── page.tsx              # Landing page
│   └── globals.css           # Design system + Japanese dojo theme
├── lib/
│   └── stakes-store.ts       # In-memory stake records (replace with DB)
├── proxy.ts                  # Route protection middleware (Clerk)
├── scripts/
│   └── generate-keypair.ts   # Solana escrow keypair generator
└── public/
    ├── mascot.png            # DebtDojo mascot
    ├── sensei.png            # Sensei avatar
    └── logo.png              # Brand logo
```

---

## 🔄 Solana Staking Flow

```
┌──────────┐     POST /api/stake      ┌──────────────┐
│  Client   │ ───────────────────────► │  Build Tx    │
│ (Phantom) │                          │  (unsigned)  │
└──────────┘                          └──────┬───────┘
     │                                        │
     │◄──── base64 serialized tx ─────────────┘
     │
     │  User signs in Phantom
     │
     ▼
┌──────────┐     POST /api/confirm     ┌──────────────┐
│  Client   │ ───────────────────────► │  Confirm &   │
│           │                          │  Record      │
└──────────┘                          └──────────────┘
     │
     │  ... time passes (30-365 days) ...
     │
     ▼
┌──────────┐     POST /api/release     ┌──────────────┐
│  Verdict  │ ───────────────────────► │  Pass: → User│
│  (AI)     │                          │  Fail: → 🎗️  │
└──────────┘                          └──────────────┘
```

- **Pass**: Escrow wallet sends SOL back to the user's wallet
- **Fail**: Escrow wallet sends SOL to the configured charity wallet
- All transactions are verifiable on [Solana Explorer](https://explorer.solana.com/?cluster=devnet)

---

## 🎨 Design Philosophy

DebtDojo uses a **Japanese dojo-inspired dark theme** with:

- Kanji characters as visual anchors (武 武士道 罰 恥)
- Asanoha geometric pattern backgrounds
- A crimson + obsidian color palette
- Falling cherry blossom particle animation
- Military-grade typography (Space Grotesk headlines)
- Blade divider accents throughout the UI

---

## 👥 Team

- **Parth Gupta** — [GitHub](https://github.com/ParthGupta1304)

---

## 📄 License

This project is licensed under the ISC License.

---

<p align="center">
  <strong>DebtDojo</strong> — Financial Discipline. No Excuses. 🥋
</p>
