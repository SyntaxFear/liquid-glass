'use client'

import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

/** Where you would have photos: a chair of blocks, each `[x, y, z, wide, tall, deep, colour]`, drawn from 36 sides. */
const chair = [
  ...[-0.62, 0.62].flatMap((x) => [[x, 0.45, 0.6, 0.12, 0.9, 0.12, 28], [x, 1.1, -0.6, 0.12, 2.2, 0.12, 28]]),
  [0, 0.92, 0, 1.36, 0.12, 1.36, 32],
  [0, 1.05, 0.04, 1.2, 0.16, 1.16, 205],
  [0, 1.75, -0.6, 1.12, 0.62, 0.1, 32],
] as const

function draw(turn: number) {
  const [sin, cos, up, low] = [Math.sin(turn), Math.cos(turn), Math.sin(0.4), Math.cos(0.4)]
  /** To the right, up and to the front, as it is seen from a little above. */
  const see = (x: number, y: number, z: number) => {
    const [a, b] = [x * cos + z * sin, z * cos - x * sin]
    return [a, y * low - b * up, b * low + y * up]
  }
  const blocks = chair
    .map(([x, y, z, w, h, d, hue]) => {
      const sides = [[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].map((n) => {
        const [i, j] = [0, 1, 2].filter((axis) => !n[axis])
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
          const at = [...n]
          at[i] = a
          at[j] = b
          const [sx, sy] = see(x + (at[0] * w) / 2, y + (at[1] * h) / 2, z + (at[2] * d) / 2)
          return `${(200 + sx * 118).toFixed(1)},${(318 - sy * 118).toFixed(1)}`
        })
        const [right, , front] = see(n[0], n[1], n[2])
        const light = n[1] ? 68 : 44 + right * 10 + front * 4
        return front > 0.001 ? `<path d="M${corners.join('L')}z" fill="hsl(${hue} 45% ${light.toFixed(1)}%)" stroke="hsl(${hue} 45% ${light.toFixed(1)}%)" stroke-linejoin="round"/>` : ''
      })
      return { depth: see(x, y, z)[2], sides: sides.join('') }
    })
    .sort((a, b) => a.depth - b.depth)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400"><ellipse cx="200" cy="318" rx="112" ry="46" fill="#000" opacity=".1"/>${blocks.map(({ sides }) => sides).join('')}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
const images = Array.from({ length: 36 }, (_, i) => draw((i * Math.PI) / 18))

// Drag the chair, or the drop on the ring under it: the drop is where the front looks. Let go in the middle of a turn and it
// runs on a little. The button turns it by itself. With the keyboard ← and → turn it, picture by picture.
export default function Demo() {
  return <GlassViewer360 alt="A chair of oak with a blue cushion" images={images} defaultValue={30} className="max-w-xs" />
}
