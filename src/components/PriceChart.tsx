import { useState, useMemo } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { useCoinChart } from '@/hooks/useCoinData'
import { formatCurrency, formatTimestamp } from '@/utils/format'
import { useSettingsStore } from '@/store/settings'
import type { TimeRange } from '@/types'

const timeRanges: { value: TimeRange; label: string }[] = [
  { value: '1', label: '24H' },
  { value: '7', label: '7D' },
  { value: '30', label: '30D' },
  { value: '90', label: '90D' },
  { value: '365', label: '1Y' },
  { value: 'max', label: 'ALL' },
]

interface PriceChartProps {
  coinId: string
}

export default function PriceChart({ coinId }: PriceChartProps) {
  const [range, setRange] = useState<TimeRange>('7')
  const currency = useSettingsStore((s) => s.currency)
  const { data, isLoading } = useCoinChart(coinId, range)

  const chartData = useMemo(() => {
    if (!data?.prices) return []
    const interval = Math.max(1, Math.floor(data.prices.length / 200))
    return data.prices
      .filter((_, i) => i % interval === 0 || i === data.prices.length - 1)
      .map(([timestamp, price]) => ({
        time: timestamp,
        price,
      }))
  }, [data])

  const isPositive = useMemo(() => {
    if (chartData.length < 2) return true
    return chartData[chartData.length - 1]!.price >= chartData[0]!.price
  }, [chartData])

  const color = isPositive ? '#10b981' : '#ef4444'

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-400">Price Chart</h3>
        <div className="flex gap-1 rounded-xl bg-white/5 p-1">
          {timeRanges.map((r) => (
            <button
              key={r.value}
              onClick={() => setRange(r.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                range === r.value
                  ? 'bg-indigo-500/20 text-indigo-400'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[350px]">
        {isLoading ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500/20 border-t-indigo-500" />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.2} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis
                dataKey="time"
                tickFormatter={(t: number) => formatTimestamp(t)}
                stroke="rgba(255,255,255,0.1)"
                tick={{ fill: '#71717a', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                minTickGap={60}
              />
              <YAxis
                domain={['auto', 'auto']}
                tickFormatter={(v: number) => formatCurrency(v, currency, { compact: true })}
                stroke="rgba(255,255,255,0.1)"
                tick={{ fill: '#71717a', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                width={70}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.[0]) return null
                  const point = payload[0].payload as { time: number; price: number }
                  return (
                    <div className="rounded-xl border border-white/10 bg-surface-800 px-3 py-2 shadow-xl">
                      <p className="text-xs text-zinc-400">{formatTimestamp(point.time)}</p>
                      <p className="text-sm font-semibold text-white">
                        {formatCurrency(point.price, currency)}
                      </p>
                    </div>
                  )
                }}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke={color}
                strokeWidth={2}
                fill="url(#priceGradient)"
                dot={false}
                activeDot={{ r: 4, fill: color, stroke: '#0e0e16', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
