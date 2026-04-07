export interface CoinMarket {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation: number | null
  total_volume: number
  high_24h: number
  low_24h: number
  price_change_24h: number
  price_change_percentage_24h: number
  price_change_percentage_1h_in_currency?: number
  price_change_percentage_7d_in_currency?: number
  price_change_percentage_30d_in_currency?: number
  market_cap_change_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  total_supply: number | null
  max_supply: number | null
  ath: number
  ath_change_percentage: number
  ath_date: string
  atl: number
  atl_change_percentage: number
  atl_date: string
  sparkline_in_7d?: { price: number[] }
  last_updated: string
}

export interface CoinDetail {
  id: string
  symbol: string
  name: string
  description: { en: string }
  image: { thumb: string; small: string; large: string }
  market_cap_rank: number
  market_data: {
    current_price: Record<string, number>
    ath: Record<string, number>
    ath_change_percentage: Record<string, number>
    ath_date: Record<string, string>
    atl: Record<string, number>
    market_cap: Record<string, number>
    total_volume: Record<string, number>
    high_24h: Record<string, number>
    low_24h: Record<string, number>
    price_change_24h: number
    price_change_percentage_24h: number
    price_change_percentage_7d: number
    price_change_percentage_14d: number
    price_change_percentage_30d: number
    price_change_percentage_60d: number
    price_change_percentage_200d: number
    price_change_percentage_1y: number
    circulating_supply: number
    total_supply: number | null
    max_supply: number | null
    fully_diluted_valuation: Record<string, number>
    total_value_locked: { usd: number } | null
  }
  links: {
    homepage: string[]
    blockchain_site: string[]
    repos_url: { github: string[] }
    subreddit_url: string
    twitter_screen_name: string
  }
  categories: string[]
  genesis_date: string | null
}

export interface MarketChartData {
  prices: [number, number][]
  market_caps: [number, number][]
  total_volumes: [number, number][]
}

export interface GlobalData {
  data: {
    active_cryptocurrencies: number
    markets: number
    total_market_cap: Record<string, number>
    total_volume: Record<string, number>
    market_cap_percentage: Record<string, number>
    market_cap_change_percentage_24h_usd: number
    updated_at: number
  }
}

export interface TrendingCoin {
  item: {
    id: string
    coin_id: number
    name: string
    symbol: string
    market_cap_rank: number
    thumb: string
    small: string
    large: string
    slug: string
    price_btc: number
    score: number
    data: {
      price: number
      price_change_percentage_24h: Record<string, number>
      market_cap: string
      total_volume: string
      sparkline: string
    }
  }
}

export interface TrendingResponse {
  coins: TrendingCoin[]
}

export interface SearchResult {
  coins: {
    id: string
    name: string
    api_symbol: string
    symbol: string
    market_cap_rank: number | null
    thumb: string
    large: string
  }[]
}

export interface PortfolioEntry {
  id: string
  coinId: string
  symbol: string
  name: string
  image: string
  amount: number
  buyPrice: number
  date: string
}

export interface PriceAlert {
  id: string
  coinId: string
  symbol: string
  name: string
  targetPrice: number
  condition: 'above' | 'below'
  active: boolean
  createdAt: string
}

export type TimeRange = '1' | '7' | '30' | '90' | '365' | 'max'
export type Currency = 'usd' | 'eur' | 'gbp' | 'btc' | 'eth'
export type SortKey = 'market_cap' | 'volume' | 'price_change_24h' | 'price' | 'name'
export type SortDirection = 'asc' | 'desc'
