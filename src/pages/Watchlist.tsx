import { useWatchlistStore } from '@/store/watchlist'
import { useMarketData } from '@/hooks/useMarketData'
import CoinTable from '@/components/CoinTable'
import { Star } from 'lucide-react'

export default function Watchlist() {
  const watchlistIds = useWatchlistStore((s) => s.ids)
  const { data: allCoins, isLoading } = useMarketData(1, 100)

  const watchlistCoins = (allCoins ?? []).filter((c) => watchlistIds.includes(c.id))

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Watchlist</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {watchlistIds.length} coin{watchlistIds.length !== 1 ? 's' : ''} tracked
        </p>
      </div>

      {watchlistIds.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/5 bg-surface-900/50 py-20">
          <div className="rounded-2xl bg-white/5 p-4">
            <Star className="h-8 w-8 text-zinc-600" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-zinc-300">Your watchlist is empty</p>
            <p className="mt-1 text-xs text-zinc-500">
              Star coins from the market or coin detail pages to add them here
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
          <CoinTable coins={watchlistCoins} loading={isLoading} />
        </div>
      )}
    </div>
  )
}
