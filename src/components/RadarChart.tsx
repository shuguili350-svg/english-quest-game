interface RadarChartProps {
  axes: { label: string; value: number }[]
  size?: number
  max?: number
}

/** Four-dimension (听说读写) skill radar rendered as inline SVG. */
export default function RadarChart({ axes, size = 240, max = 100 }: RadarChartProps) {
  const cx = size / 2
  const cy = size / 2
  const radius = size / 2 - 36
  const n = axes.length

  function point(value: number, index: number) {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2
    const r = (Math.min(value, max) / max) * radius
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
  }

  function axisPoint(index: number, scale = 1) {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2
    return { x: cx + radius * scale * Math.cos(angle), y: cy + radius * scale * Math.sin(angle) }
  }

  const dataPath =
    axes
      .map((a, i) => {
        const p = point(a.value, i)
        return `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
      })
      .join(' ') + ' Z'

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-60" role="img" aria-label="听说读写能力雷达图">
      {/* concentric rings */}
      {[0.33, 0.66, 1].map((scale) => (
        <polygon
          key={scale}
          points={axes
            .map((_, i) => {
              const p = axisPoint(i, scale)
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
            })
            .join(' ')}
          fill="none"
          stroke="#e5e7eb"
        />
      ))}
      {/* spokes + labels */}
      {axes.map((a, i) => {
        const edge = axisPoint(i)
        const label = axisPoint(i, 1.18)
        return (
          <g key={a.label}>
            <line x1={cx} y1={cy} x2={edge.x} y2={edge.y} stroke="#e5e7eb" />
            <text
              x={label.x}
              y={label.y + 4}
              fontSize="13"
              fontWeight="600"
              fill="#475569"
              textAnchor="middle"
            >
              {a.label}
            </text>
          </g>
        )
      })}
      {/* data polygon */}
      <path d={dataPath} fill="rgba(249,115,22,0.25)" stroke="#f97316" strokeWidth="2" />
      {axes.map((a, i) => {
        const p = point(a.value, i)
        return <circle key={a.label} cx={p.x} cy={p.y} r="3" fill="#f97316" />
      })}
    </svg>
  )
}
