# ChadWallet Web

Polished Solana meme-token landing page and trading dashboard for the ChadWallet challenge. Built with Next.js App Router, TypeScript, and Tailwind CSS.

**Live demo:** _Add your Vercel URL after deploy_

## Features

### Landing page
- ChadWallet-branded hero, animated top/bottom token tickers, and trending grid
- Real trending tokens from **BirdEye** (with mock fallback if API key is missing)
- App showcase, download buttons (iOS + Android), and product flow screenshots
- Mobile navigation menu

### Trading page (`/trade/[address]`)
- Three-column responsive layout: trending sidebar, chart/holders/trades, buy/sell panel
- Live **BirdEye** token detail, OHLCV chart, holders, and recent swaps
- **Jupiter** buy/sell quotes with slippage control and price impact
- Optional **Jupiter swap execution** (mainnet) via Privy embedded wallet + Alchemy RPC
- Position card and watchlist toggle

### Auth & persistence
- **Privy** Google sign-in with auto-created embedded Solana wallet
- **Supabase** profiles, watchlists, recently viewed tokens, and trade history

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| Auth / wallet | Privy (Google + embedded Solana wallet) |
| Market data | BirdEye API |
| Swaps | Jupiter quote + swap API |
| Database | Supabase |
| RPC | Alchemy Solana mainnet |
| Deploy | Vercel |

## Getting started

### 1. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 2. Environment variables

Copy the example file and fill in your keys:

```bash
cp .env.example .env.local
```

| Variable | Required | Notes |
|----------|----------|-------|
| `NEXT_PUBLIC_PRIVY_APP_ID` | Yes | Privy dashboard |
| `BIRDEYE_API_KEY` | Yes | Server-side only |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-side only |
| `NEXT_PUBLIC_SOLANA_RPC_URL` | Yes | Same Alchemy/Helius URL (browser signing) |
| `ALCHEMY_SOLANA_RPC_URL` | Yes | Same URL (server broadcast) |
| `NEXT_PUBLIC_SITE_URL` | Deploy | Production URL (e.g. `https://your-app.vercel.app`) |

### 3. Supabase setup

Run the SQL in your Supabase SQL editor to create `profiles`, `watchlist_items`, `recent_tokens`, and `trade_history` tables. See your Supabase project schema docs for column definitions matching `types/database.ts`.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to **your** GitHub account (see below).
2. Import the repo in [Vercel](https://vercel.com/new).
3. Add all environment variables from `.env.example` in the Vercel project settings.
4. Set `NEXT_PUBLIC_SITE_URL` to your Vercel URL (e.g. `https://chadwallet-web.vercel.app`).
5. In the **Privy dashboard**, add your Vercel domain to allowed origins.
6. Deploy. Vercel runs `npm run build` automatically.

```bash
npm run build   # verify locally before deploy
npm run lint
```

## Push to GitHub

This repo excludes local Cursor docs and AI config files (see `.gitignore`).

```bash
git init
git add .
git commit -m "ChadWallet Web — landing, trading, Jupiter swaps"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/chadwallet-web.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Do **not** commit `.env.local`.

## Known limitations

- **Apple Sign-In** is not enabled (requires paid Apple Developer Program credentials in Privy). Google sign-in is fully supported.
- **Swap execution** is a bonus feature: quotes work without funding; completing an on-chain swap requires a small amount of mainnet SOL in the embedded Privy wallet.
- **BirdEye live trades** may fall back to mock data for some tokens when the API returns no swap history.
- **Embedded wallet only** — external wallets (Phantom, etc.) are not the primary flow.

## Project structure

```txt
app/                  Pages and API routes
components/
  landing/            Landing page
  trading/            Trading dashboard
  auth/               Privy auth UI
  providers/          App providers
  ui/                 Shared UI
lib/                  API clients, formatters, constants
types/                Shared TypeScript types
public/brand/         ChadWallet brand assets
```

## Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Submission notes

- Uses **real Solana mainnet market data** via BirdEye when `BIRDEYE_API_KEY` is set.
- **Jupiter quotes** and optional **swap flow** are implemented end-to-end.
- Minimum deliverable (landing + navigation to trade page) and bonus trading dashboard are both complete.
