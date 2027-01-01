'use client'
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Route01Icon, Settings01Icon, UserGroupIcon, SentIcon, LibraryIcon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const GLAZES: Record<string, [string, string]> = { celadon: ['#8fb9a4', '#5f8d78'], iron: ['#7a3b21', '#c97a4a'], ash: ['#b9b2a3', '#8a8273'] }
const jug = (i: number, [a, b]: [string, string]) => { const t = (i * Math.PI) / 12, x = Math.sin(t) * 78, f = Math.cos(t) > 0; const h = `<path d="M${200 + x} 150q${x * 0.9} 40 0 120" fill="none" stroke="${b}" stroke-width="22"/>`; return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400">${f ? '' : h}<path fill="${a}" d="M150 90h100c-5 40 40 60 40 130s-30 100-90 100-90-30-90-100 45-90 40-130z"/><circle cx="${200 - x * 0.9}" cy="230" r="${f ? 0 : 16}" fill="${b}"/>${f ? h : ''}</svg>`)}` }
const crackle = ([a, b]: [string, string]) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 120 80"><path fill="${a}" d="M0 0h120v80H0z"/><g stroke="${b}" stroke-width=".5" fill="none">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 37) % 120} 0l${(i % 5) * 4 - 8} ${20 + (i % 3) * 9} ${(i % 4) * 6 - 9} 50"/><path d="M0 ${(i * 23) % 80}l40 ${(i % 5) * 3 - 6} 80 ${(i % 3) * 5 - 5}"/>`).join('')}</g><text x="60" y="42" font-size="3" text-anchor="middle" fill="#222">fired 1240, second shelf</text></svg>`)}`
const ICONS = [['moon jar', Calendar03Icon], ['wave', Route01Icon], ['two hands', UserGroupIcon], ['bird', SentIcon], ['sun wheel', Settings01Icon], ['leaf', LibraryIcon]].map(([name, icon]: any) => ({ name, icon: <HugeiconsIcon icon={icon} /> }))
const first: GlassNotification[] = [
  { id: 'k1', title: 'The kiln is at 1240°', description: 'It cools until Sunday', group: 'Kiln', time: new Date(Date.now() - 20 * 60e3), type: 'info' },
  { id: 'k2', title: 'Second shelf is full', group: 'Kiln', time: new Date(Date.now() - 3 * 3600e3) },
  { id: 'p1', title: 'Your bowl has a crack', description: 'We kept it for you. Have a look.', group: 'Your pieces', type: 'warning', time: new Date(Date.now() - 26 * 3600e3) },
]
let codes = 0, pays = 0
const PAGES = [['shop', 'The jug'], ['lab', 'Glazes'], ['mine', 'My shelf']] as const
export const App = () => {
  const [page, setPage] = useState('shop'), [glaze, setGlaze] = useState('celadon'), [photos, setPhotos] = useState<string[]>([]), [side, setSide] = useState(30)
  const [n, setN] = useState<any>(1), [off, setOff] = useState(false), [pay, setPay] = useState(false), [mark, setMark] = useState<string | null>(null), [bill, setBill] = useState<any>(null), [bills, setBills] = useState<any[]>([])
  const [news, setNews] = useState<readonly GlassNotification[]>(first), [files, setFiles] = useState<File[]>([]), [grams, setGrams] = useState<number | null>(1200), [tape, setTape] = useState<string[]>([])
  useEffect(() => { setPhotos([]); const t = setTimeout(() => setPhotos(Array.from({ length: 24 }, (_, i) => jug(i, GLAZES[glaze]!))), 500); return () => clearTimeout(t) }, [glaze])
  const sum = n * 68, adj = [{ label: 'Delivery', amount: 'Free' }, ...(off ? [{ label: 'FIRSTCLAY', amount: -sum * 0.15 }] : [])], total = sum * (off ? 0.85 : 1)
  W.news = (title: string, group = 'Kiln') => setNews((a) => [{ id: 'n' + Math.random(), title, group, time: new Date() }, ...a])
  const go = (v: string) => { setPage(v); window.scrollTo(0, 0) }
  return <div id="top" className="min-h-dvh">
    <GlassNavbar><GlassNavbarBrand href="#top">Lehm</GlassNavbarBrand><GlassNavbarLinks>{PAGES.map(([v, t]) => <GlassNavbarLink key={v} href={`#${v}`} current={page === v} onClick={(e: any) => { e.preventDefault(); go(v) }}>{t}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNotificationBell variant="plain" items={news} onItemsChange={(a) => { log(`news ${a.length}/${a.filter((i) => !i.read).length}`); setNews(a) }} /><GlassNavbarAction onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto w-full max-w-4xl space-y-6 p-4">
      {page === 'shop' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-4">{photos.length ? <GlassViewer360 alt={`A jug in ${glaze}`} images={photos} value={side} onValueChange={setSide} onValueCommit={(v) => log('side ' + v)} /> : <div className="aspect-square rounded-3xl bg-black/5 dark:bg-white/5" />}<div className="flex justify-center gap-2">{[['Front', 0], ['Handle', 90], ['Back', 180]].map(([t, v]) => <GlassSoftButton key={t} onClick={() => setSide(v as number)}>{t}</GlassSoftButton>)}</div></div>
        <div className="space-y-5"><h1 className="text-2xl font-semibold">The evening jug</h1><GlassTabs aria-label="Glaze" value={glaze} onValueChange={setGlaze} options={Object.keys(GLAZES).map((v) => ({ value: v, label: v[0]!.toUpperCase() + v.slice(1) }))} />
          <GlassMagnifier className="aspect-[3/2]" zoom={3}><img src={crackle(GLAZES[glaze]!)} alt={`The ${glaze} glaze, close`} /></GlassMagnifier>
          <GlassWheelPicker aria-label="How many" unit="jugs" options={[1, 2, 3, 4, 6, 12]} value={n} onValueChange={(v) => { log('n ' + v); setN(v) }} />
          <GlassCoupon offer="15% off" title="Your first jug" description="Not on repairs" code="FIRSTCLAY" expires="2027-02-28" applied={off} onAppliedChange={(a) => { log('applied ' + a); setOff(a) }} onApply={async (c) => { log('code ' + c); await wait(600); return !!codes++ }} />
          <GlassButton size="lg" material="tinted" onClick={() => setPay(true)}>{`Order for €${total.toFixed(2)}`}</GlassButton></div></div>}
      {page === 'lab' && <div className="grid grid-cols-1 gap-6 md:grid-cols-2"><GlassPanel className="space-y-4 p-5"><h1 className="text-[17px] font-semibold">A bucket of glaze</h1><GlassCalculator className="w-full" value={grams} onValueChange={setGrams} onResult={(r, s) => { log(`${s} = ${r}`); setTape((t) => [`${s} = ${r}`, ...t].slice(0, 4)) }} /></GlassPanel><GlassPanel className="space-y-2 p-5"><h2 className="text-[17px] font-semibold">Recipe</h2><ul id="recipe">{[['Feldspar', 0.45], ['Silica', 0.25], ['Chalk', 0.2], ['Kaolin', 0.1]].map(([t, s]: any) => <li key={t} className="flex justify-between"><span>{t}</span><span>{grams == null ? '–' : `${Math.round(grams * s)} g`}</span></li>)}</ul><div className="flex gap-2"><GlassSoftButton onClick={() => setGrams(5000)}>A bucket</GlassSoftButton><GlassSoftButton onClick={() => setGrams(null)}>Empty</GlassSoftButton></div><ol id="tape">{tape.map((t, i) => <li key={i}>{t}</li>)}</ol></GlassPanel></div>}
      {page === 'mine' && <><GlassNotificationCenter items={news} onItemsChange={setNews} className="w-full max-w-md" /><GlassPanel className="space-y-4 p-5"><h2 className="text-[17px] font-semibold">Draw us a piece</h2><GlassFileUpload multiple accept="image/*,.txt" value={files} onValueChange={(f: any) => setFiles(f)} hint="A sketch will do" />{files.length > 0 && <GlassQuickLook files={files}><div className="flex flex-wrap gap-3">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>}</GlassPanel>{bills.length > 0 && <ul className="space-y-2">{bills.map((b) => <li key={b.no}><GlassSoftButton onClick={() => setBill(b)}>Bill {b.no}</GlassSoftButton></li>)}</ul>}</>}
    </main>
    <GlassSheet open={pay} onOpenChange={setPay}><GlassSheetContent><GlassSheetTitle>Your jug</GlassSheetTitle><GlassSheetBody><GlassForm className="space-y-5" onSubmit={async (v: any) => { log('order ' + JSON.stringify(v)); await wait(700); if (!pays++) throw new Error('bank'); const b = { no: 'L-' + (300 + pays), items: [{ id: 'jug', title: `Evening jug, ${glaze}`, description: `Stamp: ${v.stamp}`, price: 68, quantity: n }], adj, total }; setBills((a) => [b, ...a]); setBill(b); setPay(false); setOff(false); setN(1) }}>
      <GlassField name="name"><GlassFieldLabel>Name under the foot</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Whose is it?</GlassFieldError></GlassField>
      <GlassField name="stamp"><GlassFieldLabel>Stamp</GlassFieldLabel><GlassIconPicker icons={ICONS} required value={mark} onValueChange={(m) => { log('stamp ' + m); setMark(m) }} /><GlassFieldError match="valueMissing">Choose a stamp.</GlassFieldError></GlassField>
      <GlassReceipt variant="bare" prints={false} title="So far" currency="EUR" items={[{ id: 'jug', title: `Evening jug, ${glaze}`, price: 68, quantity: n }]} adjustments={adj as any} className="w-full" />
      <GlassFormMessage failed="The bank said no. Nothing was paid." /><GlassFormSubmit>Pay</GlassFormSubmit></GlassForm></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Keep looking</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!bill} onOpenChange={(o) => !o && setBill(null)}><GlassDialogContent><GlassDialogTitle>Thank you</GlassDialogTitle><GlassDialogDescription>It goes into the kiln on Monday.</GlassDialogDescription>{bill && <GlassReceipt variant="bare" className="w-full" title="Lehm" details={[{ label: 'Bill', value: bill.no, copy: true }]} currency="EUR" items={bill.items} adjustments={bill.adj} payments={[{ label: 'Card', amount: bill.total }]} code={`https://lehm.example/${bill.no}`}>Turn it once a day.</GlassReceipt>}<GlassDialogFooter><GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
