// A mountain hut's beds: a row a guest, sent home by holding; the list is drawn anew ten times a second by the weather; the night is closed from a dialog, and a long hold on a card opens its menu.
import { useEffect, useState } from 'react'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = globalThis as any; w.heard = []
export function Scene() { const [t, setT] = useState(0), [g, setG] = useState(['Ada', 'Bo', 'Cy', 'Di']), [shut, setShut] = useState(0)
  useEffect(() => { const i = setInterval(() => setT((n) => n + 1), 100); return () => clearInterval(i) }, [])
  return <main className="flex h-[1600px] flex-col gap-5 p-2"><p>Wind <span data-wind="">{t}</span></p>
    <GlassTable aria-label="Guests"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead>Bed</GlassTableHead><GlassTableHead><span className="sr-only">Home</span></GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{g.map((n, i) => <GlassTableRow key={n}><GlassTableCell>{n}</GlassTableCell><GlassTableCell>{i + 1}</GlassTableCell><GlassTableCell><GlassHoldButton size="sm" variant="soft" onConfirm={() => { w.heard.push(`${n} at ${t}`); setG((a) => a.filter((x) => x !== n)) }}>{`Hold to send ${n} home`}</GlassHoldButton></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
    <GlassContextMenu><GlassContextMenuTrigger><GlassPanel className="flex flex-col gap-3 p-4"><p>The night</p><GlassHoldButton variant="soft" tone="neutral" resetAfter={900} successLabel={`Shut ${shut}`} onConfirm={() => { w.heard.push('shut'); setShut((n) => n + 1) }}>{`Hold to shut, wind ${Math.floor(t / 10)}`}</GlassHoldButton></GlassPanel></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem>Print</GlassMenuItem></GlassContextMenuContent></GlassContextMenu></main> }
