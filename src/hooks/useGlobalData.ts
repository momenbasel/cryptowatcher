import { useQuery } from '@tanstack/react-query'
import { getGlobalData, getTrending } from '@/api/coingecko'

export function useGlobalData() {
  return useQuery({
    queryKey: ['global'],
    queryFn: getGlobalData,
    staleTime: 120_000,
    refetchInterval: 120_000,
  })
}

export function useTrending() {
  return useQuery({
    queryKey: ['trending'],
    queryFn: getTrending,
    staleTime: 300_000,
  })
}
