/**
 * Geometry for the stop-motion paper airplane. Everything is a pure function of the
 * frame number, so the server and browser draw the same thing.
 */
type Point = readonly [number, number]

export const PLANE_VIEWBOX = "0 0 640 240"
export const PLANE_FPS = 12

/** One bob up and down. A multiple of 6 so the redraw cycle below loops seamlessly. */
export const PLANE_FRAMES = 12

/** The path the plane has flown, as cubic curves. It hovers at the end. */
const CURVES: readonly (readonly [Point, Point, Point, Point])[] = [
  [[20, 190], [110, 230], [190, 190], [270, 150]],
  [[270, 150], [350, 110], [420, 40], [350, 26]],
  [[350, 26], [285, 14], [275, 110], [370, 140]],
  [[370, 140], [440, 162], [500, 130], [545, 90]],
]

const STEPS = 60
const samples: { x: number; y: number; at: number }[] = []
for (const [a, b, c, d] of CURVES) {
  for (let i = samples.length ? 1 : 0; i <= STEPS; i++) {
    const t = i / STEPS
    const u = 1 - t
    const on = (k: 0 | 1) =>
      u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]
    const x = on(0)
    const y = on(1)
    const last = samples[samples.length - 1]
    samples.push({ x, y, at: last ? last.at + Math.hypot(x - last.x, y - last.y) : 0 })
  }
}
const TOTAL = samples[samples.length - 1].at

/** Position and heading (radians) at a distance along the path. */
function pointAt(distance: number) {
  const s = Math.min(Math.max(distance, 0), TOTAL)
  const i = Math.max(1, samples.findIndex((p) => p.at >= s))
  const p = samples[i - 1]
  const q = samples[i]
  const t = (s - p.at) / (q.at - p.at || 1)
  return {
    x: p.x + (q.x - p.x) * t,
    y: p.y + (q.y - p.y) * t,
    angle: Math.atan2(q.y - p.y, q.x - p.x),
  }
}

/** Repeatable "random" number from -1 to 1. */
function jitter(seed: number) {
  const n = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return (n - Math.floor(n)) * 2 - 1
}

const f = (n: number) => n.toFixed(1)

// Nose, far wing, fold, keel, inner crease, near wing. The nose points along +x.
const NOSE = 0, FAR = 1, FOLD = 2, KEEL = 3, CREASE = 4, NEAR = 5
const PLANE: readonly Point[] = [[52, 0], [-23, -29], [-5, -10], [-28, 22], [-3, 10], [2, 35]]

/** Three slightly different drawings of the plane, cycled so the lines "boil". */
const DRAWINGS = [0, 1, 2].map((n) => {
  const p = PLANE.map(([x, y], i) => [x + jitter(n * 31 + i) * 1.3, y + jitter(n * 57 + i + 9) * 1.3])
  const face = (...ids: number[]) => `M${ids.map((i) => `${f(p[i][0])} ${f(p[i][1])}`).join("L")}Z`
  return {
    wings: face(NOSE, FAR, FOLD) + face(NOSE, CREASE, NEAR),
    keel: face(NOSE, FOLD, KEEL, CREASE),
  }
})

const DASH = 19
const GAP = 14
/** Space left between the plane's tail and the newest dash. */
const TAIL_GAP = 40

/** One tapered brush stroke along the path, nudged a little on each redraw. */
function dash(start: number, end: number, seed: number) {
  const dx = jitter(seed) * 0.8
  const dy = jitter(seed + 5) * 0.8
  const left: string[] = []
  const right: string[] = []
  for (let i = 0; i <= 6; i++) {
    const t = i / 6
    const { x, y, angle } = pointAt(start + (end - start) * t)
    const w = 0.7 + 1.5 * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.12))
    const nx = -Math.sin(angle) * w
    const ny = Math.cos(angle) * w
    left.push(`${f(x + nx + dx)} ${f(y + ny + dy)}`)
    right.unshift(`${f(x - nx + dx)} ${f(y - ny + dy)}`)
  }
  return `M${left.concat(right).join("L")}Z`
}

const PLANE_AT = pointAt(TOTAL)

export function planeFrame(frame: number) {
  // Each drawing is held for two frames, like animating "on twos"
  const redraw = Math.floor(frame / 2) % 3
  const bob = Math.sin((frame / PLANE_FRAMES) * Math.PI * 2)
  const angle = (PLANE_AT.angle * 180) / Math.PI + bob * 3

  const dashes: string[] = []
  for (let start = 0, i = 0; start < TOTAL - TAIL_GAP; start += DASH + GAP, i++) {
    const end = Math.min(start + DASH, TOTAL - TAIL_GAP)
    if (end - start > 4) dashes.push(dash(start, end, i * 13 + redraw * 101))
  }

  return {
    ...DRAWINGS[redraw],
    dashes,
    transform: `translate(${f(PLANE_AT.x)} ${f(PLANE_AT.y - bob * 4)}) rotate(${f(angle)})`,
  }
}
