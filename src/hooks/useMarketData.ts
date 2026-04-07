import { useQuery } from '@tanstack/react-query'
import { getMarkets } from '@/api/coingecko'
import { useSettingsStore } from '@/store/settings'

export function useMarketData(page: number = 1, perPage: number = 50) {
  const currency = useSettingsStore((s) => s.currency)

  return useQuery({
    queryKey: ['markets', currency, page, perPage],
    queryFn: () => getMarkets(currency, page, perPage),
    refetchInterval: 60_000,
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  })
}
