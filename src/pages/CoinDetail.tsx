import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, ExternalLink, Globe } from 'lucide-react'
import { useCoinDetail } from '@/hooks/useCoinData'
import { useSettingsStore } from '@/store/settings'
import { useWatchlistStore } from '@/store/watchlist'
import { formatCurrency, formatPercent, formatNumber, formatSupply, formatDate, cn } from '@/utils/format'
import PriceChart from '@/components/PriceChart'
import Loader from '@/components/Loader'
import ErrorState from '@/components/ErrorState'

export default function CoinDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const currency = useSettingsStore((s) => s.currency)
  const { toggle, ids: watchlistIds } = useWatchlistStore()
  const { data: coin, isLoading, error, refetch } = useCoinDetail(id ?? '')

  if (isLoading) return <Loader />
  if (error) return <ErrorState message={error.message} onRetry={() => refetch()} />
  if (!coin || !id) return <ErrorState message="Coin not found" />

  const md = coin.market_data
  const isWatchlisted = watchlistIds.includes(coin.id)
  const price = md.current_price[currency] ?? 0
  const change24h = md.price_change_percentage_24h ?? 0

  const stats = [
    { label: 'Market Cap', value: formatCurrency(md.market_cap[currency], currency, { compact: true }) },
    { label: '24h Volume', value: formatCurrency(md.total_volume[currency], currency, { compact: true }) },
    { label: 'FDV', value: formatCurrency(md.fully_diluted_valuation?.[currency], currency, { compact: true }) },
    { label: '24h High', value: formatCurrency(md.high_24h[currency], currency) },
    { label: '24h Low', value: formatCurrency(md.low_24h[currency], currency) },
    { label: 'ATH', value: formatCurrency(md.ath[currency], currency) },
    { label: 'ATH Change', value: formatPercent(md.ath_change_percentage[currency]) },
    { label: 'ATH Date', value: md.ath_date[currency] ? formatDate(md.ath_date[currency]!) : 'N/A' },
    { label: 'Circulating', value: formatSupply(md.circulating_supply) },
    { label: 'Total Supply', value: formatSupply(md.total_supply) },
    { label: 'Max Supply', value: formatSupply(md.max_supply) },
  ]

  const timeframes = [
    { label: '7d', value: md.price_change_percentage_7d },
    { label: '14d', value: md.price_change_percentage_14d },
    { label: '30d', value: md.price_change_percentage_30d },
    { label: '60d', value: md.price_change_percentage_60d },
    { label: '200d', value: md.price_change_percentage_200d },
    { label: '1y', value: md.price_change_percentage_1y },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg border border-white/10 p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-4">
          <img src={coin.image.large} alt="" className="h-12 w-12 rounded-full" />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{coin.name}</h1>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-400">
                {coin.symbol.toUpperCase()}
              </span>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-500">
                Rank #{coin.market_cap_rank}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-3">
              <span className="text-2xl font-bold text-white">
                {formatCurrency(price, currency)}
              </span>
              <span
                className={cn(
                  'rounded-lg px-2.5 py-1 text-sm font-semibold',
                  change24h >= 0
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-red-500/10 text-red-400'
                )}
              >
                {formatPercent(change24h)}
              </span>
            </div>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => toggle(coin.id)}
            className={cn(
              'flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all',
              isWatchlisted
                ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                : 'border-white/10 text-zinc-400 hover:bg-white/5'
            )}
          >
            <Star className={cn('h-4 w-4', isWatchlisted && 'fill-current')} />
            {isWatchlisted ? 'Watching' : 'Watch'}
          </button>

          {coin.links.homepage[0] && (
            <a
              href={coin.links.homepage[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/5"
            >
              <Globe className="h-4 w-4" />
              Website
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      <PriceChart coinId={id} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Statistics</h3>
          <div className="space-y-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">{stat.label}</span>
                <span className="text-xs font-medium text-zinc-300">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Price Change</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">24h</span>
              <span
                className={`text-xs font-medium ${change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}
              >
                {formatPercent(change24h)}
              </span>
            </div>
            {timeframes.map((tf) => (
              <div key={tf.label} className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">{tf.label}</span>
                <span
                  className={`text-xs font-medium ${
                    (tf.value ?? 0) >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {formatPercent(tf.value)}
                </span>
              </div>
            ))}
          </div>

          {coin.categories.length > 0 && (
            <div className="mt-5 border-t border-white/5 pt-4">
              <h4 className="mb-2 text-xs font-medium text-zinc-500">Categories</h4>
              <div className="flex flex-wrap gap-1.5">
                {coin.categories.slice(0, 6).map((cat) => (
                  <span
                    key={cat}
                    className="rounded-lg bg-white/5 px-2 py-1 text-[10px] text-zinc-400"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Supply</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">Circulating</span>
                <span className="text-zinc-300">
                  {formatNumber(md.circulating_supply, true)} {coin.symbol.toUpperCase()}
                </span>
              </div>
              {md.max_supply && (
                <div className="mt-2">
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{
                        width: `${Math.min(100, (md.circulating_supply / md.max_supply) * 100)}%`,
                      }}
                    />
                  </div>
                  <p className="mt-1 text-right text-[10px] text-zinc-600">
                    {((md.circulating_supply / md.max_supply) * 100).toFixed(1)}% of max supply
                  </p>
                </div>
              )}
            </div>

            {md.total_value_locked && (
              <div className="border-t border-white/5 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-500">TVL</span>
                  <span className="text-xs font-medium text-zinc-300">
                    {formatCurrency(md.total_value_locked.usd, 'usd', { compact: true })}
                  </span>
                </div>
              </div>
            )}

            {coin.links.repos_url.github[0] && (
              <div className="border-t border-white/5 pt-3">
                <h4 className="mb-2 text-xs font-medium text-zinc-500">Links</h4>
                <div className="space-y-2">
                  {coin.links.repos_url.github[0] && (
                    <a
                      href={coin.links.repos_url.github[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {coin.links.blockchain_site[0] && (
                    <a
                      href={coin.links.blockchain_site[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      Explorer
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {coin.description.en && (
        <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
          <h3 className="mb-3 text-sm font-semibold text-white">About {coin.name}</h3>
          <div
            className="prose prose-sm prose-invert max-w-none text-zinc-400 prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:text-indigo-300"
            dangerouslySetInnerHTML={{ __html: coin.description.en.split('. ').slice(0, 5).join('. ') + '.' }}
          />
        </div>
      )}
    </div>
  )
}
