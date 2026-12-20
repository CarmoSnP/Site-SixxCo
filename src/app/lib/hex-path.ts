export type Point = [number, number]

// SVG path for any polygon with rounded corners. `radius` is the corner cut, capped at 45% of each edge.
export function roundedPolygon(points: Point[], radius: number): string {
  const n = points.length
  const toward = (a: Point, b: Point): Point => {
    const t = Math.min(radius / Math.hypot(b[0] - a[0], b[1] - a[1]), 0.45)
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  }
  const f = (p: Point) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${f(toward(p, points[(i + n - 1) % n]))} Q${f(p)} ${f(toward(p, points[(i + 1) % n]))}`)
  return `${d.join(' ')} Z`
}

// Regular hexagon with rounded corners. rot is in degrees; rot 0 puts a vertex on the right (flat top).
// round is the corner cut as a share of the edge (a regular hexagon's edge equals its radius).
export function hexPath(cx: number, cy: number, r: number, rot = 0, round = 0.2): string {
  const pts = Array.from({ length: 6 }, (_, i): Point => {
    const a = (Math.PI / 180) * (60 * i + rot)
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  })
  return roundedPolygon(pts, r * round)
}

// The four pieces of the Sixx isotipo, traced from public/assets/img/mark-dark.webp (1000×871 box).
export const ISOTIPO = {
  size: [1000, 871] as Point,
  corner: 38,
  pieces: {
    top: [[500, 0], [630, 80], [630, 200], [500, 288], [370, 200], [370, 80]],
    left: [[0, 300], [180, 190], [455, 345], [455, 425], [180, 578], [0, 460]],
    right: [[1000, 300], [820, 190], [545, 345], [545, 425], [820, 578], [1000, 460]],
    bottom: [[500, 482], [665, 580], [665, 770], [500, 870], [335, 770], [335, 580]],
  } satisfies Record<string, Point[]>,
}

// Scale an isotipo piece around the mark's center, rotate it (degrees) and move it to (cx, cy).
export function placePiece(points: Point[], scale: number, rot: number, cx: number, cy: number): Point[] {
  const [w, h] = ISOTIPO.size
  const a = (Math.PI / 180) * rot
  return points.map(([x, y]) => {
    const px = (x - w / 2) * scale
    const py = (y - h / 2) * scale
    return [cx + px * Math.cos(a) - py * Math.sin(a), cy + px * Math.sin(a) + py * Math.cos(a)]
  })
}
