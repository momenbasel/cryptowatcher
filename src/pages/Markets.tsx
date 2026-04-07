import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMarketData } from '@/hooks/useMarketData'
import CoinTable from '@/components/CoinTable'
import ErrorState from '@/components/ErrorState'

export default function Markets() {
  const [page, setPage] = useState(1)
  const { data: coins, isLoading, error, refetch } = useMarketData(page, 100)

  if (error) {
    return <ErrorState message={error.message} onRetry={() => refetch()} />
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Markets</h1>
        <p className="mt-1 text-sm text-zinc-500">All cryptocurrencies ranked by market cap</p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
        <CoinTable coins={coins ?? []} loading={isLoading} />

        <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
          <p className="text-xs text-zinc-500">
            Showing {(page - 1) * 100 + 1}-{page * 100}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/5 disabled:opacity-30"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              className="flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/5"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
