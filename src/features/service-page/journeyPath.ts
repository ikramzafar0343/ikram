/**
 * Geometry for the journey ribbon. Stops sit on a gently weaving spine; every third gap gets one small,
 * symmetrical loop placed away from the text. Desktop centres the spine (text alternates sides); mobile
 * runs it down a left gutter (text always on the right).
 */
type Layout = { width: number; cx: number; sway: number; gap: number; top: number; loop: number; startDx: number; endDx: number; loopSide?: 1 | -1 }

export const DESKTOP: Layout = { width: 1000, cx: 500, sway: 46, gap: 250, top: 150, loop: 62, startDx: 330, endDx: -300 }
export const MOBILE: Layout = { width: 400, cx: 44, sway: 14, gap: 300, top: 70, loop: 26, startDx: 120, endDx: 0, loopSide: 1 }

export function journeyGeometry(count: number, L: Layout = DESKTOP) {
  const height = L.top + (count - 1) * L.gap + (L === MOBILE ? 230 : 170)
  const points = Array.from({ length: count }, (_, i) => [L.cx + (i % 2 === 0 ? -L.sway : L.sway), L.top + i * L.gap] as const)
  const first = points[0] ?? [L.cx, L.top]
  let d = `M${L.cx + L.startDx} 0 C ${L.cx + L.startDx * 0.9} ${L.top * 0.55}, ${first[0] + 30} ${first[1] - 60}, ${first[0]} ${first[1]}`
  points.forEach(([x, y], i) => {
    const next = points[i + 1]
    if (!next) return
    const [nx, ny] = next
    if (i % 3 === 1) {
      // Loop sits away from the text: alternate sides on desktop, always toward the gutter edge on mobile.
      const my = (y + ny) / 2 + L.gap * 0.12
      const side = L.loopSide ?? (i % 2 === 0 ? -1 : 1)
      const r = L.loop
      d += ` C ${x} ${y + L.gap * 0.24}, ${L.cx} ${my - r * 0.8}, ${L.cx} ${my}`
      d += ` C ${L.cx} ${my + r * 0.55}, ${L.cx + side * r} ${my + r * 0.55}, ${L.cx + side * r} ${my}`
      d += ` C ${L.cx + side * r} ${my - r * 0.55}, ${L.cx} ${my - r * 0.55}, ${L.cx} ${my}`
      d += ` C ${L.cx} ${my + r * 0.8}, ${nx} ${ny - L.gap * 0.24}, ${nx} ${ny}`
    } else {
      d += ` C ${x} ${y + L.gap * 0.45}, ${nx} ${ny - L.gap * 0.45}, ${nx} ${ny}`
    }
  })
  const last = points[points.length - 1] ?? first
  const end = [L.cx + L.endDx, height - 24] as const
  d += L.endDx === 0 ? ` C ${last[0]} ${last[1] + 80}, ${end[0]} ${end[1] - 80}, ${end[0]} ${end[1]}` : ` C ${last[0]} ${last[1] + 90}, ${end[0] + 120} ${end[1]}, ${end[0]} ${end[1]}`
  return { points, height, d, end }
}
