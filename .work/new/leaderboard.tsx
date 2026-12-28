import { useState } from 'react'

import { GlassLeaderboard, type GlassLeaderboardEntry, type GlassLeaderboardProps } from '@/components/liquid-glass/glass-leaderboard'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (...v: unknown[]) => void (w.said = [...(w.said ?? []), v])
const LIST: GlassLeaderboardEntry[] = [
  { id: 'd', name: 'Dora', score: 40, change: -2 },
  { id: 'a b', name: 'Ana', score: 90, change: 3, href: '#ana' },
  { id: 'c', name: 'Cyril', score: 60, change: 0, onSelect: () => log('c') },
  { id: 'b', name: 'Bo', score: 60 },
  { id: 'n', name: 'Nobody yet', score: null },
  { id: 'e', name: 'Eve', score: 10, me: true, description: 'North' },
  { id: 'x', name: 'Not a number', score: NaN },
  { id: 'f', name: 'Fay', score: 0 },
  { id: 'g', name: 'Gus', score: -5 },
]
const Live = ({ begin = LIST, ...props }: Partial<GlassLeaderboardProps> & { begin?: GlassLeaderboardEntry[] }) => {
  const [items, set] = useState(begin)
  w.set = set
  return <GlassLeaderboard aria-label="Scores" items={items} {...props} />
}
export const Basic = () => <Live />
export const Podium = () => <Live podium max={4} />
export const Down = () => <Live goodWhen="down" format={(n) => `${n} s`} variant="bare" />
export const Many = () => <Live podium begin={Array.from({ length: 120 }, (_, i) => ({ id: `${i}`, name: `Person ${i}`, score: 1e6 - i * 997, change: (i % 7) - 3 }))} />
export const Empty = () => <Live begin={[]} podium />
const LONG = 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogoch'
export const Long = () => <Live podium className="w-72" begin={[1, 2, 3, 4, 5].map((i) => ({ id: `${i}`, name: `${LONG} ${i}`, score: 123456789 - i, description: LONG, me: i !== 3, change: 1234, href: i % 2 ? '#' : undefined }))} />
export const Two = () => <Live podium begin={LIST.slice(0, 2)} />
export const One = () => <Live podium begin={[{ id: 'n', name: 'Nobody', score: null }]} />
export const German = () => <Live locale="de" labels={{ me: 'Du', place: (n) => `Platz ${n}` }} format={{ minimumFractionDigits: 2 }} max={0} />
/** As narrow as on a page of 320 px. */
export const Names = () => <Live className="w-60" podium begin={[{ id: '1', name: 'Yuki Ono', score: 9 }, { id: '2', name: 'Ana Beridze', score: 8 }, { id: '3', name: 'Kwame Mensah', score: 7 }]} />
