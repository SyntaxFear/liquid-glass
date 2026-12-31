import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Mail01Icon, MusicNote03Icon, Note01Icon, Camera01Icon } from '@hugeicons/core-free-icons'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDialog, GlassDialogContent, GlassDialogClose, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const PRE: Record<string, number[]> = { flat: [0, 0, 0, 0, 0, 0], loud: [6, 4, 2, 2, 5, 7], voice: [-5, -2, 2, 4, 2, -1] }
type Song = { eq: number[]; pad: { x: number; y: number }; notes: string[] }
const fresh = (): Song => ({ eq: PRE.flat, pad: { x: 50, y: 50 }, notes: [] })
const SPACES = [{ value: 'harbour', name: 'Harbour Band', detail: '4 members' }, { value: 'solo', name: 'Solo', detail: 'Just you' }, { value: 'locked', name: 'Old Label', detail: 'No access' }]
const DATA: Record<string, { tabs: GlassBrowserTab[]; songs: Record<string, Song> }> = {
  harbour: { tabs: [{ value: 'tide', label: 'Tide', pinned: true }, { value: 'pier', label: 'Pier at night' }, { value: 'gull', label: 'Gulls' }], songs: { tide: fresh(), pier: { ...fresh(), eq: PRE.loud }, gull: fresh() } },
  solo: { tabs: [{ value: 'one', label: 'First sketch' }], songs: { one: fresh() } },
}
/** A studio: songs in tabs, each with its sound; a dock for rooms, a call with the band over it, a space that can be changed. */
export function App() {
  const [space, setSpace] = useState('harbour'); const [all, setAll] = useState(DATA); const [tab, setTab] = useState<string | null>('tide'); const [n, setN] = useState(1)
  const { tabs, songs } = all[space]; const song = tab ? songs[tab] : null
  const put = (f: (d: (typeof DATA)['x']) => (typeof DATA)['x']) => setAll((a) => ({ ...a, [space]: f(a[space]) }))
  const edit = (c: Partial<Song>) => { const t = tab!; put((d) => ({ tabs: d.tabs.map((x) => (x.value === t ? { ...x, unsaved: true } : x)), songs: { ...d.songs, [t]: { ...d.songs[t], ...c } } })) }
  const [asks, setAsks] = useState<{ name: string; answer: (b: boolean) => void } | null>(null)
  const [saving, setSaving] = useState(false); const saves = useRef(0)
  const save = async () => { const t = tab!; setSaving(true); put((d) => ({ ...d, tabs: d.tabs.map((x) => (x.value === t ? { ...x, loading: true } : x)) })); await wait(500); const good = saves.current++ > 0; put((d) => ({ ...d, tabs: d.tabs.map((x) => (x.value === t ? { ...x, loading: false, unsaved: !good } : x)) })); setSaving(false); good ? toast.success('Saved') : toast.error('Not saved', { action: { label: 'Again', onAction: () => void save() } }) }
  const [call, setCall] = useState<'no' | 'rings' | 'on'>('no'); const [since, setSince] = useState<number | null>(null); const [mute, setMute] = useState(false); const [news, setNews] = useState(2)
  const [set, setSet] = useState(false); const [level, setLevel] = useState(0.3)
  useEffect(() => { if (call !== 'on') return; const t = setInterval(() => setLevel(Math.random()), 200); return () => clearInterval(t) }, [call])
  const add = () => { const value = `new${n}`; setN(n + 1); put((d) => ({ tabs: [...d.tabs, { value, label: `Song ${n}` }], songs: { ...d.songs, [value]: fresh() } })); setTab(value) }
  const loud = song ? Math.round(50 + song.eq.reduce((a, b) => a + b, 0) * 1.4 + (song.pad.y - 50) / 5) : null
  const preset = song ? (Object.keys(PRE).find((k) => PRE[k].join() === song.eq.join()) ?? null) : null
  return <div className="min-h-dvh bg-[#dfe7ec] p-4 pb-36 text-black dark:bg-[#0d171d] dark:text-white"><GlassToaster />
    <header className="mb-4 flex flex-wrap items-center gap-3"><GlassWorkspaceSwitcher workspaces={SPACES} value={space} onValueChange={async (v) => { log('space', v); await wait(600); if (v === 'locked') { toast.error('No access to Old Label'); throw new Error('no') } setSpace(v); setTab(all[v].tabs[0]?.value ?? null) }} onAdd={() => log('add space')} />
      <div className="ms-auto flex gap-2"><GlassButton onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Night</GlassButton><GlassButton disabled={!song || saving} onClick={() => void save()}>Save</GlassButton></div></header>
    <GlassBrowserTabs aria-label="Songs" items={tabs} onItemsChange={(items) => { log('items', items.map((t) => t.value)); put((d) => ({ ...d, tabs: items })) }} value={tab} onValueChange={(v) => { log('tab', v); setTab(v) }} onAdd={add} onClose={(t) => !t.unsaved || new Promise<boolean>((answer) => setAsks({ name: t.label, answer }))}>
      {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}><div className="grid gap-4 pt-4 md:grid-cols-[1fr_1fr_auto]">
        <GlassPanel className="flex flex-col gap-3 p-4"><GlassSelect className="w-full" label="Preset" placeholder="Yours" value={preset} onValueChange={(v) => v && edit({ eq: PRE[v] })} options={Object.keys(PRE).map((k) => ({ value: k, label: k }))} />
          <GlassEqualizer aria-label="Equalizer" className="w-full" value={songs[t.value].eq} onValueChange={(eq) => { log('eq', eq.join()); edit({ eq }) }} onValueCommit={(eq) => log('eq!', eq.join())} /></GlassPanel>
        <GlassPanel className="p-4"><GlassXYPad aria-label="Space" className="w-full" x={{ label: 'Room' }} y={{ label: 'Echo' }} value={songs[t.value].pad} onValueChange={(pad) => edit({ pad })} onValueCommit={(v) => log('pad!', v.x, v.y)} /></GlassPanel>
        <GlassPanel className="flex items-center justify-center p-4"><GlassGauge size="lg" label="Loudness" value={loud} showRange zones={[{ from: 0, label: 'Quiet', tone: 'blue' }, { from: 45, label: 'Right', tone: 'green' }, { from: 80, label: 'Too loud', tone: 'red' }]} /></GlassPanel>
      </div><ul className="pt-3">{songs[t.value].notes.map((x, i) => <li key={i}>{x}</li>)}</ul></GlassBrowserTabsPanel>)}
    </GlassBrowserTabs>
    {!tabs.length && <GlassEmptyState className="mt-6" title="No song is open" actions={<GlassButton onClick={add}>New song</GlassButton>} />}
    {tab && <GlassRadialMenu label="Add to the song" className="fixed right-6 bottom-28" items={['Beat', 'Voice', 'Bass', 'Picture'].map((l, i) => ({ label: l, icon: <HugeiconsIcon icon={[MusicNote03Icon, Mail01Icon, Note01Icon, Camera01Icon][i]} />, disabled: l === 'Picture', onSelect: () => { log('pick', l); edit({ notes: [...songs[tab].notes, l] }); toast(`${l} added`) } }))} />}
    {call === 'on' && <GlassCallControls startedAt={since} className="fixed inset-x-0 bottom-28 mx-auto w-fit"><GlassCallControl kind="microphone" pressed={mute} level={mute ? 0 : level} onPressedChange={setMute} /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" onAction={async () => { await wait(300); setCall('no'); setSince(null) }} /></GlassCallControls>}
    <GlassDock aria-label="Rooms" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]"><GlassDockItem label="Mixer" icon={<HugeiconsIcon icon={MusicNote03Icon} />} running onSelect={() => setSet(true)} /><GlassDockItem label="Call the band" icon={<HugeiconsIcon icon={Mail01Icon} />} badge={news} running={call === 'on'} onSelect={async () => { if (call !== 'no') return; await wait(400); setNews(0); setCall('rings') }} /><GlassDockItem label="Pictures" icon={<HugeiconsIcon icon={Camera01Icon} />} onSelect={async () => { await wait(400); toast.error('Pictures did not start'); throw new Error('x') }} /><GlassDockSeparator /><GlassDockItem label="Close all" icon={<HugeiconsIcon icon={Delete02Icon} />} disabled={!tabs.length} onSelect={() => { put((d) => ({ ...d, tabs: [] })); setTab(null) }} /></GlassDock>
    <GlassSheet side="right" open={set} onOpenChange={setSet}><GlassSheetContent><GlassSheetTitle>Mixer</GlassSheetTitle><GlassSheetBody>{song ? <GlassEqualizer aria-label="Mixer" className="w-full" value={song.eq} onValueChange={(eq) => edit({ eq })} /> : <p>No song</p>}<Switch label="Muted in the call" checked={mute} onChange={setMute} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={call === 'rings'} onOpenChange={(o) => !o && setCall('no')}><GlassDialogContent><GlassDialogTitle>The band calls</GlassDialogTitle><GlassCallControls size="xl" status="Ana, Tom and Yuki" showLabels><GlassCallAction kind="decline" onAction={() => setCall('no')} /><GlassCallAction kind="answer" onAction={async () => { await wait(400); setSince(Date.now()); setCall('on') }} /></GlassCallControls></GlassDialogContent></GlassDialog>
    <GlassDialog alert open={!!asks} onOpenChange={(o) => { if (!o) { asks?.answer(false); setAsks(null) } }}><GlassDialogContent><GlassDialogTitle>Close “{asks?.name}” without saving?</GlassDialogTitle><GlassDialogDescription>What you changed is lost.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => { asks?.answer(true); setAsks(null) }}>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <p data-s="" className="pt-3 text-xs break-all">{JSON.stringify({ space, tab, tabs: tabs.map((t) => t.value + (t.unsaved ? '*' : '') + (t.loading ? '…' : '')), eq: song?.eq.join(), pad: song && `${song.pad.x},${song.pad.y}`, notes: song?.notes.join(), loud, call, mute })}</p>
  </div>
}
