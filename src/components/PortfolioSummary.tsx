import { useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { usePortfolioStore } from '@/store/portfolio'
import { usePortfolioPrices } from '@/hooks/usePortfolioPrices'
import { useSettingsStore } from '@/store/settings'
import { formatCurrency, formatPercent } from '@/utils/format'

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#c084fc', '#d8b4fe', '#10b981', '#f59e0b']

export default function PortfolioSummary() {
  const entries = usePortfolioStore((s) => s.entries)
  const currency = useSettingsStore((s) => s.currency)
  const { data: prices } = usePortfolioPrices()

  const summary = useMemo(() => {
    if (!prices || entries.length === 0) {
      return { totalValue: 0, totalCost: 0, pnl: 0, pnlPercent: 0, breakdown: [] }
    }

    let totalValue = 0
    let totalCost = 0
    const breakdown: { name: string; value: number; color: string }[] = []
    const grouped: Record<string, { value: number; cost: number; symbol: string }> = {}

    entries.forEach((entry) => {
      const currentPrice = prices[entry.coinId]?.[currency] ?? 0
      const value = entry.amount * currentPrice
      const cost = entry.amount * entry.buyPrice
      totalValue += value
      totalCost += cost

      if (!grouped[entry.coinId]) {
        grouped[entry.coinId] = { value: 0, cost: 0, symbol: entry.symbol }
      }
      grouped[entry.coinId]!.value += value
      grouped[entry.coinId]!.cost += cost
    })

    Object.entries(grouped)
      .sort(([, a], [, b]) => b.value - a.value)
      .forEach(([, data], i) => {
        breakdown.push({
          name: data.symbol.toUpperCase(),
          value: data.value,
          color: COLORS[i % COLORS.length]!,
        })
      })

    const pnl = totalValue - totalCost
    const pnlPercent = totalCost > 0 ? (pnl / totalCost) * 100 : 0

    return { totalValue, totalCost, pnl, pnlPercent, breakdown }
  }, [entries, prices, currency])

  if (entries.length === 0) {
    return (
      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-8 text-center">
        <p className="text-sm text-zinc-500">No holdings yet. Add your first position.</p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_200px]">
        <div>
          <p className="text-sm text-zinc-500">Total Portfolio Value</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-white">
            {formatCurrency(summary.totalValue, currency)}
          </p>
          <div className="mt-2 flex items-center gap-4">
            <span
              className={`text-sm font-semibold ${
                summary.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {summary.pnl >= 0 ? '+' : ''}
              {formatCurrency(summary.pnl, currency)} ({formatPercent(summary.pnlPercent)})
            </span>
            <span className="text-xs text-zinc-600">All Time</span>
          </div>

          <div className="mt-6 space-y-3">
            {summary.breakdown.slice(0, 5).map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-zinc-300">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-white">
                    {formatCurrency(item.value, currency, { compact: true })}
                  </span>
                  <span className="ml-2 text-xs text-zinc-500">
                    {summary.totalValue > 0
                      ? ((item.value / summary.totalValue) * 100).toFixed(1)
                      : 0}
                    %
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {summary.breakdown.length > 0 && (
          <div className="flex items-center justify-center">
            <div className="h-[160px] w-[160px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={summary.breakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={72}
                    paddingAngle={2}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {summary.breakdown.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.[0]) return null
                      const d = payload[0].payload as { name: string; value: number }
                      return (
                        <div className="rounded-lg border border-white/10 bg-surface-800 px-3 py-1.5 text-xs shadow-xl">
                          <span className="font-medium text-white">{d.name}</span>
                          <span className="ml-2 text-zinc-400">
                            {formatCurrency(d.value, currency, { compact: true })}
                          </span>
                        </div>
                      )
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
