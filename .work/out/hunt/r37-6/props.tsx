import { useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon, File02Icon } from '@hugeicons/core-free-icons'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
const w = (typeof window === 'undefined' ? {} : window) as any
const R = ({ t, children }: { t: string; children: ReactNode }) => <section className="flex min-w-0 flex-col gap-2"><h3 className="text-xs opacity-60">{t}</h3><div className="flex min-w-0 flex-wrap items-center gap-3">{children}</div></section>
const Page = ({ children }: { children: ReactNode }) => <div className="grid gap-5 text-neutral-900 dark:text-white">{children}</div>
const SIZES = ['sm', 'md', 'lg'] as const
const star = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.3-5.5-3-5.5 3 1-6.3L3 9.700l6.200-.9z" /></svg>
const ana = { name: 'Nino Kapanadze', email: 'nino@home.example', status: 'online' as const, statusLabel: 'at work' }
export const One = () => {
  const [m, setM] = useState<string | null>('2026-04')
  return <Page>
    <R t="card">{SIZES.map((s) => <GlassCardInput key={s} size={s} aria-label="Card" name={s} defaultValue={{ number: '5555555555554444', expiry: '04/29', cvc: '123' }} className="w-full max-w-md" marks={s === 'lg' ? { mastercard: <b data-mark="">MC</b> } : undefined} />)}<GlassCardInput aria-label="Karte" readOnly value={{ number: '378282246310005' }} /><GlassCardInput aria-label="Aus" disabled labels={{ expiryHint: 'MM / JJ', cvcHint: 'Prüfzahl' }} /></R>
    <R t="battery">{SIZES.map((s) => <GlassBattery key={s} size={s} value={0.42} max={1} label="Kasse" color="#0a84ff" />)}<GlassBattery value={15} low={0} aria-label="x" className="flex-row-reverse" /><GlassBattery value={3} low={5} showValue={false} label="Sensor" /><GlassBattery size="md" value={3.7} max={5} format={(v) => `${v} V`} charging label="Zelle" /><GlassBattery size="lg" tube={false} value={100} label="Voll" /></R>
    <R t="like">{SIZES.map((s) => <GlassLikeButton key={s} size={s} count={1283} />)}{SIZES.map((s) => <GlassLikeButton key={s} variant="soft" size={s} count={12} defaultPressed />)}<GlassLikeButton icon={star} tone="yellow" showLabel label="Save" count={0} countLabel={(n) => `${n} saves`} /><GlassLikeButton /><GlassLikeButton disabled count={5} defaultPressed /><GlassLikeButton count={12850} locale="de" format={{ maximumFractionDigits: 0 }} /></R>
    <R t="month">{SIZES.map((s) => <GlassMonthPicker key={s} size={s} aria-label={s} value={m} onValueChange={(v) => { w.m = v; setM(v) }} locale="de" currentLabel="Dieser Monat" clearLabel="Leeren" />)}<GlassMonthPicker aria-label="none" placeholder="Any month" /><GlassMonthPicker aria-label="ro" readOnly defaultValue="2026-01" /><GlassMonthPicker aria-label="off" disabled defaultValue="2026-01" /></R>
    <R t="user">{SIZES.map((s) => <GlassUserMenu key={s} details size={s} user={ana}><GlassMenuItem>One</GlassMenuItem></GlassUserMenu>)}<GlassUserMenu user={null} label="Konto"><GlassMenuItem>Sign in</GlassMenuItem></GlassUserMenu><GlassUserMenu disabled user={ana}><GlassMenuItem>x</GlassMenuItem></GlassUserMenu><GlassUserMenu user={ana} head={false} side="top" align="start" trigger={<button type="button" className="h-11 rounded-xl px-3">Row of mine</button>}><GlassMenuItem>Only</GlassMenuItem></GlassUserMenu></R>
    <R t="clock">{SIZES.map((s) => <GlassFlipClock key={s} size={s} at="2026-12-30T21:05:09Z" timeZone="Asia/Tokyo" hour12={s === 'md'} label="Tokyo" seconds={s === 'sm'} />)}<GlassFlipClock at="nonsense" emptyLabel="Keine Zeit" /><GlassFlipClock at={Date.UTC(2026, 0, 1, 9)} timeZone="UTC" locale="ar-EG" /></R>
  </Page>
}
const spent = [{ label: 'Rent', value: 1150, color: '#7e22ce' }, { label: 'Food', value: 420 }, { label: 'Trains', value: 180 }, { label: 'Refund', value: -20 }, { label: 'Coffee', value: 64 }]
type N = { id: string; name: string; n: number; kids?: N[] }
const cols = [{ accessor: 'name' as const, header: 'Name' }, { accessor: 'n' as const, header: 'Count', align: 'end' as const, width: 70 }]
const rows: N[] = [{ id: 'a', name: 'Accounts', n: 7, kids: [{ id: 'a1', name: 'Savings', n: 3 }, { id: 'a2', name: 'Empty', n: 0, kids: [] }] }, { id: 'b', name: 'Cards', n: 2 }]
export const Two = () => {
  const [at, setAt] = useState<number | null>(1)
  const [open, setOpen] = useState(['/items'])
  const [t, setT] = useState(5)
  w.setT = setT
  return <Page>
    <R t="treemap"><GlassTreemap aria-label="flat" data={spent} tone="green" height={200} active={at} onActiveChange={(i) => { w.at = i; setAt(i) }} format={(v) => `${v} GEL`} ofAllLabel="Anteil" className="w-full max-w-lg" /><GlassTreemap aria-label="none" data={[]} height={100} empty="No spending yet" className="w-60" /></R>
    <R t="tree table"><GlassTreeTable aria-label="compact" density="compact" columns={cols} data={rows} childRows={(r) => r.kids} icon={() => <HugeiconsIcon icon={File02Icon} />} defaultExpanded={['a', 'a2']} empty="None" className="max-w-sm" /><GlassCard className="p-3"><GlassTreeTable aria-label="relaxed" density="relaxed" variant="bare" columns={cols} data={rows} childRows={(r) => r.kids} selectable stickyHeader className="h-40 w-72" defaultExpanded={['a']} /></GlassCard></R>
    <R t="json">{SIZES.map((s) => <GlassJsonViewer key={s} aria-label={s} size={s} variant={s === 'sm' ? 'bare' : 'panel'} copy={s !== 'lg'} data={{ id: 4120, when: new Date(0), items: [{ sku: 'LAMP' }], big: 12n, none: undefined }} expanded={open} onExpandedChange={(v) => { w.open = v; setOpen(v) }} countLabel={(n) => `${n} Teile`} className="w-72" />)}</R>
    <R t="lyrics">{SIZES.map((s) => <GlassLyrics key={s} size={s} variant={s === 'lg' ? 'bare' : 'panel'} value={t} onValueChange={(v) => { w.t = v; setT(v) }} lines={parseLyrics('[00:01.00]One\n[00:04.50]Two long words on a line that wraps\n[00:08.00]\n[00:12.00]Three').map((l) => ({ ...l, translation: l.text && 'ერთი' }))} className="h-44 w-64" />)}<GlassLyrics lines={[{ text: 'Only to read' }, { text: 'All of it lit' }]} className="h-28 w-56" /></R>
    <R t="code"><GlassCodeEditor aria-label="wrap" wrap size="sm" lineNumbers={false} copy={false} rows={2} defaultValue={'curl -X POST https://api.harbour.example/v1/webhooks --data "event=payment.captured"'} lang="bash" className="max-w-xs" /><GlassCodeEditor aria-label="tab" indent="tab" rows={3} maxRows={4} size="lg" lang="tsx" defaultValue={'const a = 1\nif (a) {\n\tgo()\n}\nend()\nmore()'} className="max-w-xs" /><GlassCodeEditor aria-label="ro" readOnly title="readme" rows={1} defaultValue="Hello" className="max-w-xs" /><GlassCodeEditor aria-label="mine" lang="ini" rows={2} defaultValue={'key=1'} highlight={mark} placeholder="k=v" className="max-w-xs" /></R>
  </Page>
}
const mark = (code: string) => code.split('\n').map((l) => { const [a, ...b] = l.split('='); return b.length ? [{ text: a, className: 'text-red-600' }, { text: '=' + b.join('=') }] : [{ text: l }] })
async function openPdf({ src }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src }).promise }
const tracks = [{ id: 'a', title: 'One', src: '', duration: 61 }, { id: 'b', title: 'Two', artist: 'B', src: '', duration: 3725, disabled: true }, { id: 'c', title: 'Three', src: '', cover: <div className="size-full bg-red-500" /> }]
export const Three = () => {
  const [z, setZ] = useState<any>('page')
  const [rep, setRep] = useState<any>('one')
  w.setZ = setZ
  return <Page>
    <R t="island"><div className="grid w-full gap-3">{SIZES.map((s) => <GlassDynamicIsland key={s} size={s} aria-label={s} activities={[{ id: 'x', label: 'Transfer', trailing: '12%', content: 'Transfer to Mum' }, { id: 'y', label: 'Queue', leading: star, minimal: <b>3</b>, content: 'Third in line' }]} contentClassName="w-56 p-6" />)}</div></R>
    <R t="pdf"><GlassPdfViewer src="/guide.pdf" load={openPdf} defaultPage={3} zoom={z} onZoomChange={(v) => { w.z = v; setZ(v) }} maxZoom={2} onLoad={(d) => (w.pages = d.numPages)} className="h-80 max-w-md rounded-xl" /><GlassPdfViewer src="/guide.pdf" load={openPdf} controls={false} className="h-60 w-64" /></R>
    <R t="playlist"><GlassPlaylist tracks={tracks} defaultValue="c" defaultShuffle repeat={rep} onRepeatChange={(r) => { w.rep = r; setRep(r) }} tone="green" title={<i>Mix</i>} labels={{ untitled: 'x' }} className="w-80" /><GlassPlaylist tracks={[]} labels={{ empty: 'No talks yet' }} className="w-72" /></R>
    <R t="share"><GlassShareSheet><GlassShareSheetTrigger variant="solid">Hand on</GlassShareSheetTrigger><GlassShareSheetContent title="Receipt 412" description="Market Hall, €42.10" preview={<div className="grid size-full place-items-center bg-orange-500 text-white">€</div>} closeLabel="Zu" text="A receipt">
      <GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana" shape="circle" badge={<div className="size-full bg-green-500" />} errorLabel="Offline" pendingLabel="Goes" onSelect={() => new Promise((_, no) => setTimeout(() => no(1), 600))} /><GlassShareSheetTarget label="Off" disabled onSelect={() => (w.off = 1)} /><GlassShareSheetTarget label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} onSelect={(e) => { e.preventDefault(); w.kept = 1 }} /></GlassShareSheetRow>
      <GlassShareSheetActions variant="bare" size="lg"><GlassShareSheetCopy label="Copy number" value="412" successLabel="Got it" onCopied={(t) => (w.copied = t)} /><GlassShareSheetAction label="Delete" description="For good" disabled /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></R>
  </Page>
}
