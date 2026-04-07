import { useNavigate } from 'react-router-dom'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency, formatPercent, cn } from '@/utils/format'
import { useSettingsStore } from '@/store/settings'
import type { CoinMarket } from '@/types'

interface TopMoversProps {
  coins: CoinMarket[]
}

export default function TopMovers({ coins }: TopMoversProps) {
  const navigate = useNavigate()
  const currency = useSettingsStore((s) => s.currency)

  const sorted = [...coins].sort(
    (a, b) =>
      Math.abs(b.price_change_percentage_24h ?? 0) -
      Math.abs(a.price_change_percentage_24h ?? 0)
  )

  const gainers = sorted.filter((c) => (c.price_change_percentage_24h ?? 0) > 0).slice(0, 4)
  const losers = sorted.filter((c) => (c.price_change_percentage_24h ?? 0) < 0).slice(0, 4)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Top Gainers</h3>
        </div>
        <div className="space-y-3">
          {gainers.map((coin) => (
            <button
              key={coin.id}
              onClick={() => navigate(`/coin/${coin.id}`)}
              className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/5"
            >
              <img src={coin.image} alt="" className="h-8 w-8 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{coin.symbol.toUpperCase()}</p>
                <p className="text-xs text-zinc-500">
                  {formatCurrency(coin.current_price, currency)}
                </p>
              </div>
              <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                {formatPercent(coin.price_change_percentage_24h)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
        <div className="mb-4 flex items-center gap-2">
          <TrendingDown className="h-4 w-4 text-red-400" />
          <h3 className="text-sm font-semibold text-white">Top Losers</h3>
        </div>
        <div className="space-y-3">
          {losers.map((coin) => (
            <button
              key={coin.id}
              onClick={() => navigate(`/coin/${coin.id}`)}
              className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-white/5"
            >
              <img src={coin.image} alt="" className="h-8 w-8 rounded-full" />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{coin.symbol.toUpperCase()}</p>
                <p className="text-xs text-zinc-500">
                  {formatCurrency(coin.current_price, currency)}
                </p>
              </div>
              <span
                className={cn(
                  'rounded-lg bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-400'
                )}
              >
                {formatPercent(coin.price_change_percentage_24h)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
