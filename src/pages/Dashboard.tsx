import { Globe, BarChart3, Layers, Activity } from 'lucide-react'
import { useMarketData } from '@/hooks/useMarketData'
import { useGlobalData } from '@/hooks/useGlobalData'
import { formatCurrency, formatPercent, formatNumber } from '@/utils/format'
import StatsCard from '@/components/StatsCard'
import CoinTable from '@/components/CoinTable'
import TopMovers from '@/components/TopMovers'
import TrendingCoins from '@/components/TrendingCoins'
import MarketOverview from '@/components/MarketOverview'
import Loader from '@/components/Loader'
import ErrorState from '@/components/ErrorState'

export default function Dashboard() {
  const { data: coins, isLoading, error, refetch } = useMarketData(1, 50)
  const { data: globalData } = useGlobalData()

  if (error) {
    return <ErrorState message={error.message} onRetry={() => refetch()} />
  }

  const global = globalData?.data

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Real-time market intelligence</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Market Cap"
          value={global ? formatCurrency(global.total_market_cap.usd, 'usd', { compact: true }) : '-'}
          change={global ? formatPercent(global.market_cap_change_percentage_24h_usd) : undefined}
          positive={global ? global.market_cap_change_percentage_24h_usd >= 0 : true}
          icon={<Globe className="h-5 w-5 text-indigo-400" />}
        />
        <StatsCard
          title="24h Volume"
          value={global ? formatCurrency(global.total_volume.usd, 'usd', { compact: true }) : '-'}
          icon={<BarChart3 className="h-5 w-5 text-violet-400" />}
        />
        <StatsCard
          title="Active Coins"
          value={global ? formatNumber(global.active_cryptocurrencies, true) : '-'}
          icon={<Layers className="h-5 w-5 text-cyan-400" />}
        />
        <StatsCard
          title="BTC Dominance"
          value={global ? `${global.market_cap_percentage.btc?.toFixed(1)}%` : '-'}
          icon={<Activity className="h-5 w-5 text-amber-400" />}
        />
      </div>

      {coins && <TopMovers coins={coins} />}

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="rounded-2xl border border-white/5 bg-surface-900/50 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Market Overview</h3>
            <span className="text-xs text-zinc-500">Top 50 by Market Cap</span>
          </div>
          {isLoading ? <Loader /> : coins && <CoinTable coins={coins.slice(0, 20)} compact />}
        </div>

        <div className="space-y-6">
          <MarketOverview />
          <TrendingCoins />
        </div>
      </div>
    </div>
  )
}
