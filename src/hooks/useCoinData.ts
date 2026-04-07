import { useQuery } from '@tanstack/react-query'
import { getCoinDetail, getMarketChart } from '@/api/coingecko'
import { useSettingsStore } from '@/store/settings'
import type { TimeRange } from '@/types'

export function useCoinDetail(id: string) {
  return useQuery({
    queryKey: ['coin', id],
    queryFn: () => getCoinDetail(id),
    staleTime: 60_000,
    enabled: !!id,
  })
}

export function useCoinChart(id: string, days: TimeRange = '7') {
  const currency = useSettingsStore((s) => s.currency)

  return useQuery({
    queryKey: ['chart', id, currency, days],
    queryFn: () => getMarketChart(id, currency, days),
    staleTime: 120_000,
    enabled: !!id,
  })
}
