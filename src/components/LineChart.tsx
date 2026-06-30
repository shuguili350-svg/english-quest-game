interface LineChartProps {
  values: number[]
  width?: number
  height?: number
  max?: number
}

/** Minimal score-trajectory line chart rendered as inline SVG. */
export default function LineChart({
  values,
  width = 320,
  height = 160,
  max = 100,
}: LineChartProps) {
  const pad = 24
  const innerW = width - pad * 2
  const innerH = height - pad * 2

  if (values.length === 0) {
    return <p className="py-6 text-center text-sm text-quest-text/50">还没有数据，先去闯关吧！</p>
  }

  const stepX = values.length > 1 ? innerW / (values.length - 1) : 0
  const points = values.map((v, i) => {
    const x = pad + (values.length > 1 ? i * stepX : innerW / 2)
    const y = pad + innerH - (Math.min(v, max) / max) * innerH
    return { x, y }
  })

  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ')

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="学习轨迹曲线">
      {/* gridlines at 60 (pass) and 100 */}
      {[60, 100].map((g) => {
        const y = pad + innerH - (g / max) * innerH
        return (
          <g key={g}>
            <line x1={pad} y1={y} x2={width - pad} y2={y} stroke="#e5e7eb" strokeDasharray="4 4" />
            <text x={4} y={y + 4} fontSize="10" fill="#9ca3af">
              {g}
            </text>
          </g>
        )
      })}
      <path d={path} fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#f97316" />
      ))}
    </svg>
  )
}
