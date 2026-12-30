'use client'

import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'

/** Always the same numbers, so that the town is the same one every time. */
const dice = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

/** A flat map where you would have a photo: a town by a river, with more in it than can be seen from here. */
const town = (() => {
  const next = dice(77)
  const roofs = ['#d9694a', '#e08a5b', '#c9573f', '#e6a06c', '#b9c4cc', '#d8cfc0']
  let houses = ''
  for (let row = 0; row < 15; row++)
    for (let col = 0; col < 26; col++) {
      const [x, y] = [col * 24 + 5, row * 27 + 6]
      const river = 210 + Math.sin(x / 95) * 46
      if (Math.abs(y + 9 - river) < 44 || (col > 16 && col < 22 && row > 9 && row < 14) || next() < 0.06) continue
      const [w, h, roof] = [12 + next() * 5, 13 + next() * 5, roofs[Math.floor(next() * roofs.length)]]
      houses += `<path fill="#000" opacity=".13" d="M${x + 1.5} ${y + 1.5}h${w}v${h}h-${w}z"/><path fill="${roof}" d="M${x} ${y}h${w}v${h}h-${w}z"/><path fill="#fff" opacity=".22" d="M${x} ${y}h${w}v${h / 2}h-${w}z"/><path fill="#5b4038" d="M${x + w * 0.65} ${y + 2.5}h2.4v2.4h-2.4z"/><path fill="#fdf3d0" d="M${x + 2} ${y + h - 5}h2v2.6h-2zm4 0h2v2.6h-2z"/>`
    }
  let trees = ''
  for (let i = 0; i < 46; i++) {
    const [x, y, r] = [412 + next() * 108, 278 + next() * 92, 2.6 + next() * 3]
    trees += `<circle cx="${x + 0.8}" cy="${y + 1}" r="${r}" fill="#3f7347"/><circle cx="${x}" cy="${y}" r="${r}" fill="#68a568"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 2.6}" fill="#8dc286"/>`
  }
  const river = Array.from({ length: 33 }, (_, i) => `${i * 20} ${210 + Math.sin((i * 20) / 95) * 46}`).join(' ')
  const boat = (x: number, y: number, hull: string) =>
    `<g transform="translate(${x} ${y})"><path fill="#bfe3f0" d="m-22 0 12-3v6z"/><path fill="${hull}" d="M-10-3.4H6L11 0 6 3.4h-16z"/><path fill="#fff" d="M-6-2H3v4h-9z"/><path fill="#33566b" d="M-4-1h2v2h-2zm3 0h2v2h-2z"/></g>`
  const bridge = (x: number) => {
    const y = 210 + Math.sin(x / 95) * 46
    return `<path fill="#efe7d8" d="M${x - 5} ${y - 38}h10v76h-10z"/><path stroke="#b7aa94" stroke-width="1" d="M${x - 5} ${y - 38}v76M${x + 5} ${y - 38}v76"/><circle cx="${x}" cy="${y - 12}" r="1.6" fill="#d9483a"/><circle cx="${x + 1}" cy="${y + 9}" r="1.6" fill="#2f6f9e"/>`
  }
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1860" height="1240" viewBox="0 0 620 413"><path fill="#ece4d6" d="M0 0h620v413H0z"/><path fill="#b9d8a4" d="M404 268h124v112H404z"/>${houses}${trees}<path d="M412 324q52-34 110 8" fill="none" stroke="#efe7d8" stroke-width="3"/><circle cx="466" cy="311" r="8" fill="#efe7d8"/><circle cx="466" cy="311" r="5" fill="#5fb4d3"/><circle cx="466" cy="311" r="1.6" fill="#fff"/><polyline points="${river}" fill="none" stroke="#cfdcc6" stroke-width="76"/><polyline points="${river}" fill="none" stroke="#4ba3c7" stroke-width="66"/>${boat(108, 252, '#d9483a')}${boat(250, 232, '#f2c14e')}${boat(545, 188, '#2f6f9e')}${bridge(190)}${bridge(390)}</svg>`,
  )}`
})()

// Point at the picture and the lens is there. A finger that rests on it brings the lens above itself. While nobody uses it
// the lens lies on the park. The picture is larger than its place, so it is sharp in the lens.
export default function Demo() {
  return (
    <GlassMagnifier rest={{ x: 75, y: 74 }} zoom={2.5} className="aspect-[3/2] max-w-xl">
      <img src={town} alt="A town by a river, seen from above: two bridges, three boats and a park" />
    </GlassMagnifier>
  )
}
