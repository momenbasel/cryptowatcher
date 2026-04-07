import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useGlobalData } from '@/hooks/useGlobalData'
import { formatCurrency, formatPercent, formatNumber } from '@/utils/format'

const COLORS = ['#f7931a', '#627eea', '#26a17b', '#e84142', '#2775ca', '#8247e5', '#7b8794']

export default function MarketOverview() {
  const { data, isLoading } = useGlobalData()

  if (isLoading || !data) {
    return (
      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
        <div className="h-[200px] animate-pulse rounded-xl bg-white/5" />
      </div>
    )
  }

  const global = data.data
  const dominanceData = Object.entries(global.market_cap_percentage)
    .slice(0, 6)
    .map(([name, value]) => ({
      name: name.toUpperCase(),
      value: parseFloat(value.toFixed(2)),
    }))

  const otherValue = 100 - dominanceData.reduce((acc, d) => acc + d.value, 0)
  if (otherValue > 0) {
    dominanceData.push({ name: 'Other', value: parseFloat(otherValue.toFixed(2)) })
  }

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
      <h3 className="mb-4 text-sm font-semibold text-white">Market Dominance</h3>

      <div className="flex items-center gap-6">
        <div className="h-[160px] w-[160px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dominanceData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={72}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
              >
                {dominanceData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.[0]) return null
                  const d = payload[0].payload as { name: string; value: number }
                  return (
                    <div className="rounded-lg border border-white/10 bg-surface-800 px-3 py-1.5 text-xs shadow-xl">
                      <span className="font-medium text-white">{d.name}</span>
                      <span className="ml-2 text-zinc-400">{d.value}%</span>
                    </div>
                  )
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2.5">
          {dominanceData.slice(0, 5).map((d, i) => (
            <div key={d.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                <span className="text-xs text-zinc-400">{d.name}</span>
              </div>
              <span className="text-xs font-medium text-zinc-300">{d.value}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
        <div>
          <p className="text-xs text-zinc-500">Total Market Cap</p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            {formatCurrency(global.total_market_cap.usd, 'usd', { compact: true })}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">24h Change</p>
          <p
            className={`mt-0.5 text-sm font-semibold ${
              global.market_cap_change_percentage_24h_usd >= 0
                ? 'text-emerald-400'
                : 'text-red-400'
            }`}
          >
            {formatPercent(global.market_cap_change_percentage_24h_usd)}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Coins</p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            {formatNumber(global.active_cryptocurrencies, true)}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500">Exchanges</p>
          <p className="mt-0.5 text-sm font-semibold text-white">
            {formatNumber(global.markets)}
          </p>
        </div>
      </div>
    </div>
  )
}
