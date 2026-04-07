import { useNavigate } from 'react-router-dom'
import { Flame } from 'lucide-react'
import { useTrending } from '@/hooks/useGlobalData'

export default function TrendingCoins() {
  const navigate = useNavigate()
  const { data, isLoading } = useTrending()

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
        <div className="mb-4 flex items-center gap-2">
          <Flame className="h-4 w-4 text-orange-400" />
          <h3 className="text-sm font-semibold text-white">Trending</h3>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-xl bg-white/5" />
          ))}
        </div>
      </div>
    )
  }

  const trending = data?.coins?.slice(0, 7) ?? []

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
      <div className="mb-4 flex items-center gap-2">
        <Flame className="h-4 w-4 text-orange-400" />
        <h3 className="text-sm font-semibold text-white">Trending</h3>
      </div>
      <div className="space-y-2">
        {trending.map((t, i) => (
          <button
            key={t.item.id}
            onClick={() => navigate(`/coin/${t.item.id}`)}
            className="flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-white/5"
          >
            <span className="w-5 text-xs text-zinc-600">{i + 1}</span>
            <img src={t.item.thumb} alt="" className="h-6 w-6 rounded-full" />
            <div className="flex-1">
              <span className="text-sm font-medium text-white">{t.item.name}</span>
              <span className="ml-2 text-xs text-zinc-500">{t.item.symbol}</span>
            </div>
            {t.item.data?.price_change_percentage_24h?.usd != null && (
              <span
                className={`text-xs font-medium ${
                  t.item.data.price_change_percentage_24h.usd >= 0
                    ? 'text-emerald-400'
                    : 'text-red-400'
                }`}
              >
                {t.item.data.price_change_percentage_24h.usd >= 0 ? '+' : ''}
                {t.item.data.price_change_percentage_24h.usd.toFixed(1)}%
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
