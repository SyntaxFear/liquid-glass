'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Book01Icon, CloudIcon, Film01Icon, FishIcon, Flag01Icon, Folder01Icon, Home01Icon, Key01Icon, Leaf01Icon, Mail01Icon, MusicNote01Icon, Notebook01Icon, PaintBrush01Icon, Rocket01Icon, Settings01Icon, Sun01Icon } from '@hugeicons/core-free-icons'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPanel, GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetClose, GlassSheetFooter } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = (i: any) => <HugeiconsIcon icon={i} />
const ICONS: GlassIcon[] = [['folder', Folder01Icon], ['book', Book01Icon], ['film', Film01Icon], ['leaf', Leaf01Icon], ['fish', FishIcon], ['flag', Flag01Icon], ['key', Key01Icon], ['mail', Mail01Icon], ['music-note', MusicNote01Icon], ['notebook', Notebook01Icon], ['paint-brush', PaintBrush01Icon], ['rocket', Rocket01Icon], ['sun', Sun01Icon], ['cloud', CloudIcon]].map(([name, icon]: any) => ({ name, icon: I(icon) }))
type Job = { id: string; name: string; icon: string | null; spent: number; font: string | null }
const JOBS: Job[] = [{ id: 'a', name: 'A fisherman’s diary', icon: 'fish', spent: 95 * 60000, font: 'Georgia' }, { id: 'b', name: 'Subtitles, part two', icon: 'film', spent: 0, font: null }]
const TERMS = [['ზღვა', 'sea'], ['ნავი', 'boat'], ['ბადე', 'net'], ['ქარი', 'wind']]
const FONTS = [...['Lora', 'Spectral', 'Bitter', 'Merriweather'].map((family) => ({ family, category: 'Serif' })), ...['Karla', 'Rubik', 'Sora'].map((family) => ({ family, category: 'Sans serif' })), { family: 'Georgia', category: 'Serif' }]
const GEO = { rows: ['ქწერტყუიოპ', 'ასდფგჰჯკლ', 'ზხცვბნმ'], shifted: ['ქჭეღთყუიოპ', 'აშდფგჰჟკლ', 'ძხჩვბნმ'] }
const asked: Record<string, number> = {}
const loadFont = async (f: string) => { log('load ' + f); asked[f] = (asked[f] ?? 0) + 1; await wait(200); if (f === 'Lora' && asked[f] < 2) throw new Error('offline') }
const min = (ms: number) => `${Math.floor(ms / 3600000)} h ${Math.round(ms / 60000) % 60} min`
const ago = (m: number) => new Date(Date.now() - m * 60000).toISOString()
const NEWS: GlassNotification[] = [{ id: '1', title: 'Two words of yours were changed', group: 'Editor', time: ago(3) }, { id: '2', title: 'Chapter 4 has come', group: 'Editor', time: ago(70), read: true }, { id: '3', title: 'Paid: €420', group: 'Money', type: 'success', time: ago(2000) }, { id: '4', title: 'Invoice 12 is late', group: 'Money', type: 'warning', time: ago(9000) }]
const SHELF = ['9780201379624', '4006381333931', '5901234123457']
const useBooks = (on: boolean) => { const [stream, set] = useState<MediaStream>(); const t = useRef(0)
  useEffect(() => { if (!on) return; const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!, m = c.captureStream(); const draw = () => { const n = Math.floor((performance.now() - t.current) / 1500); x.fillStyle = ['#30556e', '#6e4630', '#3d6e30'][n % 3]; x.fillRect(0, 0, 960, 720); x.fillStyle = '#fff'; x.fillRect(300, 400, 300, 160) }; t.current = performance.now(); draw(); set(m); const i = setInterval(draw, 100); return () => { clearInterval(i); m.getTracks().forEach((k) => k.stop()); set(undefined) } }, [on])
  const detector: GlassBarcodeDetector = { detect: async () => { const e = performance.now() - t.current, n = Math.floor(e / 1500); return e % 1500 > 500 && n < 3 ? [{ rawValue: SHELF[n], format: 'ean_13', boundingBox: { x: 300, y: 400, width: 300, height: 160 } }] : [] } }
  return { stream, detector } }
