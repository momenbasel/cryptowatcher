import type { ReactNode } from 'react'
import { cn } from '@/utils/format'

interface StatsCardProps {
  title: string
  value: string
  change?: string
  icon: ReactNode
  positive?: boolean
}

export default function StatsCard({ title, value, change, icon, positive }: StatsCardProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5 transition-all hover:border-white/10">
      <div className="flex items-start justify-between">
        <div className="rounded-xl bg-white/5 p-2.5">{icon}</div>
        {change && (
          <span
            className={cn(
              'rounded-lg px-2 py-1 text-xs font-semibold',
              positive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
            )}
          >
            {change}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-sm text-zinc-500">{title}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-white">{value}</p>
      </div>
    </div>
  )
}
