import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarAction, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'

const W = (typeof window === 'undefined' ? {} : window) as any; W.log = []; W.codes = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type Good = { id: number; name: string; code: string; stock: number }
const ALL: Good[] = Array.from({ length: 140 }, (_, i) => ({ id: i, name: `${['Tea', 'Oil', 'Salt', 'Rice', 'Honey from the high meadows behind the old monastery'][i % 5]} ${i}`, code: String(4000000000000 + i), stock: (i * 7) % 50 }))
const reader: GlassBarcodeDetector = { detect: async () => W.codes.map((rawValue: string) => ({ rawValue, format: 'ean_13', boundingBox: { x: 200, y: 180, width: 220, height: 90 } })) as any }
function useStream() {
  const [s, set] = useState<MediaStream>()
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }); const x = c.getContext('2d')!; let n = 0; const t = setInterval(() => { x.fillStyle = `hsl(210 20% ${70 + (n++ % 3)}%)`; x.fillRect(0, 0, 640, 480); x.fillStyle = '#fff'; x.fillRect(190, 170, 240, 110); x.fillStyle = '#111'; for (let i = 0; i < 40; i++) if ((i * 7) % 3) x.fillRect(205 + i * 5, 180, 3, 90) }, 60); set(c.captureStream(15)); return () => clearInterval(t) }, [])
  return s
}
const STOCK = Array.from({ length: 100 }, (_, i) => i)

export function Shop() {
  const stream = useStream()
  const [q, setQ] = useState('')
  const [goods, setGoods] = useState<Good[]>([])
  const [more, setMore] = useState(true)
  const [scan, setScan] = useState(false)
  const [edit, setEdit] = useState<number | null>(null)
  const [locked, setLocked] = useState(false)
  const [list] = useState(createVirtualListController)
  const db = useRef(ALL); const asked = useRef(q); asked.current = q
  const load = async () => { W.log.push(`load ${q}:${goods.length}`); await wait(500); const found = db.current.filter((g) => g.name.toLowerCase().includes(q.toLowerCase())); if (asked.current !== q) return; setGoods((all) => [...all, ...found.slice(all.length, all.length + 40)]); setMore(goods.length + 40 < found.length) }
  const change = useCallback((id: number, part: Partial<Good> | null) => { const f = (all: Good[]) => all.flatMap((g) => (g.id !== id ? g : part ? { ...g, ...part } : [])); db.current = f(db.current); setGoods(f) }, [])
  const good = goods.find((g) => g.id === edit) ?? db.current.find((g) => g.id === edit)
  const found = async (code: string) => { W.log.push('scan ' + code); await wait(400); const g = db.current.find((g) => g.code === code); if (!g) return void toast('Not in this shop', { description: code }); setScan(false); setEdit(g.id) }
  return (
    <div className="flex h-dvh flex-col">
      <GlassToaster />
      <GlassNavbar className="z-30 mt-3"><GlassNavbarBrand href="#">Store room</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => setLocked(true)}>Lock</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col gap-3 p-4">
        <GlassInput aria-label="Search" placeholder="Search" value={q} onValueChange={(n) => { setQ(n); setGoods([]); setMore(true) }} className="w-full" />
        <GlassVirtualList key={q} controller={list} aria-label="Goods" items={goods} itemKey={(g) => g.id} estimatedSize={64} onReachEnd={more ? load : undefined} empty="Nothing by that name" className="min-h-0 flex-1">
          {(g) => <GlassItem title={g.name} description={g.code} actions={<span className="flex items-center gap-2"><GlassBadge variant="soft">{g.stock}</GlassBadge><GlassSoftButton onClick={() => setEdit(g.id)} aria-label={`Edit ${g.name}`}>Edit</GlassSoftButton></span>} />}
        </GlassVirtualList>
      </main>
      <GlassRadialMenu label="Actions" className="fixed right-6 bottom-6 z-40" items={[{ label: 'Scan', icon: <b>S</b>, onSelect: () => setScan(true) }, { label: 'To the first', icon: <b>1</b>, onSelect: () => list.scrollTo(0, { align: 'start' }) }, { label: 'Lock', icon: <b>L</b>, onSelect: () => setLocked(true) }, { label: 'Print', icon: <b>P</b>, disabled: true }]} />
      <GlassDialog open={scan} onOpenChange={setScan}><GlassDialogContent><GlassDialogTitle>Scan a good</GlassDialogTitle><GlassBarcodeScanner defaultActive stream={stream} detector={reader} onScan={({ value }) => found(value)} onActiveChange={(on) => W.log.push('camera ' + on)} /></GlassDialogContent></GlassDialog>
      <GlassSheet open={!!good && edit !== null} onOpenChange={(o) => !o && setEdit(null)}><GlassSheetContent><GlassSheetTitle>{good?.name}</GlassSheetTitle><GlassSheetBody>
        <GlassWheelPicker aria-label="In stock" unit="pieces" options={STOCK} value={good?.stock ?? 0} onValueChange={(n) => edit !== null && change(edit, { stock: n as number })} className="mx-auto" />
        <GlassHoldButton variant="soft" size="lg" className="w-full" pendingLabel="Deleting" errorLabel="Did not work" onConfirm={async () => { await wait(500); const id = edit!; setEdit(null); change(id, null); toast('Deleted') }}>Hold to delete</GlassHoldButton></GlassSheetBody>
        <GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassLockScreen locked={locked} onLockedChange={setLocked} check={async (c) => { await wait(400); return c === '2468' }} wallpaper={W.film ? <div className="bg-gradient-to-b from-sky-500 to-indigo-900" /> : undefined}><GlassItem title="Ana Beridze" description="The van is here" /></GlassLockScreen>
    </div>
  )
}
