import { useEffect, useRef, useState } from 'react'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const PEOPLE = Array.from({ length: 300 }, (_, i) => ({ id: i, name: `${['Ana', 'Ben', 'Nino', 'Omar'][i % 4]} ${i}` }))
;(window as any).calls = []
const search = async (q: string, from: number) => {
  ;(window as any).calls.push(`${q}:${from}`)
  await new Promise((r) => setTimeout(r, 300))
  const all = PEOPLE.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
  return { rows: all.slice(from, from + 30), more: from + 30 < all.length }
}
/** The list loads all its pages by onReachEnd, the first too. */
export function Search() {
  const [q, setQ] = useState('')
  const [rows, setRows] = useState<typeof PEOPLE>([])
  const [more, setMore] = useState(true)
  const now = useRef(q)
  now.current = q
  const load = async () => {
    const page = await search(q, rows.length)
    if (now.current !== q) return
    setRows((r) => [...r, ...page.rows])
    setMore(page.more)
  }
  return (
    <main className="p-4">
      <GlassInput aria-label="Search" value={q} onValueChange={(next) => { setQ(next); setRows([]); setMore(true) }} />
      <GlassVirtualList aria-label="People" items={rows} itemKey={(p) => p.id} className="mt-3 h-96" onReachEnd={more ? load : undefined} empty="Nobody found">
        {(p) => <GlassItem title={p.name} />}
      </GlassVirtualList>
    </main>
  )
}
/** The list loads all its pages by onReachEnd, the first too. */
/** The same with the search as the key of the list. */
export function Keyed() {
  const [q, setQ] = useState('')
  const [rows, setRows] = useState<typeof PEOPLE>([])
  const [more, setMore] = useState(true)
  const now = useRef(q)
  now.current = q
  const load = async () => {
    const page = await search(q, rows.length)
    if (now.current !== q) return
    setRows((r) => [...r, ...page.rows])
    setMore(page.more)
  }
  return (
    <main className="p-4">
      <GlassInput aria-label="Search" value={q} onValueChange={(next) => { setQ(next); setRows([]); setMore(true) }} />
      <GlassVirtualList key={q} aria-label="People" items={rows} itemKey={(p) => p.id} className="mt-3 h-96" onReachEnd={more ? load : undefined} empty="Nobody found">
        {(p) => <GlassItem title={p.name} />}
      </GlassVirtualList>
    </main>
  )
}
