// A podcast's back office: when people listen and where, the sound of the voice, the cover, the keys of the editor.
import { useEffect, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { HugeiconsIcon } from '@hugeicons/react'
import { Coffee01Icon, FireIcon, HeadphonesIcon, Leaf01Icon, MoonIcon, MountainIcon, MusicNote01Icon, Rocket01Icon, Sun01Icon, Train01Icon } from '@hugeicons/core-free-icons'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const I = (icon: typeof MoonIcon) => <HugeiconsIcon icon={icon} />
const ICONS: GlassIcon[] = [
  { name: 'headphones', icon: I(HeadphonesIcon), group: 'Sound' }, { name: 'music-note', icon: I(MusicNote01Icon), group: 'Sound', keywords: ['song'] },
  { name: 'moon', icon: I(MoonIcon), group: 'Sky', keywords: ['night'] }, { name: 'sun', icon: I(Sun01Icon), group: 'Sky' }, { name: 'rocket', icon: I(Rocket01Icon), group: 'Sky' },
  { name: 'mountain', icon: I(MountainIcon), group: 'Out' }, { name: 'leaf', icon: I(Leaf01Icon), group: 'Out' }, { name: 'fire', icon: I(FireIcon), group: 'Out' }, { name: 'train', icon: I(Train01Icon), group: 'Out' }, { name: 'coffee', icon: I(Coffee01Icon), group: 'Out' },
]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], HOURS = Array.from({ length: 24 }, (_, i) => `${i}:00`)
const plays = (seed: number) => DAYS.map((_, d) => HOURS.map((_, h) => Math.round(400 * Math.exp(-((h - 8) ** 2) / 6) + 700 * Math.exp(-((h - 18) ** 2) / 10) + 40 * ((d * 5 + h * seed) % 7))))
const PLACES = (k: number) => [
  { label: 'Europe', children: [{ label: 'Portugal', value: 5200 * k }, { label: 'Georgia', value: 2100 }, { label: 'Germany', value: 1800 }, { label: 'Malta', value: 40 }] },
  { label: 'America', children: [{ label: 'Brazil', value: 3900 }, { label: 'Canada', value: 700 * k }] },
  { label: 'Elsewhere', children: [{ label: 'Japan', value: 420 }, { label: 'Kenya', value: 260 }] },
]
const names = (p: ReturnType<typeof PLACES>) => p.flatMap((g) => g.children.map((c) => ({ ...c, group: g.label })))
const COMMANDS = ['Play', 'Cut', 'Mark'] as const

