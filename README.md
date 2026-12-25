# CryptoWatcher

Real-time cryptocurrency market intelligence platform built with React, TypeScript, and modern web technologies.

![CryptoWatcher](https://img.shields.io/badge/version-2.0.0-blue) ![License](https://img.shields.io/badge/license-MIT-green) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)

## Features

- **Real-Time Market Data** - Live prices, market caps, and volume data for thousands of cryptocurrencies
- **Interactive Charts** - Historical price charts with multiple timeframes (24H, 7D, 30D, 90D, 1Y, All)
- **Portfolio Tracker** - Track your holdings with real-time P&L calculations and allocation breakdown
- **Watchlist** - Fetch saved coins by ID regardless of market rank. Page through 50 at a time and retry or remove unavailable entries.
- **Price Alerts** - Set custom price alerts with above/below conditions
- **Market Intelligence** - Top gainers/losers, trending coins, and market dominance analysis
- **Global Search** - Instant search with keyboard shortcut (Cmd+K / Ctrl+K)
- **Multi-Currency** - View prices in USD, EUR, GBP, BTC, or ETH
- **Dark/Light Theme** - Optimized for both low-light and bright environments
- **Responsive Design** - Full mobile and desktop support with collapsible sidebar
- **Local Persistence** - Portfolio, watchlist, alerts, and preferences saved to localStorage

## Tech Stack

- **React 18** with TypeScript
- **Vite** for lightning-fast builds
- **Tailwind CSS** for styling
- **TanStack Query** for server state management
- **Zustand** for client state with persistence
- **Recharts** for data visualization
- **React Router** for navigation
- **Lucide** for icons
- **CoinGecko API** for market data

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended), npm, or yarn

### Installation

```bash
git clone https://github.com/momenbasel/cryptowatcher.git
cd cryptowatcher
pnpm install
```

### Development

```bash
pnpm dev
```

Opens at [http://localhost:3000](http://localhost:3000)

### Build

```bash
pnpm build
pnpm preview
```

## Architecture

```
src/
  api/          API client (CoinGecko)
  components/   Reusable UI components
  hooks/        Custom React hooks (TanStack Query wrappers)
  pages/        Route-level page components
  store/        Zustand stores with localStorage persistence
  types/        TypeScript type definitions
  utils/        Formatting and utility functions
```

## API Rate Limits

CryptoWatcher uses the free CoinGecko API tier. Data is cached and intelligently refreshed to stay within rate limits:

- Market data: refreshed every 60s
- Global stats: refreshed every 120s
- Trending: refreshed every 5m
- Coin details: cached for 60s

## License

MIT
