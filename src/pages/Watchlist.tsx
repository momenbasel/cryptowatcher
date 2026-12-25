import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RefreshCw, Star } from 'lucide-react'
import { useWatchlistStore } from '@/store/watchlist'
import { useWatchlistMarkets } from '@/hooks/useMarketData'
import CoinTable from '@/components/CoinTable'
import ErrorState from '@/components/ErrorState'

const pageSize = 50

export default function Watchlist() {
  const { ids, toggle } = useWatchlistStore()
  const [selectedPage, setSelectedPage] = useState(1)
  const pages = Math.max(1, Math.ceil(ids.length / pageSize))
  const page = Math.min(selectedPage, pages)
  const pageIds = ids.slice((page - 1) * pageSize, page * pageSize)
  const { data, dataUpdatedAt, error, isFetching, isLoading, refetch } = useWatchlistMarkets(pageIds)
  const byId = new Map(data?.map((coin) => [coin.id, coin]))
  const coins = pageIds.flatMap((id) => byId.get(id) ?? [])
  const missing = data ? pageIds.filter((id) => !byId.has(id)) : []

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Watchlist</h1>
          <p role="status" className="mt-1 text-sm text-zinc-400">
            {ids.length} coin{ids.length !== 1 ? 's' : ''} tracked
            {dataUpdatedAt > 0 && ` · Updated ${new Date(dataUpdatedAt).toLocaleTimeString()}`}
          </p>
        </div>
        {ids.length > 0 && (
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-zinc-200 hover:bg-white/5 disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            {isFetching ? 'Updating' : 'Refresh'}
          </button>
        )}
      </div>

      {ids.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/5 bg-surface-900/50 px-4 py-20 text-center">
          <Star className="h-8 w-8 text-zinc-400" />
          <p className="text-sm text-zinc-300">Star a coin to follow it here.</p>
          <Link className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold hover:bg-indigo-500" to="/markets">
            Browse markets
          </Link>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-white/5 bg-surface-900/50 p-2 sm:p-5">
          {error && !data && <ErrorState message={error.message} onRetry={() => refetch()} />}
          {error && data && (
            <p role="alert" className="p-2 text-sm text-amber-300">Refresh failed. Showing saved prices.</p>
          )}
          {(isLoading || coins.length > 0) && <CoinTable coins={coins} loading={isLoading} />}
          {missing.length > 0 && (
            <section className="rounded-xl bg-amber-400/5 p-3 text-sm">
              <h2 className="font-semibold text-amber-300">Prices unavailable ({missing.length})</h2>
              <p className="mt-1 text-zinc-400">These coins stay on your watchlist until you remove them.</p>
              <ul className="mt-2 divide-y divide-white/10">
                {missing.map((id) => (
                  <li key={id} className="flex items-center justify-between gap-2 py-1">
                    <span className="break-all">{id}</span>
                    <button className="p-2 text-indigo-300 hover:underline" aria-label={`Remove ${id}`} onClick={() => toggle(id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {pages > 1 && (
            <nav aria-label="Watchlist pages" className="flex items-center justify-between text-sm text-zinc-300">
              <button className="p-2 disabled:opacity-40" disabled={page === 1} onClick={() => setSelectedPage(page - 1)}>Previous</button>
              <span>{page} / {pages}</span>
              <button className="p-2 disabled:opacity-40" disabled={page === pages} onClick={() => setSelectedPage(page + 1)}>Next</button>
            </nav>
          )}
        </div>
      )}
    </div>
  )
}