export function App() {
  const [page, setPage] = useState('Listeners')
  const [icon, setIcon] = useState<string | null>('headphones')
  const [cover, setCover] = useState('linear-gradient(140deg, #1d2b64 0%, #f8485e 100%)')
  const [title, setTitle] = useState('Halfway')
  const [keys, setKeys] = useState<Record<string, string>>({ Play: 'mod+shift+p', Cut: 'mod+e', Mark: '' })
  const [news, setNews] = useToastNotifications({ from: () => ({ group: 'Studio' }) })
  const [log, setLog] = useState<string[]>([])
  useShortcut(keys.Play, () => setLog((l) => [...l, 'play']))
  useShortcut(keys.Cut, () => setLog((l) => [...l, 'cut']))
  useShortcut(keys.Mark, () => setLog((l) => [...l, 'mark']))
  return (
    <GlassSidebarProvider storageKey={`pod-${1}`} className="min-h-screen bg-stage text-neutral-900 dark:text-white">
      <GlassSidebar className="w-56">
        <GlassSidebarHeader>
          <GlassSidebarMenuButton size="lg" tooltip={title}>
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] text-white" style={{ background: cover }}>{ICONS.find((i) => i.name === icon)?.icon}</span>
            <span className="font-semibold">{title}</span>
          </GlassSidebarMenuButton>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label="Halfway">
          <GlassSidebarMenu>
            {['Listeners', 'Sound', 'Cover', 'Keys', 'News'].map((p) => (
              <GlassSidebarMenuItem key={p}><GlassSidebarMenuButton href={`#${p}`} current={p === page} onClick={(e) => (e.preventDefault(), setPage(p))}>{I({ Listeners: Sun01Icon, Sound: MusicNote01Icon, Cover: MountainIcon, Keys: Rocket01Icon, News: FireIcon }[p]!)}{p}</GlassSidebarMenuButton></GlassSidebarMenuItem>
            ))}
          </GlassSidebarMenu>
        </GlassSidebarContent>
      </GlassSidebar>
      <GlassSidebarInset>
        <header className="flex items-center gap-3 p-3">
          <GlassSidebarTrigger />
          <span data-log="" className="ms-auto text-sm tabular-nums">{log.join(' ')}</span>
          <GlassSoftButton onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Theme</GlassSoftButton>
          <GlassNotificationBell items={news} onItemsChange={setNews} />
        </header>
        <div className="mx-auto max-w-4xl px-4 pb-24">
          <h1 className="text-[28px] leading-9 font-semibold">{page}</h1>
          {page === 'Listeners' && <Listeners />}
          {page === 'Sound' && <Sound />}
          {page === 'Cover' && <Cover {...{ icon, setIcon, cover, setCover, title, setTitle }} />}
          {page === 'Keys' && <Keys keys={keys} setKeys={setKeys} />}
          {page === 'News' && <GlassNotificationCenter className="mt-4" items={news} onItemsChange={setNews} />}
        </div>
      </GlassSidebarInset>
      <GlassToaster side="bottom" />
    </GlassSidebarProvider>
  )
}

function Listeners() {
  const [show, setShow] = useState('all')
  const [data, setData] = useState<{ plays: number[][]; places: ReturnType<typeof PLACES> } | null>(null)
  const [cell, setCell] = useState<{ row: number; column: number } | null>(null)
  const last = useRef(cell)
  if (cell) last.current = cell
  const [ask, setAsk] = useState<{ row: number; column: number } | null>(null)
  const asked = useRef(ask)
  if (ask) asked.current = ask
  const [tile, setTile] = useState<number | null>(null)
  const [place, setPlace] = useState<ReturnType<typeof names>[number] | null>(null)
  const shown = useRef(place)
  if (place) shown.current = place
  useEffect(() => {
    let gone = false
    void later(900).then(() => !gone && setData({ plays: plays(show === 'all' ? 3 : 5), places: PLACES(show === 'all' ? 1 : 0.1) }))
    return () => { gone = true }
  }, [show])
  return (
    <div className="mt-4 flex flex-col gap-6">
      <GlassTabs aria-label="Which" value={show} onValueChange={setShow} options={[{ value: 'all', label: 'Everything' }, { value: 'last', label: 'Last episode' }]} />
      <GlassPanel className="p-4">
        <h2 className="mb-3 text-[17px] leading-6 font-semibold">When they listen</h2>
        {data ? (
          <div onClick={() => cell && setAsk(cell)}>
            <GlassHeatmap aria-label="Plays by the hour" rows={DAYS} columns={HOURS} data={data.plays} active={cell} onActiveChange={setCell} />
          </div>
        ) : <GlassSkeleton shape="block" className="h-52 w-full" />}
      </GlassPanel>
      <GlassPanel className="p-4">
        <h2 className="mb-3 text-[17px] leading-6 font-semibold">Where they are</h2>
        {data ? (
          <div onClick={() => tile !== null && setPlace(names(data.places)[tile])}>
            <GlassTreemap aria-label="Listeners by country" data={data.places} valueLabel="Listeners" active={tile} onActiveChange={setTile} height={260} />
          </div>
        ) : <GlassSkeleton shape="block" className="h-64 w-full" />}
      </GlassPanel>
      <GlassPanel className="p-4">
        <h2 className="mb-3 text-[17px] leading-6 font-semibold">Episodes this year</h2>
        <GlassHeatmapDays aria-label="Episodes" from="2026-01-01" to="2026-12-31" missing={0} tone="green" data={Array.from({ length: 40 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 6 + i * 9)).toISOString().slice(0, 10), value: 1 + (i % 3) }))} />
      </GlassPanel>
      <GlassDialog open={!!ask} onOpenChange={(open) => !open && setAsk(null)}>
        <GlassDialogContent>
          <GlassDialogTitle>Publish then?</GlassDialogTitle>
          <GlassDialogDescription>{asked.current && `${DAYS[asked.current.row]} at ${HOURS[asked.current.column]}, when ${data?.plays[asked.current.row][asked.current.column]} people listen.`}</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Not now</GlassDialogClose>
            <GlassDialogClose variant="solid" onClick={() => toast.success('Planned', { description: `${DAYS[asked.current!.row]} at ${HOURS[asked.current!.column]}` })}>Plan it</GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <GlassSheet open={!!place} onOpenChange={(open) => !open && setPlace(null)}>
        <GlassSheetContent>
          <GlassSheetTitle>{shown.current?.label}</GlassSheetTitle>
          <p>{shown.current?.value} listeners, {shown.current?.group}</p>
          <GlassHeatmap aria-label={`${shown.current?.label} by the day`} rows={['Morning', 'Evening']} columns={DAYS} data={[[3, 5, 8, 2, 9, 1, 0], [7, 2, 3, 8, 12, 4, 1]]} />
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}

