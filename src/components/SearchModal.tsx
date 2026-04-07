import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, TrendingUp } from 'lucide-react'
import { useSearch } from '@/hooks/useSearch'
import { useTrending } from '@/hooks/useGlobalData'

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { data: results, isLoading } = useSearch(query)
  const { data: trending } = useTrending()

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const handleSelect = (coinId: string) => {
    navigate(`/coin/${coinId}`)
    onClose()
  }

  const coins = query.length >= 2 ? results?.coins?.slice(0, 8) : []
  const trendingCoins = trending?.coins?.slice(0, 6) ?? []

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg animate-fade-in rounded-2xl border border-white/10 bg-surface-900 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/5 px-4 py-3">
          <Search className="h-5 w-5 text-zinc-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cryptocurrencies..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
          />
          <button onClick={onClose} className="rounded-lg p-1 text-zinc-500 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
          {isLoading && query.length >= 2 && (
            <div className="flex items-center justify-center py-8 text-sm text-zinc-500">
              Searching...
            </div>
          )}

          {coins && coins.length > 0 && (
            <div>
              {coins.map((coin) => (
                <button
                  key={coin.id}
                  onClick={() => handleSelect(coin.id)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                >
                  <img src={coin.thumb} alt="" className="h-7 w-7 rounded-full" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">{coin.name}</div>
                    <div className="text-xs text-zinc-500">{coin.symbol.toUpperCase()}</div>
                  </div>
                  {coin.market_cap_rank && (
                    <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-400">
                      #{coin.market_cap_rank}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {query.length < 2 && trendingCoins.length > 0 && (
            <div>
              <div className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-500">
                <TrendingUp className="h-3.5 w-3.5" />
                Trending
              </div>
              {trendingCoins.map((t) => (
                <button
                  key={t.item.id}
                  onClick={() => handleSelect(t.item.id)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                >
                  <img src={t.item.thumb} alt="" className="h-7 w-7 rounded-full" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">{t.item.name}</div>
                    <div className="text-xs text-zinc-500">{t.item.symbol}</div>
                  </div>
                  <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-zinc-400">
                    #{t.item.market_cap_rank}
                  </span>
                </button>
              ))}
            </div>
          )}

          {query.length >= 2 && !isLoading && coins?.length === 0 && (
            <div className="py-8 text-center text-sm text-zinc-500">
              No results found for "{query}"
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
