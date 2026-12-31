import { useState } from 'react'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
type N = { id: number; name: string; h: number }
/** A board of notes: Copy puts a second one before all, Delete takes one away and the toast's Undo puts it back. */
export function Board() {
  const [notes, set] = useState<N[]>(Array.from({ length: 6 }, (_, i) => ({ id: i, name: 'Note ' + (i + 1), h: 90 + (i % 3) * 20 }))); const [next, setNext] = useState(100)
  return <><GlassToaster /><GlassMasonryGrid columnWidth={150} className="gap-4">{notes.map((n) => <GlassPanel key={n.id} data-n={n.name} className="p-3"><div style={{ height: n.h }}>{n.name}</div>
    <GlassSoftButton size="sm" aria-label={'Copy ' + n.name} onClick={() => { set((a) => [{ ...n, id: next, name: 'Copy' + next }, ...a]); setNext(next + 1) }}>Copy</GlassSoftButton>
    <GlassSoftButton size="sm" aria-label={'Delete ' + n.name} onClick={() => { const at = notes.indexOf(n); set((a) => a.filter((x) => x !== n)); toast(n.name + ' deleted', { action: { label: 'Undo', onAction: () => set((a) => [...a.slice(0, at), n, ...a.slice(at)]) } }) }}>Delete</GlassSoftButton></GlassPanel>)}</GlassMasonryGrid></>
}
/** Newest first, as every feed has it: eight come while the pointer lies on it. */
export function Feed() {
  const [n, set] = useState(6); (globalThis as any).come = () => set((x) => x + 1)
  return <GlassMasonryGrid>{Array.from({ length: n }, (_, i) => n - i).map((id) => <GlassPanel key={id} data-n={'Post ' + id} className="p-3"><div style={{ height: 90 + (id % 3) * 30 }}>Post {id}</div></GlassPanel>)}</GlassMasonryGrid>
}