export const App = () => {
  const [tab, setTab] = useState<'jobs' | 'words' | 'books' | 'me'>('jobs')
  const [jobs, setJobs] = useState<Job[] | null>(null)
  const [at, setAt] = useState<string | null>(null)
  const [terms, setTerms] = useState(TERMS)
  const [known, setKnown] = useState<string[]>([])
  const [add, setAdd] = useState(false)
  const [news, setNews] = useState<readonly GlassNotification[]>(NEWS)
  const [theme, setTheme] = useState<GlassTheme | undefined>(undefined)
  const [on, setOn] = useState(false)
  const [books, setBooks] = useState<string[]>([])
  const { stream, detector } = useBooks(on)
  const [fav, setFav] = useState<string | null>('sun')
  useEffect(() => { const t = setTimeout(() => { setJobs(JOBS); setTheme('light') }, 800); return () => clearTimeout(t) }, [])
  useEffect(() => { if (theme && theme !== 'system') document.documentElement.dataset.theme = theme }, [theme])
  const job = jobs?.find((j) => j.id === at), put = (c: Partial<Job>) => { log('job ' + JSON.stringify(c)); setJobs((a) => a!.map((j) => (j.id === at ? { ...j, ...c } : j))) }
  const pile = useMemo(() => terms.filter(([t]) => !known.includes(t)), [terms, known])
  return <div className="min-h-dvh pb-32">
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} items={[{ value: 'jobs', label: 'Jobs', icon: I(Home01Icon) }, { value: 'words', label: 'Words', icon: I(Book01Icon) }, { value: 'books', label: 'Shelf', icon: I(Notebook01Icon) }, { value: 'me', label: 'Me', icon: I(Settings01Icon) }]} className="fixed bottom-6 left-1/2 -translate-x-1/2">
      <GlassTabBarPanel value="jobs"><div className="mx-auto max-w-lg space-y-4 p-4"><div className="flex items-center justify-between"><h1 className="text-2xl font-semibold">Jobs</h1>
        <GlassSheet><GlassSheetTrigger size="sm">{`News${news.some((n) => !n.read) ? `, ${news.filter((n) => !n.read).length}` : ''}`}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>News</GlassSheetTitle><GlassSheetBody><GlassNotificationCenter variant="bare" title="What came" className="w-full" items={news.map((n) => ({ ...n, onSelect: () => log('open ' + n.id) }))} onItemsChange={(n) => { log('news ' + n.map((x) => x.id + (x.read ? 'r' : ''))); setNews(n) }} /></GlassSheetBody></GlassSheetContent></GlassSheet></div>
        {jobs ? <GlassItemGroup aria-label="Jobs">{jobs.map((j) => <GlassItem key={j.id} media={ICONS.find((i) => i.name === j.icon)?.icon ?? I(Folder01Icon)} title={j.name} description={min(j.spent)} onClick={() => setAt(j.id)} />)}</GlassItemGroup> : <p>Fetching</p>}</div></GlassTabBarPanel>
      <GlassTabBarPanel value="words"><div className="mx-auto flex max-w-lg flex-col items-center gap-5 p-4"><h1 className="self-start text-2xl font-semibold">{pile.length} words to learn</h1>
        <GlassCardStack aria-label="Words" variant="bare" className="h-64 max-w-72" empty="All known">{pile.map(([ka, en]) => <GlassFlipCard key={ka} aria-label={ka} className="size-full p-5" onFlippedChange={(f) => log(`${en} ${f}`)} front={<p lang="ka" className="pe-8 text-[34px] font-semibold">{ka}</p>} back={<div className="flex h-full flex-col justify-between"><p className="pe-8 text-[22px] font-semibold">{en}</p><GlassSoftButton size="lg" onClick={() => setKnown((k) => [...k, ka])}>I know it</GlassSoftButton></div>} />)}</GlassCardStack>
        <div className="flex gap-3"><GlassButton onClick={() => setAdd(true)}>Add a word</GlassButton>{!!known.length && <GlassButton onClick={() => setKnown([])}>All again</GlassButton>}</div></div></GlassTabBarPanel>
      <GlassTabBarPanel value="books"><div className="mx-auto max-w-lg space-y-4 p-4"><h1 className="text-2xl font-semibold">Dictionaries</h1><GlassBarcodeScanner continuous active={on} onActiveChange={(a) => { log('cam ' + a); setOn(a) }} stream={stream} detector={detector} formats={['ean_13']} onScan={({ value, typed }) => { log('book ' + value + (typed ? 't' : '')); setBooks((b) => (b.includes(value) ? b : [value, ...b])) }} /><ul id="books" className="space-y-1 text-sm">{books.map((b) => <li key={b}>{b}</li>)}</ul></div></GlassTabBarPanel>
      <GlassTabBarPanel value="me"><div className="mx-auto max-w-lg space-y-4 p-4"><h1 className="text-2xl font-semibold">Me</h1><GlassItemGroup aria-label="Settings"><GlassItem title="Look" actions={<GlassThemeSwitcher variant="plain" size="sm" showLabel label="Look" value={theme} onValueChange={(t) => { log('theme ' + t); setTheme(t) }} />} /></GlassItemGroup><h2 className="text-[17px] font-semibold">My sign</h2><GlassIconPanel icons={ICONS} value={fav} onValueChange={(f) => { log('fav ' + f); setFav(f) }} /></div></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet open={!!at} onOpenChange={(o) => !o && setAt(null)}><GlassSheetContent>{job && <><GlassSheetTitle>{job.name}</GlassSheetTitle><GlassSheetBody className="space-y-5">
      <div className="flex items-center gap-3"><GlassIconPicker asChild icons={ICONS} value={job.icon} onValueChange={(icon) => put({ icon })}><GlassSoftButton aria-label="Sign of the job">{ICONS.find((i) => i.name === job.icon)?.icon ?? 'None'}<span>Change the sign</span></GlassSoftButton></GlassIconPicker></div>
      <GlassField><GlassFieldLabel>Font of the text</GlassFieldLabel><GlassFontPicker fonts={FONTS} loadFont={loadFont} suggested={['Georgia']} value={job.font} onValueChange={(font) => put({ font })} className="w-full" /></GlassField>
      <p id="sample" className="truncate text-xl" style={{ fontFamily: job.font ?? undefined }}>The sea was out.</p>
      <GlassField><GlassFieldLabel>Time spent</GlassFieldLabel><GlassDurationPicker value={job.spent} step={5} onValueChange={(spent) => put({ spent })} className="w-full" /></GlassField></GlassSheetBody><GlassSheetFooter><GlassSheetClose onClick={() => { const was = jobs; setJobs((a) => a!.filter((j) => j.id !== job.id)); toast(`${job.name} is gone`, { action: { label: 'Undo', onAction: () => setJobs(was) } }) }}>Delete</GlassSheetClose><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></>}</GlassSheetContent></GlassSheet>
    <GlassDialog open={add} onOpenChange={setAdd}><GlassDialogContent><GlassDialogTitle>Add a word</GlassDialogTitle><GlassForm className="space-y-4 pt-3 text-start" onSubmit={async (v: any) => { log('word ' + JSON.stringify(v)); await wait(400); if (terms.some(([t]) => t === v.ka)) return { ka: 'It is here already.' }; setTerms((t) => [[v.ka, v.en], ...t]); setAdd(false) }}>
      <GlassField name="ka"><GlassFieldLabel>Georgian</GlassFieldLabel><GlassInput lang="ka" inputMode="none" required className="w-full" /><GlassFieldError match="valueMissing">Write it.</GlassFieldError><GlassFieldError /></GlassField>
      <GlassField name="en"><GlassFieldLabel>English</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">And this.</GlassFieldError></GlassField>
      <GlassVirtualKeyboard size="sm" layout={GEO} className="w-full" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Add</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassToaster side="top" />
  </div>
}
