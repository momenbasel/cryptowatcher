import { useState } from 'react'
import { X, Search } from 'lucide-react'
import { useSearch } from '@/hooks/useSearch'
import { usePortfolioStore } from '@/store/portfolio'

interface AddPortfolioModalProps {
  open: boolean
  onClose: () => void
}

export default function AddPortfolioModal({ open, onClose }: AddPortfolioModalProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<{
    id: string
    name: string
    symbol: string
    image: string
  } | null>(null)
  const [amount, setAmount] = useState('')
  const [buyPrice, setBuyPrice] = useState('')
  const { data: results } = useSearch(query)
  const addEntry = usePortfolioStore((s) => s.addEntry)

  if (!open) return null

  const handleSubmit = () => {
    if (!selected || !amount || !buyPrice) return
    addEntry({
      coinId: selected.id,
      symbol: selected.symbol,
      name: selected.name,
      image: selected.image,
      amount: parseFloat(amount),
      buyPrice: parseFloat(buyPrice),
      date: new Date().toISOString(),
    })
    onClose()
    setSelected(null)
    setAmount('')
    setBuyPrice('')
    setQuery('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md animate-fade-in rounded-2xl border border-white/10 bg-surface-900 p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Add Position</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-zinc-500 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {!selected ? (
          <div>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
              <Search className="h-4 w-4 text-zinc-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a coin..."
                className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                autoFocus
              />
            </div>
            {results?.coins && results.coins.length > 0 && (
              <div className="mt-3 max-h-[240px] space-y-1 overflow-y-auto">
                {results.coins.slice(0, 8).map((coin) => (
                  <button
                    key={coin.id}
                    onClick={() =>
                      setSelected({
                        id: coin.id,
                        name: coin.name,
                        symbol: coin.symbol,
                        image: coin.large,
                      })
                    }
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5"
                  >
                    <img src={coin.thumb} alt="" className="h-6 w-6 rounded-full" />
                    <span className="text-sm font-medium text-white">{coin.name}</span>
                    <span className="text-xs text-zinc-500">{coin.symbol.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
              <img src={selected.image} alt="" className="h-8 w-8 rounded-full" />
              <div>
                <p className="text-sm font-medium text-white">{selected.name}</p>
                <p className="text-xs text-zinc-500">{selected.symbol.toUpperCase()}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="ml-auto text-xs text-indigo-400 hover:text-indigo-300"
              >
                Change
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">Quantity</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-indigo-500/50 placeholder:text-zinc-600"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Buy Price (per coin)
              </label>
              <input
                type="number"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                placeholder="0.00"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-indigo-500/50 placeholder:text-zinc-600"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!amount || !buyPrice}
              className="w-full rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Add Position
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
