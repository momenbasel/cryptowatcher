import type {
  CoinMarket,
  CoinDetail,
  MarketChartData,
  GlobalData,
  TrendingResponse,
  SearchResult,
  TimeRange,
  Currency,
} from '@/types'

const BASE_URL = 'https://api.coingecko.com/api/v3'

const headers: HeadersInit = {
  accept: 'application/json',
}

async function fetchApi<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value)
    })
  }

  const response = await fetch(url.toString(), { headers })

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Rate limit exceeded. Please wait a moment and try again.')
    }
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

export function getMarkets(
  currency: Currency = 'usd',
  page: number = 1,
  perPage: number = 50,
  sparkline: boolean = true,
  ids?: string[]
): Promise<CoinMarket[]> {
  if (ids?.length === 0) return Promise.resolve([])
  return fetchApi<CoinMarket[]>('/coins/markets', {
    vs_currency: currency,
    order: 'market_cap_desc',
    ...(ids && { ids: ids.join(',') }),
    per_page: perPage.toString(),
    page: page.toString(),
    sparkline: sparkline.toString(),
    price_change_percentage: '1h,7d,30d',
    locale: 'en',
  })
}

export function getCoinDetail(id: string): Promise<CoinDetail> {
  return fetchApi<CoinDetail>(`/coins/${id}`, {
    localization: 'false',
    tickers: 'false',
    market_data: 'true',
    community_data: 'false',
    developer_data: 'false',
    sparkline: 'false',
  })
}

export function getMarketChart(
  id: string,
  currency: Currency = 'usd',
  days: TimeRange = '7'
): Promise<MarketChartData> {
  return fetchApi<MarketChartData>(`/coins/${id}/market_chart`, {
    vs_currency: currency,
    days: days,
    precision: '2',
  })
}

export function getGlobalData(): Promise<GlobalData> {
  return fetchApi<GlobalData>('/global')
}

export function getTrending(): Promise<TrendingResponse> {
  return fetchApi<TrendingResponse>('/search/trending')
}

export function searchCoins(query: string): Promise<SearchResult> {
  return fetchApi<SearchResult>('/search', { query })
}

export function getCoinPrices(
  ids: string[],
  currency: Currency = 'usd'
): Promise<Record<string, Record<string, number>>> {
  return fetchApi<Record<string, Record<string, number>>>('/simple/price', {
    ids: ids.join(','),
    vs_currencies: currency,
    include_24hr_change: 'true',
  })
}
