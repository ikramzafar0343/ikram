/**
 * Geometry for the journey ribbon (viewBox 1000 wide). Stops sit on a gently weaving centre spine;
 * text alternates left and right of it, so the line never crosses a title. Every third gap gets one
 * small, symmetrical loop as an accent.
 */
export const GAP = 250
const TOP = 150
const CX = 500
const SWAY = 46

export function journeyGeometry(count: number) {
  const height = TOP + (count - 1) * GAP + 170
  const points = Array.from({ length: count }, (_, i) => [CX + (i % 2 === 0 ? -SWAY : SWAY), TOP + i * GAP] as const)
  const first = points[0] ?? [CX, TOP]
  let d = `M${CX + 330} 0 C ${CX + 300} ${TOP * 0.55}, ${first[0] + 40} ${first[1] - 70}, ${first[0]} ${first[1]}`
  points.forEach(([x, y], i) => {
    const next = points[i + 1]
    if (!next) return
    const [nx, ny] = next
    if (i % 3 === 1) {
      // Loop sits on the side away from this stop's text (even stops have text on the right).
      const my = (y + ny) / 2 + 30
      const side = i % 2 === 0 ? -1 : 1
      d += ` C ${x} ${y + 60}, ${CX} ${my - 50}, ${CX} ${my}`
      d += ` C ${CX} ${my + 34}, ${CX + side * 62} ${my + 34}, ${CX + side * 62} ${my}`
      d += ` C ${CX + side * 62} ${my - 34}, ${CX} ${my - 34}, ${CX} ${my}`
      d += ` C ${CX} ${my + 50}, ${nx} ${ny - 60}, ${nx} ${ny}`
    } else {
      d += ` C ${x} ${y + GAP * 0.45}, ${nx} ${ny - GAP * 0.45}, ${nx} ${ny}`
    }
  })
  const last = points[points.length - 1] ?? first
  const end = [CX - 300, height - 24] as const
  d += ` C ${last[0]} ${last[1] + 90}, ${end[0] + 120} ${end[1]}, ${end[0]} ${end[1]}`
  return { points, height, d, end }
}
