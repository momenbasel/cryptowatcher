import { useQuery } from '@tanstack/react-query'
import { getCoinPrices } from '@/api/coingecko'
import { usePortfolioStore } from '@/store/portfolio'
import { useSettingsStore } from '@/store/settings'

export function usePortfolioPrices() {
  const entries = usePortfolioStore((s) => s.entries)
  const currency = useSettingsStore((s) => s.currency)
  const coinIds = [...new Set(entries.map((e) => e.coinId))]

  return useQuery({
    queryKey: ['portfolio-prices', coinIds, currency],
    queryFn: () => getCoinPrices(coinIds, currency),
    enabled: coinIds.length > 0,
    refetchInterval: 60_000,
    staleTime: 30_000,
  })
}
