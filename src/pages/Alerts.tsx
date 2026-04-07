import { useState } from 'react'
import { Bell, Plus, Trash2, X } from 'lucide-react'
import { useAlertsStore } from '@/store/alerts'
import { useSearch } from '@/hooks/useSearch'
import { formatCurrency, timeAgo, cn } from '@/utils/format'

export default function Alerts() {
  const alerts = useAlertsStore((s) => s.alerts)
  const removeAlert = useAlertsStore((s) => s.removeAlert)
  const toggleAlert = useAlertsStore((s) => s.toggleAlert)
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Price Alerts</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {alerts.filter((a) => a.active).length} active alert
            {alerts.filter((a) => a.active).length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-600"
        >
          <Plus className="h-4 w-4" />
          New Alert
        </button>
      </div>

      {alerts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/5 bg-surface-900/50 py-20">
          <div className="rounded-2xl bg-white/5 p-4">
            <Bell className="h-8 w-8 text-zinc-600" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-zinc-300">No alerts configured</p>
            <p className="mt-1 text-xs text-zinc-500">
              Set price alerts to get notified when coins hit your target
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={cn(
                'flex items-center gap-4 rounded-2xl border bg-surface-900/50 p-4 transition-all',
                alert.active ? 'border-white/5' : 'border-white/[0.02] opacity-50'
              )}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{alert.name}</span>
                  <span className="text-xs text-zinc-500">{alert.symbol.toUpperCase()}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  Alert when price goes{' '}
                  <span className={alert.condition === 'above' ? 'text-emerald-400' : 'text-red-400'}>
                    {alert.condition}
                  </span>{' '}
                  {formatCurrency(alert.targetPrice)}
                </p>
              </div>

              <span className="text-xs text-zinc-600">{timeAgo(alert.createdAt)}</span>

              <button
                onClick={() => toggleAlert(alert.id)}
                className={cn(
                  'relative h-6 w-11 rounded-full transition-colors',
                  alert.active ? 'bg-indigo-500' : 'bg-white/10'
                )}
              >
                <span
                  className={cn(
                    'absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform',
                    alert.active ? 'left-[22px]' : 'left-0.5'
                  )}
                />
              </button>

              <button
                onClick={() => removeAlert(alert.id)}
                className="rounded-lg p-1.5 text-zinc-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {modalOpen && <AddAlertModal onClose={() => setModalOpen(false)} />}
    </div>
  )
}

function AddAlertModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<{
    id: string
    name: string
    symbol: string
  } | null>(null)
  const [targetPrice, setTargetPrice] = useState('')
  const [condition, setCondition] = useState<'above' | 'below'>('above')
  const { data: results } = useSearch(query)
  const addAlert = useAlertsStore((s) => s.addAlert)

  const handleSubmit = () => {
    if (!selected || !targetPrice) return
    addAlert({
      coinId: selected.id,
      symbol: selected.symbol,
      name: selected.name,
      targetPrice: parseFloat(targetPrice),
      condition,
      active: true,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md animate-fade-in rounded-2xl border border-white/10 bg-surface-900 p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">New Price Alert</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-zinc-500 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {!selected ? (
          <div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a coin..."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-indigo-500/50"
              autoFocus
            />
            {results?.coins && results.coins.length > 0 && (
              <div className="mt-3 max-h-[200px] space-y-1 overflow-y-auto">
                {results.coins.slice(0, 6).map((coin) => (
                  <button
                    key={coin.id}
                    onClick={() =>
                      setSelected({ id: coin.id, name: coin.name, symbol: coin.symbol })
                    }
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-white/5"
                  >
                    <img src={coin.thumb} alt="" className="h-6 w-6 rounded-full" />
                    <span className="text-sm text-white">{coin.name}</span>
                    <span className="text-xs text-zinc-500">{coin.symbol.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5">
              <div>
                <span className="text-sm font-medium text-white">{selected.name}</span>
                <span className="ml-2 text-xs text-zinc-500">{selected.symbol.toUpperCase()}</span>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-xs text-indigo-400"
              >
                Change
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setCondition('above')}
                className={cn(
                  'flex-1 rounded-xl border py-2.5 text-sm font-medium transition-all',
                  condition === 'above'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                    : 'border-white/10 text-zinc-400 hover:bg-white/5'
                )}
              >
                Price Above
              </button>
              <button
                onClick={() => setCondition('below')}
                className={cn(
                  'flex-1 rounded-xl border py-2.5 text-sm font-medium transition-all',
                  condition === 'below'
                    ? 'border-red-500/30 bg-red-500/10 text-red-400'
                    : 'border-white/10 text-zinc-400 hover:bg-white/5'
                )}
              >
                Price Below
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Target Price (USD)
              </label>
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder="0.00"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-indigo-500/50"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!targetPrice}
              className="w-full rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Create Alert
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