const PRESETS: Record<string, { x: number; y: number }> = { Plain: { x: 0, y: 50 }, Radio: { x: 6, y: 80 }, Bedside: { x: -8, y: 30 } }
const fails = { sound: 0 }
function Sound() {
  const [value, setValue] = useState(PRESETS.Plain)
  const [saved, setSaved] = useState(PRESETS.Plain)
  const [busy, setBusy] = useState(false)
  const preset = Object.keys(PRESETS).find((k) => PRESETS[k].x === value.x && PRESETS[k].y === value.y) ?? null
  const save = async (next: { x: number; y: number }) => {
    setBusy(true)
    await later(600)
    setBusy(false)
    if (fails.sound++ === 0) {
      setValue(saved)
      toast.error('Not saved', { description: 'The sound is as it was.', action: { label: 'Try again', onAction: () => { setValue(next); void save(next) } } })
    } else { setSaved(next); toast.success('Sound saved') }
  }
  return (
    <GlassPanel className="mt-4 flex flex-wrap gap-6 p-5">
      <GlassXYPad aria-label="Voice" value={value} onValueChange={setValue} onValueCommit={save} x={{ label: 'Warmth', min: -12, max: 12, format: { signDisplay: 'exceptZero' } }} y={{ label: 'Presence', format: (v) => `${v} %` }} className="w-full max-w-80" />
      <div className="flex min-w-44 flex-1 flex-col gap-4">
        <GlassSelect label="Preset" placeholder="Your own" options={Object.keys(PRESETS).map((k) => ({ value: k, label: k }))} value={preset} onValueChange={(k) => { if (k) { setValue(PRESETS[k]); void save(PRESETS[k]) } }} className="w-full" />
        <p data-sound="" className="text-sm">{value.x} / {value.y}{busy ? ' saving' : value.x === saved.x && value.y === saved.y ? ' saved' : ' changed'}</p>
        <GlassSoftButton disabled={value.x === 0 && value.y === 50} onClick={() => { setValue(PRESETS.Plain); void save(PRESETS.Plain) }}>Back to plain</GlassSoftButton>
      </div>
    </GlassPanel>
  )
}

