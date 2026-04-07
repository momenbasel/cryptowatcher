import { useMemo } from 'react'

interface SparklineChartProps {
  data: number[]
  width?: number
  height?: number
  positive?: boolean
}

export default function SparklineChart({
  data,
  width = 120,
  height = 40,
  positive = true,
}: SparklineChartProps) {
  const path = useMemo(() => {
    if (!data || data.length === 0) return ''

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width
      const y = height - ((value - min) / range) * (height - 4) - 2
      return `${x},${y}`
    })

    return `M${points.join(' L')}`
  }, [data, width, height])

  const gradientId = useMemo(
    () => `sparkline-${Math.random().toString(36).substring(2, 9)}`,
    []
  )

  const areaPath = useMemo(() => {
    if (!path) return ''
    return `${path} L${width},${height} L0,${height} Z`
  }, [path, width, height])

  const color = positive ? '#10b981' : '#ef4444'

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
