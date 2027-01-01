'use client'
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Route01Icon, Settings01Icon, UserGroupIcon, SentIcon, LibraryIcon, MusicNote03Icon, UserIcon, Delete02Icon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNotificationCenter, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
function tune(n: number, sec: number) { const r = 8000, size = r * sec, v = new DataView(new ArrayBuffer(44 + size)); [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, r, r, 0x80001, 0x64617461, size].forEach((w, i) => v.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < size; i++) v.setUint8(44 + i, 128 + 6 * Math.sin((i * n) / 40)); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
const SONGS: Record<string, any[]> = { Waltz: [['w1', 'The slow one', 9], ['w2', 'Corner turn', 8], ['w3', 'Last waltz', 7]], Lindy: [['l1', 'Hop along', 9], ['l2', 'A lost file', 0], ['l3', 'Sugar push', 6], ['l4', 'Four on the floor, and two on the stairs', 8]] }
const PRESETS: Record<string, number[]> = { Flat: [0, 0, 0, 0, 0, 0], Hall: [5, 3, 0, -2, 1, 4], Floor: [-3, 2, 4, 2, 0, -4] }
const I = (i: any) => <HugeiconsIcon icon={i} />
const ICONS = [['shoe', Route01Icon], ['couple', UserGroupIcon], ['spin', Settings01Icon], ['note', MusicNote03Icon], ['bird', SentIcon], ['book', LibraryIcon], ['evening', Calendar03Icon]].map(([name, i]: any) => ({ name, icon: I(i) }))
type Row = { id: string; name: string; who: number; price: number; children?: Row[] }
const TERM = (full: boolean): Row[] => [{ id: 'mon', name: 'Monday', who: 21, price: 0, children: [{ id: 'wz1', name: 'Waltz, first steps', who: full ? 14 : 13, price: 96 }, { id: 'wz2', name: 'Waltz, turns', who: 8, price: 112 }] }, { id: 'thu', name: 'Thursday', who: 30, price: 0, children: [{ id: 'li1', name: 'Lindy hop', who: 30, price: 104 }] }]
const COLS: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Class' }, { accessor: 'who', header: 'Dancers', align: 'end', width: 72 }, { accessor: 'price', header: 'Term', align: 'end', width: 64, cell: (r) => (r.price ? `€${r.price}` : '') }]
const steps = (n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 90 60"><path fill="#f3efe6" d="M0 0h90v60H0z"/>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${12 + i * 13}" cy="${i % 2 ? 22 + n : 38 - n}" rx="3" ry="7" fill="${i % 2 ? '#b33' : '#234'}"/><text x="${12 + i * 13}" y="54" font-size="3" text-anchor="middle">${i + 1}</text>`).join('')}</svg>`)}`
let tries = 0, hosts = 0
const TABS = [{ value: 'music', label: 'Music', icon: I(MusicNote03Icon) }, { value: 'term', label: 'Term', icon: I(Calendar03Icon) }, { value: 'steps', label: 'Steps', icon: I(Route01Icon) }, { value: 'me', label: 'Me', icon: I(UserIcon) }]
export const App = () => {
  const [tab, setTab] = useState('music'), [dance, setDance] = useState('Waltz'), [files, setFiles] = useState<Record<string, string>>({}), [song, setSong] = useState<string | null>(null), [gone, setGone] = useState<string[]>([])
  const [gains, setGains] = useState(PRESETS.Flat!), [bpm, setBpm] = useState<any>(96), audio = useRef<HTMLAudioElement>(null)
  const [book, setBook] = useState<Row | null>(null), [off, setOff] = useState(false), [bill, setBill] = useState<any>(null), [full, setFull] = useState(false), [cls, setCls] = useState<string[]>([])
  const [face, setFace] = useState<string | null>('shoe'), [say, setSay] = useState<any[]>([{ label: 'joy', value: 12, tone: 'red' }, { label: 'sore feet', value: 9 }, { label: 'left', value: 7, tone: 'blue' }, { label: 'the other left', value: 6 }]), [news, setNews] = useToastNotifications(), [raw, setRaw] = useState(false)
  useEffect(() => { const all: any = {}; Object.values(SONGS).flat().forEach(([id, , s], i) => { all[id] = s ? tune(i + 2, s) : '/lost.mp3' }); setFiles(all); return () => Object.values(all).forEach((u: any) => u.startsWith('blob') && URL.revokeObjectURL(u)) }, [])
  useEffect(() => { if (audio.current) audio.current.playbackRate = bpm / 96 }, [bpm, song, tab])
  const tracks = (d: string) => SONGS[d]!.filter(([id]) => !gone.includes(id)).map(([id, title, duration]) => ({ id, title, artist: d, src: files[id] ?? '', duration: duration || undefined }))
  const preset = Object.keys(PRESETS).find((n) => PRESETS[n]!.join() === gains.join())
  W.full = () => setFull(true); W.state = () => { const a = audio.current; return a ? `${a.paused ? 'stands' : 'plays'} ${a.playbackRate.toFixed(2)} ${a.currentTime.toFixed(1)}` : 'none' }
  const price = book ? book.price * (off ? 0.9 : 1) : 0
  return <div className="min-h-dvh pb-28">
    <header className="mx-auto flex max-w-3xl items-center gap-3 p-4"><h1 className="flex flex-1 items-center gap-2 text-xl font-semibold">{ICONS.find((i) => i.name === face)?.icon}Tuesday Shoes</h1><GlassButton onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassButton></header>
    <main className="mx-auto w-full max-w-3xl space-y-6 p-4">
      <div hidden={tab !== 'music'} className={tab === 'music' ? 'grid grid-cols-1 gap-6 md:grid-cols-2' : ''}>
        <div className="space-y-4"><GlassTabs aria-label="Dance" value={dance} onValueChange={setDance} options={Object.keys(SONGS).map((v) => ({ value: v, label: v }))} /><GlassPlaylist ref={audio} title={dance} tracks={tracks(dance)} value={song} onValueChange={(s) => { log('song ' + s); setSong(s) }} defaultRepeat="all" trackActions={(t) => [{ label: 'Remove', icon: I(Delete02Icon), tone: 'red', onSelect: () => { setGone((g) => [...g, t.id]); toast(`${t.title} taken off`, { action: { label: 'Undo', onAction: () => setGone((g) => g.filter((x) => x !== t.id)) } }) } }]} /></div>
        <GlassPanel className="flex flex-col gap-5 p-5"><GlassSelect label="Room" options={[...Object.keys(PRESETS), ...(preset ? [] : ['Yours'])].map((v) => ({ value: v, label: v }))} value={preset ?? 'Yours'} onValueChange={(v: any) => PRESETS[v] && setGains(PRESETS[v]!)} /><GlassEqualizer aria-label="Sound of the room" className="w-full" value={gains} onValueChange={setGains} onValueCommit={(v) => log('gains ' + v)} /><GlassWheelPicker aria-label="Beats in a minute" unit="beats" options={[72, 84, 96, 108, 120, 144]} value={bpm} onValueChange={(v) => { log('bpm ' + v); setBpm(v) }} /></GlassPanel></div>
      {tab === 'term' && <><GlassTreeTable aria-label="This term" columns={COLS} data={TERM(full)} defaultExpanded={['mon', 'thu']} selectable selected={cls} onSelectedChange={(s) => { log('cls ' + s); setCls(s) }} /><div className="flex gap-3">{TERM(full).flatMap((d) => d.children!).filter((r) => cls.includes(r.id)).map((r) => <GlassButton key={r.id} material="tinted" onClick={() => setBook(r)}>{r.name}</GlassButton>)}</div><div className="rounded-3xl bg-[#8c2f39] p-5"><GlassCoupon variant="glass" offer="10% off" title="Bring your partner" code="TWOLEFTFEET" expires="2027-01-31" applied={off} onAppliedChange={setOff} onApply={async () => { await wait(500); if (!tries++) throw new Error('x') }} /></div></>}
      {tab === 'steps' && <GlassQuickLook files={[1, 2].map((n) => ({ name: `Waltz, part ${n}.png`, type: 'image/png', size: 40_000 * n, src: steps(n), content: n === 1 ? <div className="m-auto w-4/5 max-w-2xl"><GlassMagnifier rest={{ x: 20, y: 40 }} className="aspect-[3/2]"><img src={steps(1)} alt="Six steps of the waltz" /></GlassMagnifier></div> : undefined }))}><div className="flex gap-4"><GlassQuickLookItem index={0} /><GlassQuickLookItem index={1} /></div><GlassPanel className="mt-6 p-5"><GlassWordCloud aria-label="What dancers say" data={say} /><form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget, w = String(new FormData(f).get('w')).trim(); if (w) setSay((a) => (a.some((x) => x.label === w) ? a.map((x) => (x.label === w ? { ...x, value: x.value + 8 } : x)) : [...a, { label: w, value: 5, tone: 'green' }])); f.reset() }}><GlassInput name="w" aria-label="Your word" className="min-w-0 flex-1" /><GlassButton type="submit">Say it</GlassButton></form></GlassPanel></GlassQuickLook>}
      {tab === 'me' && <><GlassIconPanel aria-label="Your mark" icons={ICONS} value={face} onValueChange={(f) => { log('face ' + f); setFace(f) }} /><GlassPanel className="space-y-3 p-5"><GlassStorageMeter label="Music kept here" max={60} format={(v) => `${v} s`} data={Object.keys(SONGS).map((d) => ({ label: d, value: tracks(d).reduce((a, t) => a + (t.duration ?? 0), 0) }))} /></GlassPanel><GlassNotificationCenter items={news} onItemsChange={setNews} title="What happened" /><GlassSoftButton onClick={() => setRaw(!raw)}>{raw ? 'Hide the data' : 'Show my data'}</GlassSoftButton>{raw && <GlassJsonViewer title="me.json" data={{ face, gains, classes: cls, songs: SONGS }} defaultExpanded={1} />}</>}
    </main>
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center"><GlassTabBar className="pointer-events-auto" items={TABS as any} value={tab} onValueChange={(v: any) => setTab(v)} aria-label="Tuesday Shoes" /></div>
    <GlassSheet open={!!book} onOpenChange={(o) => !o && setBook(null)}><GlassSheetContent><GlassSheetTitle>{book?.name ?? 'Class'}</GlassSheetTitle><GlassSheetBody><GlassForm className="space-y-5" onSubmit={async (v: any) => { log('book ' + JSON.stringify(v)); await wait(600); if (!hosts++) throw new Error('full'); setBill({ name: book!.name, price: book!.price, off, no: 'T' + hosts }); setBook(null); setCls([]); toast.success('See you on the floor') }}>
      <GlassField name="from"><GlassFieldLabel>Your height</GlassFieldLabel><GlassWheelPicker options={Array.from({ length: 60 }, (_, i) => ({ value: 145 + i, label: `${145 + i}` }))} unit="cm" defaultValue={null} required /><GlassFieldError match="valueMissing">We find you a partner by it.</GlassFieldError></GlassField>
      <GlassReceipt variant="bare" prints={false} title="Term" currency="EUR" items={[{ id: 'c', title: book?.name ?? '', price: book?.price ?? 0 }]} adjustments={off ? [{ label: 'Partner', amount: -(book?.price ?? 0) * 0.1 }] : []} className="w-full" />
      <GlassFormMessage failed="The floor is full just now." /><GlassFormSubmit>{`Pay €${price.toFixed(2)}`}</GlassFormSubmit></GlassForm></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Back</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!bill} onOpenChange={(o) => !o && setBill(null)}><GlassDialogContent><GlassDialogTitle>Paid</GlassDialogTitle><GlassDialogDescription>Soft shoes, please.</GlassDialogDescription>{bill && <GlassReceipt variant="bare" title="Tuesday Shoes" currency="EUR" details={[{ label: 'Number', value: bill.no, copy: true }]} items={[{ id: 'c', title: bill.name, price: bill.price }]} adjustments={bill.off ? [{ label: 'Partner', amount: -bill.price * 0.1 }] : []} className="w-full" />}<GlassDialogFooter><GlassDialogClose variant="solid">Good</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
