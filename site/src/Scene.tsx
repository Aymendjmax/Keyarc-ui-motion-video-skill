/** The frame is the only input. Plain geometry, no SVG filters, so scrubbing stays smooth. */
export function Scene({ frame }: { frame: number }) {
  const t = frame / 90
  const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
  const at = (v: number) => { const u = 1 - v; return [u * u * 90 + 2 * u * v * 130 + v * v * 470, u * u * 250 + 2 * u * v * 30 + v * v * 110] }
  const r = 40 + 34 * e
  const left: string[] = [], right: string[] = []
  for (let i = 0; i <= 24; i++) {
    const k = i / 24, [x, y] = at(e * k), [px, py] = at(Math.max(0, e * k - 0.01)), [nx, ny] = at(Math.min(1, e * k + 0.01))
    const d = Math.hypot(nx - px, ny - py) || 1
    const w = (12 + 28 * (1 - k) ** 4 + (r - 12) * k ** 4) * (k > 0 && k < 1 ? 1 - 0.55 * e * Math.sin(Math.PI * k) : 1)
    left.push(`${x - ((ny - py) / d) * w},${y + ((nx - px) / d) * w}`)
    right.unshift(`${x + ((ny - py) / d) * w},${y - ((nx - px) / d) * w}`)
  }
  const [x, y] = at(e)
  return (
    <svg viewBox="0 0 560 320" role="img" aria-label={`frame ${frame}`}>
      <path d="M90 250Q130 30 470 110" fill="none" stroke="currentColor" strokeOpacity=".25" strokeDasharray="3 9" />
      <circle cx="470" cy="110" r="74" fill="none" stroke="#C8F400" strokeDasharray="5 8" />
      <g fill="#C8F400"><polygon points={[...left, ...right].join(' ')} /><circle cx="90" cy="250" r="40" /><circle cx={x} cy={y} r={r} /></g>
    </svg>
  )
}
