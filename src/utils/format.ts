const currencySymbols: Record<string, string> = {
  usd: '$',
  eur: '\u20AC',
  gbp: '\u00A3',
  btc: '\u20BF',
  eth: '\u039E',
}

export function formatCurrency(
  value: number | null | undefined,
  currency: string = 'usd',
  opts?: { compact?: boolean; decimals?: number }
): string {
  if (value == null) return 'N/A'

  const symbol = currencySymbols[currency] ?? '$'
  const compact = opts?.compact ?? false

  if (compact) {
    if (Math.abs(value) >= 1e12) return `${symbol}${(value / 1e12).toFixed(2)}T`
    if (Math.abs(value) >= 1e9) return `${symbol}${(value / 1e9).toFixed(2)}B`
    if (Math.abs(value) >= 1e6) return `${symbol}${(value / 1e6).toFixed(2)}M`
    if (Math.abs(value) >= 1e3) return `${symbol}${(value / 1e3).toFixed(2)}K`
  }

  const decimals = opts?.decimals ?? (value >= 1 ? 2 : value >= 0.01 ? 4 : 6)

  return `${symbol}${value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`
}

export function formatPercent(value: number | null | undefined): string {
  if (value == null) return 'N/A'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

export function formatNumber(value: number | null | undefined, compact: boolean = false): string {
  if (value == null) return 'N/A'

  if (compact) {
    if (Math.abs(value) >= 1e12) return `${(value / 1e12).toFixed(2)}T`
    if (Math.abs(value) >= 1e9) return `${(value / 1e9).toFixed(2)}B`
    if (Math.abs(value) >= 1e6) return `${(value / 1e6).toFixed(2)}M`
    if (Math.abs(value) >= 1e3) return `${(value / 1e3).toFixed(2)}K`
  }

  return value.toLocaleString('en-US')
}

export function formatSupply(value: number | null | undefined): string {
  if (value == null) return '\u221E'
  return formatNumber(value, true)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function timeAgo(dateString: string): string {
  const now = Date.now()
  const then = new Date(dateString).getTime()
  const diff = Math.floor((now - then) / 1000)

  if (diff < 60) return `${diff}s ago`
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
