/** Geometry for the scrolling ribbon: waypoints plus one smooth path with a few loops between them. */
const XS = [640, 300, 580, 770, 360, 640, 300, 600] as const
export const STEP_GAP = 210
export const TOP = 140

export function journeyGeometry(count: number) {
  const height = TOP + (count - 1) * STEP_GAP + 160
  const points = Array.from({ length: count }, (_, i) => [XS[i % XS.length] ?? 500, TOP + i * STEP_GAP] as const)
  const first = points[0] ?? [500, TOP]
  let d = `M${first[0] + 300} -20 C ${first[0] + 260} 60, ${first[0] + 120} ${first[1] - 10}, ${first[0]} ${first[1]}`
  points.forEach(([x, y], i) => {
    const next = points[i + 1]
    if (!next) return
    const [nx, ny] = next
    const side = i % 2 === 0 ? -1 : 1
    if (i % 3 === 1) {
      // Loop halfway between the two stops.
      const mx = (x + nx) / 2 + side * 120
      const my = (y + ny) / 2
      d += ` C ${x + side * 220} ${y + 20}, ${mx - side * 40} ${my - 60}, ${mx} ${my}`
      d += ` C ${mx + side * 80} ${my + 40}, ${mx + side * 70} ${my - 70}, ${mx} ${my - 40}`
      d += ` C ${mx - side * 50} ${my - 10}, ${nx + side * 160} ${ny - 40}, ${nx} ${ny}`
    } else {
      d += ` C ${x + side * 300} ${y + 40}, ${nx - side * 260} ${ny - 50}, ${nx} ${ny}`
    }
  })
  const last = points[points.length - 1] ?? first
  d += ` C ${last[0] - 200} ${last[1] + 40}, ${last[0] - 340} ${height - 60}, ${last[0] - 380} ${height - 10}`
  return { points, height, d, start: [first[0] + 300, -20] as const, end: [last[0] - 380, height - 10] as const }
}

/** Mobile gutter squiggle in a 60 × 1000 box (stretched to the list height). */
export function gutterPath(count: number) {
  const seg = 1000 / count
  let d = 'M30 0'
  for (let i = 0; i < count; i++) {
    const y0 = i * seg
    const x = i % 2 === 0 ? 52 : 8
    d += ` C ${x} ${y0 + seg * 0.25}, ${x} ${y0 + seg * 0.75}, 30 ${y0 + seg}`
  }
  return d
}
