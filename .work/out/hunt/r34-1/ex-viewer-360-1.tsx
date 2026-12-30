'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

/** Where you would have photos: a toy of blocks, each `[x, y, z, wide, tall, deep, hue, full, light]`, drawn from 48 sides. */
const truck = [
  ...[-0.52, 0.52].flatMap((x) => [0.95, -0.35, -0.95].map((z) => [x, 0.24, z, 0.2, 0.48, 0.48, 220, 12, 24])),
  [0, 0.52, 0, 0.9, 0.16, 2.7, 220, 12, 40],
  [0, 0.98, 0.95, 1.1, 0.76, 0.78, 8, 72, 52],
  [0, 1.5, 0.88, 0.96, 0.28, 0.6, 205, 50, 70],
  [0, 1.2, -0.45, 1.14, 1.2, 1.84, 42, 85, 62],
] as const

function draw(turn: number) {
  const [sin, cos, up, low] = [Math.sin(turn), Math.cos(turn), Math.sin(0.4), Math.cos(0.4)]
  /** To the right, up and to the front, as it is seen from a little above. */
  const see = (x: number, y: number, z: number) => {
    const [a, b] = [x * cos + z * sin, z * cos - x * sin]
    return [a, y * low - b * up, b * low + y * up]
  }
  const blocks = truck
    .map(([x, y, z, w, h, d, hue, full, bright]) => {
      const sides = [[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].map((n) => {
        const [i, j] = [0, 1, 2].filter((axis) => !n[axis])
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
          const at = [...n]
          at[i] = a
          at[j] = b
          const [sx, sy] = see(x + (at[0] * w) / 2, y + (at[1] * h) / 2, z + (at[2] * d) / 2)
          return `${(200 + sx * 104).toFixed(1)},${(318 - sy * 104).toFixed(1)}`
        })
        const [right, , front] = see(n[0], n[1], n[2])
        const light = bright + (n[1] ? 12 : right * 8 + front * 3 - 6)
        return front > 0.001 ? `<path d="M${corners.join('L')}z" fill="hsl(${hue} ${full}% ${light.toFixed(1)}%)" stroke="hsl(${hue} ${full}% ${light.toFixed(1)}%)" stroke-linejoin="round"/>` : ''
      })
      return { depth: see(x, y, z)[2], sides: sides.join('') }
    })
    .sort((a, b) => a.depth - b.depth)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400"><ellipse cx="200" cy="318" rx="112" ry="46" fill="#000" opacity=".1"/>${blocks.map(({ sides }) => sides).join('')}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
const images = Array.from({ length: 48 }, (_, i) => draw((i * Math.PI) / 24))
const sides = { Front: 0, Side: 90, Back: 180 }

// It turns by itself until somebody takes it. The angle is yours to keep, so any button of yours can turn it to a side: it
// goes there the shorter way round.
export default function Demo() {
  const [angle, setAngle] = useState(45)
  return (
    <GlassPanel className="flex w-full max-w-sm flex-col gap-3 p-4">
      <GlassViewer360 alt="A toy truck with a yellow load" images={images} ratio={4 / 3} autoPlay duration={12} value={angle} onValueChange={setAngle} />
      <div className="flex justify-center gap-2">
        {Object.entries(sides).map(([name, side]) => (
          <GlassSoftButton key={name} aria-pressed={angle === side} onClick={() => setAngle(side)}>
            {name}
          </GlassSoftButton>
        ))}
      </div>
    </GlassPanel>
  )
}
