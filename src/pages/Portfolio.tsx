import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { usePortfolioStore } from '@/store/portfolio'
import { usePortfolioPrices } from '@/hooks/usePortfolioPrices'
import { useSettingsStore } from '@/store/settings'
import { formatCurrency, formatPercent } from '@/utils/format'
import PortfolioSummary from '@/components/PortfolioSummary'
import AddPortfolioModal from '@/components/AddPortfolioModal'

export default function Portfolio() {
  const [modalOpen, setModalOpen] = useState(false)
  const entries = usePortfolioStore((s) => s.entries)
  const removeEntry = usePortfolioStore((s) => s.removeEntry)
  const currency = useSettingsStore((s) => s.currency)
  const { data: prices } = usePortfolioPrices()

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Portfolio</h1>
          <p className="mt-1 text-sm text-zinc-500">Track your holdings and performance</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-600"
        >
          <Plus className="h-4 w-4" />
          Add Position
        </button>
      </div>

      <PortfolioSummary />

      {entries.length > 0 && (
        <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
          <h3 className="mb-4 text-sm font-semibold text-white">Positions</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5 text-xs font-medium text-zinc-500">
                  <th className="pb-3 text-left">Asset</th>
                  <th className="pb-3 text-right">Quantity</th>
                  <th className="pb-3 text-right">Buy Price</th>
                  <th className="pb-3 text-right">Current Price</th>
                  <th className="pb-3 text-right">Value</th>
                  <th className="pb-3 text-right">P&L</th>
                  <th className="w-12 pb-3" />
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => {
                  const currentPrice = prices?.[entry.coinId]?.[currency] ?? 0
                  const value = entry.amount * currentPrice
                  const cost = entry.amount * entry.buyPrice
                  const pnl = value - cost
                  const pnlPercent = cost > 0 ? (pnl / cost) * 100 : 0

                  return (
                    <tr
                      key={entry.id}
                      className="border-b border-white/[0.02] transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <img src={entry.image} alt="" className="h-8 w-8 rounded-full" />
                          <div>
                            <p className="text-sm font-medium text-white">{entry.name}</p>
                            <p className="text-xs text-zinc-500">{entry.symbol.toUpperCase()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 text-right font-mono text-sm text-zinc-300">
                        {entry.amount}
                      </td>
                      <td className="py-3.5 text-right font-mono text-sm text-zinc-400">
                        {formatCurrency(entry.buyPrice, currency)}
                      </td>
                      <td className="py-3.5 text-right font-mono text-sm text-zinc-300">
                        {formatCurrency(currentPrice, currency)}
                      </td>
                      <td className="py-3.5 text-right font-mono text-sm font-medium text-white">
                        {formatCurrency(value, currency)}
                      </td>
                      <td className="py-3.5 text-right">
                        <div>
                          <p
                            className={`font-mono text-sm font-medium ${
                              pnl >= 0 ? 'text-emerald-400' : 'text-red-400'
                            }`}
                          >
                            {pnl >= 0 ? '+' : ''}
                            {formatCurrency(pnl, currency)}
                          </p>
                          <p
                            className={`text-xs ${
                              pnlPercent >= 0 ? 'text-emerald-400/60' : 'text-red-400/60'
                            }`}
                          >
                            {formatPercent(pnlPercent)}
                          </p>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <button
                          onClick={() => removeEntry(entry.id)}
                          className="rounded-lg p-1.5 text-zinc-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AddPortfolioModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
