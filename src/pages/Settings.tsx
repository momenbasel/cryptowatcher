import { Sun, Moon, DollarSign } from 'lucide-react'
import { useSettingsStore } from '@/store/settings'
import { usePortfolioStore } from '@/store/portfolio'
import { useWatchlistStore } from '@/store/watchlist'
import { useAlertsStore } from '@/store/alerts'
import { cn } from '@/utils/format'
import type { Currency } from '@/types'

const currencies: { value: Currency; label: string; symbol: string }[] = [
  { value: 'usd', label: 'US Dollar', symbol: '$' },
  { value: 'eur', label: 'Euro', symbol: '\u20AC' },
  { value: 'gbp', label: 'British Pound', symbol: '\u00A3' },
  { value: 'btc', label: 'Bitcoin', symbol: '\u20BF' },
  { value: 'eth', label: 'Ethereum', symbol: '\u039E' },
]

export default function Settings() {
  const { currency, setCurrency, darkMode, toggleTheme } = useSettingsStore()
  const clearPortfolio = usePortfolioStore((s) => s.clearAll)
  const clearWatchlist = useWatchlistStore((s) => s.clear)
  const clearAlerts = useAlertsStore((s) => s.clearAll)

  return (
    <div className="mx-auto max-w-2xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Settings</h1>
        <p className="mt-1 text-sm text-zinc-500">Customize your experience</p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-6">
        <h3 className="text-sm font-semibold text-white">Appearance</h3>
        <p className="mt-1 text-xs text-zinc-500">Choose your preferred theme</p>

        <div className="mt-4 flex gap-3">
          <button
            onClick={() => !darkMode && toggleTheme()}
            className={cn(
              'flex flex-1 items-center gap-3 rounded-xl border p-4 transition-all',
              darkMode
                ? 'border-indigo-500/30 bg-indigo-500/10'
                : 'border-white/10 hover:bg-white/5'
            )}
          >
            <Moon className="h-5 w-5 text-indigo-400" />
            <div className="text-left">
              <p className="text-sm font-medium text-white">Dark</p>
              <p className="text-xs text-zinc-500">Optimized for low-light</p>
            </div>
          </button>
          <button
            onClick={() => darkMode && toggleTheme()}
            className={cn(
              'flex flex-1 items-center gap-3 rounded-xl border p-4 transition-all',
              !darkMode
                ? 'border-indigo-500/30 bg-indigo-500/10'
                : 'border-white/10 hover:bg-white/5'
            )}
          >
            <Sun className="h-5 w-5 text-amber-400" />
            <div className="text-left">
              <p className="text-sm font-medium text-white">Light</p>
              <p className="text-xs text-zinc-500">Classic bright theme</p>
            </div>
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-6">
        <div className="flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-zinc-400" />
          <h3 className="text-sm font-semibold text-white">Base Currency</h3>
        </div>
        <p className="mt-1 text-xs text-zinc-500">All prices will be displayed in this currency</p>

        <div className="mt-4 grid grid-cols-5 gap-2">
          {currencies.map((c) => (
            <button
              key={c.value}
              onClick={() => setCurrency(c.value)}
              className={cn(
                'rounded-xl border p-3 text-center transition-all',
                currency === c.value
                  ? 'border-indigo-500/30 bg-indigo-500/10'
                  : 'border-white/10 hover:bg-white/5'
              )}
            >
              <p className="text-lg font-semibold text-white">{c.symbol}</p>
              <p className="mt-0.5 text-[10px] text-zinc-500">{c.label}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-red-500/10 bg-surface-900/50 p-6">
        <h3 className="text-sm font-semibold text-red-400">Danger Zone</h3>
        <p className="mt-1 text-xs text-zinc-500">These actions cannot be undone</p>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-300">Clear Portfolio</p>
              <p className="text-xs text-zinc-500">Remove all portfolio entries</p>
            </div>
            <button
              onClick={clearPortfolio}
              className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10"
            >
              Clear
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-300">Clear Watchlist</p>
              <p className="text-xs text-zinc-500">Remove all watched coins</p>
            </div>
            <button
              onClick={clearWatchlist}
              className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10"
            >
              Clear
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-300">Clear Alerts</p>
              <p className="text-xs text-zinc-500">Remove all price alerts</p>
            </div>
            <button
              onClick={clearAlerts}
              className="rounded-lg border border-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