function Cover({ icon, setIcon, cover, setCover, title, setTitle }: { icon: string | null; setIcon: (i: string | null) => void; cover: string; setCover: (c: string) => void; title: string; setTitle: (t: string) => void }) {
  const [draft, setDraft] = useState({ icon, cover, title })
  const [turned, setTurned] = useState(false)
  const tries = useRef(0)
  const put = (more: Partial<typeof draft>) => setDraft((d) => ({ ...d, ...more }))
  return (
    <div className="mt-4 grid items-start gap-8 md:grid-cols-[18rem_minmax(0,1fr)]">
      <GlassFlipCard
        aria-label="The cover" variant="bare" className="size-72 max-w-full" flipped={turned} onFlippedChange={setTurned}
        front={<div className="flex size-full flex-col justify-between rounded-[28px] p-6 text-white" style={{ background: draft.cover }}><span className="[&_svg]:size-12">{ICONS.find((i) => i.name === draft.icon)?.icon}</span><span className="text-3xl font-semibold">{draft.title}</span></div>}
        back={<div className="flex size-full flex-col justify-between rounded-[28px] bg-white p-6 text-neutral-900"><p className="pe-8 text-[15px]">Two people meet halfway and talk until the last train.</p><GlassSoftButton onClick={() => setTurned(false)}>Front</GlassSoftButton></div>}
      />
      <GlassForm
        onReset={() => setDraft({ icon, cover, title })}
        onSubmit={async (v: { icon: string; cover: string; title: string }) => {
          await later(700)
          if (v.title === 'Taken') return { title: 'There is one of that name.' }
          if (tries.current++ === 0) throw new Error('off')
          setIcon(v.icon); setCover(v.cover); setTitle(v.title); toast.success('Cover saved')
        }}
        onSubmitError={() => {}}
      >
        <GlassField name="title"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={draft.title} onValueChange={(t: string) => put({ title: t })} className="w-full" /><GlassFieldError match="valueMissing">It needs a name.</GlassFieldError></GlassField>
        <div className="flex flex-wrap items-end gap-6">
          <GlassField name="icon" className="w-auto"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} required value={draft.icon} onValueChange={(i) => put({ icon: i })} suggested={['headphones', 'moon']} size="lg" /></GlassField>
          <GlassField name="cover" className="w-auto"><GlassFieldLabel>Colours</GlassFieldLabel><GlassGradientPicker alpha={false} size="lg" value={draft.cover} onValueChange={(c) => put({ cover: c })} presets={[{ value: 'linear-gradient(180deg, #0f766e, #facc15)', label: 'Meadow' }, 'radial-gradient(circle, #ff9f0a, #bf5af2)']} /></GlassField>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <GlassFormMessage sent="Saved." />
          <span className="ms-auto flex gap-3"><GlassFormReset>Undo</GlassFormReset><GlassFormSubmit>Save</GlassFormSubmit></span>
        </div>
      </GlassForm>
    </div>
  )
}

function Keys({ keys, setKeys }: { keys: Record<string, string>; setKeys: (f: (k: Record<string, string>) => Record<string, string>) => void }) {
  return (
    <GlassPanel className="mt-4 max-w-lg p-5">
      <ul className="grid gap-3">
        {COMMANDS.map((c) => (
          <li key={c} className="flex items-center justify-between gap-4">
            <span className="min-w-0 text-[15px] font-medium">{c}</span>
            {keys[c] && <span className="max-sm:hidden"><GlassKbd keys={keys[c]} /></span>}
            <GlassShortcutRecorder aria-label={c} className="w-44 shrink-0 sm:w-56" placeholder="None" value={keys[c]} onValueChange={(k) => setKeys((all) => ({ ...all, [c]: k }))} refuse={(k) => { const o = COMMANDS.find((x) => x !== c && keys[x] === k); return o ? `Used by ${o}` : null }} />
          </li>
        ))}
      </ul>
      <GlassSoftButton className="mt-4" onClick={() => setKeys(() => ({ Play: 'mod+shift+p', Cut: 'mod+e', Mark: '' }))}>As they were</GlassSoftButton>
    </GlassPanel>
  )
}
