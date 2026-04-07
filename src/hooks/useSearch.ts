import { useQuery } from '@tanstack/react-query'
import { searchCoins } from '@/api/coingecko'

export function useSearch(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => searchCoins(query),
    enabled: query.length >= 2,
    staleTime: 60_000,
  })
}
