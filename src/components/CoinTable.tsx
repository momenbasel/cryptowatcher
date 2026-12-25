import { Link, useNavigate } from 'react-router-dom'
import { Star } from 'lucide-react'
import { formatCurrency, formatPercent, cn } from '@/utils/format'
import { useWatchlistStore } from '@/store/watchlist'
import { useSettingsStore } from '@/store/settings'
import SparklineChart from './SparklineChart'
import type { CoinMarket } from '@/types'

interface CoinTableProps {
  coins: CoinMarket[]
  loading?: boolean
  compact?: boolean
}

export default function CoinTable({ coins, loading, compact }: CoinTableProps) {
  const navigate = useNavigate()
  const currency = useSettingsStore((s) => s.currency)
  const { toggle, ids: watchlistIds } = useWatchlistStore()

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="h-16 animate-pulse rounded-xl bg-white/5" />
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/5 text-xs font-medium text-zinc-500">
            <th className="w-8 pb-3 sm:w-10"><span className="sr-only">Watchlist</span></th>
            <th className="hidden pb-3 pl-2 text-left sm:table-cell">#</th>
            <th className="pb-3 text-left">Name</th>
            <th className="pb-3 text-right">Price</th>
            {!compact && <th className="hidden pb-3 text-right sm:table-cell">1h %</th>}
            <th className="pb-3 text-right">24h %</th>
            {!compact && <th className="hidden pb-3 text-right sm:table-cell">7d %</th>}
            {!compact && <th className="hidden pb-3 text-right lg:table-cell">Market Cap</th>}
            {!compact && <th className="hidden pb-3 text-right xl:table-cell">Volume (24h)</th>}
            {!compact && <th className="hidden pb-3 text-right xl:table-cell">Last 7 Days</th>}
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => {
            const isWatchlisted = watchlistIds.includes(coin.id)
            return (
              <tr
                key={coin.id}
                onClick={() => navigate(`/coin/${coin.id}`)}
                className="group cursor-pointer border-b border-white/[0.02] transition-colors hover:bg-white/[0.03]"
              >
                <td className="py-3.5">
                  <button
                    aria-label={`Watch ${coin.name}`}
                    aria-pressed={isWatchlisted}
                    onClick={(e) => {
                      e.stopPropagation()
                      toggle(coin.id)
                    }}
                    className="rounded-lg p-2 transition-colors hover:bg-white/10"
                  >
                    <Star
                      className={cn(
                        'h-4 w-4',
                        isWatchlisted ? 'fill-amber-400 text-amber-400' : 'text-zinc-600'
                      )}
                    />
                  </button>
                </td>
                <td className="hidden py-3.5 pl-2 pr-3 text-sm text-zinc-400 sm:table-cell">{coin.market_cap_rank}</td>
                <td className="py-3.5">
                  <Link to={`/coin/${coin.id}`} onClick={(event) => event.stopPropagation()} className="flex items-center gap-3 pr-2">
                    <img
                      src={coin.image}
                      alt=""
                      className="hidden h-8 w-8 rounded-full sm:block"
                      loading="lazy"
                    />
                    <div>
                      <span className="break-all text-sm font-semibold text-white">{coin.name}</span>
                      <span className="block break-all text-xs text-zinc-400 lg:ml-2 lg:inline">
                        {coin.symbol.toUpperCase()}
                      </span>
                    </div>
                  </Link>
                </td>
                <td className="py-3.5 text-right font-mono text-sm font-medium text-white">
                  {formatCurrency(coin.current_price, currency)}
                </td>
                {!compact && (
                  <td className="hidden py-3.5 text-right sm:table-cell">
                    <PercentBadge value={coin.price_change_percentage_1h_in_currency} />
                  </td>
                )}
                <td className="py-3.5 text-right">
                  <PercentBadge value={coin.price_change_percentage_24h} />
                </td>
                {!compact && (
                  <td className="hidden py-3.5 text-right sm:table-cell">
                    <PercentBadge value={coin.price_change_percentage_7d_in_currency} />
                  </td>
                )}
                {!compact && (
                  <td className="hidden py-3.5 text-right font-mono text-sm text-zinc-300 lg:table-cell">
                    {formatCurrency(coin.market_cap, currency, { compact: true })}
                  </td>
                )}
                {!compact && (
                  <td className="hidden py-3.5 text-right font-mono text-sm text-zinc-300 xl:table-cell">
                    {formatCurrency(coin.total_volume, currency, { compact: true })}
                  </td>
                )}
                {!compact && (
                  <td className="hidden py-3.5 text-right xl:table-cell">
                    {coin.sparkline_in_7d?.price && (
                      <div className="flex justify-end">
                        <SparklineChart
                          data={coin.sparkline_in_7d.price}
                          positive={(coin.price_change_percentage_7d_in_currency ?? 0) >= 0}
                          width={100}
                          height={32}
                        />
                      </div>
                    )}
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function PercentBadge({ value }: { value: number | undefined }) {
  if (value == null) return <span className="text-xs text-zinc-600">-</span>
  const positive = value >= 0

  return (
    <span
      className={cn(
        'inline-block rounded-md px-1.5 py-0.5 text-xs font-medium',
        positive ? 'text-emerald-400' : 'text-red-400'
      )}
    >
      {formatPercent(value)}
    </span>
  )
}
