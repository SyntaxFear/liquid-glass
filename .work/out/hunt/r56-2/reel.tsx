// A cinema's projection room: programmes as files one writes, the folder a film comes from, the server's answer, the hours its key is good for, the seats that are broken, the light on the curtain, the age of the lamp; and a show that is stopped.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassCodeEditor, type GlassCodeProblem } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const Ico = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
type File = { value: string; label: string; text: string; saved: string }
const START = { early: '{\n  "screen": 1,\n  "lights": 20,\n  "reels": [\n    "trailer/harbour",\n    "feature/snow"\n  ]\n}', late: '{\n  "screen": 2,\n  "lights": 0,\n  "reels": ["feature/lantern"]\n}' }
function check(text: string): { data?: any; problems: GlassCodeProblem[] } { let d: any
  try { d = JSON.parse(text) } catch (e) { const pos = /position (\d+)/.exec(String(e)); return { problems: [{ line: pos ? text.slice(0, +pos[1]).split('\n').length : text.split('\n').length, message: 'This is not JSON yet.' }] } }
  const line = (k: string) => text.split('\n').findIndex((l) => l.includes(`"${k}"`)) + 1 || 1, problems: GlassCodeProblem[] = []
  if (!(d?.lights >= 0 && d.lights <= 100)) problems.push({ line: line('lights'), message: 'Lights go from 0 to 100.' }); if (!Array.isArray(d?.reels) || !d.reels.length) problems.push({ line: line('reels'), message: 'Nothing to show.' })
  return { data: d, problems } }
const FOLDERS: GlassCascaderOption[] = [{ value: 'feature', label: 'Features', children: [] }, { value: 'trailer', label: 'Trailers', children: [] }, { value: 'old', label: 'Before 2000', children: [] }]
const loads = { n: 0 }
const load = async (o: GlassCascaderOption, { signal }: { signal: AbortSignal }) => { await wait(500); signal.throwIfAborted(); if (o.value === 'old') return []; if (o.value === 'trailer' && loads.n++ < 1) throw new Error('disk'); return (o.value === 'feature' ? ['snow', 'lantern', 'harbour'] : ['harbour', 'night']).map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) })) }
const LAMP = Array.from({ length: 40 }, (_, i) => ({ id: `Night ${i + 1}`, h: i * 37, lumen: Math.round(21000 - i * 260 - (i % 5) * 300), lamp: i < 24 ? 'Old lamp' : 'New lamp' })).map((d) => (d.lamp === 'New lamp' ? { ...d, h: d.h - 24 * 37, lumen: d.lumen + 6200 } : d))
const ROWS = 'ABCDEFGH'.split('').map((l, i) => ({ label: l, gap: i === 4, seats: Array.from({ length: 15 }, (_, j) => (j === 7 ? null : `${l}${j < 7 ? j + 1 : j}`)) }))
export function App() {
  const [tab, setTab] = useState('files')
  const [files, setFiles] = useState<File[]>([{ value: 'early', label: 'early.json', text: START.early, saved: START.early }, { value: 'late', label: 'late.json', text: START.late, saved: START.late }]), [at, setAt] = useState<string | null>('early'), [busy, setBusy] = useState<string | null>(null), n = useRef(0), [ask] = useState(() => createConfirm())
  const [broken, setBroken] = useState<string[]>(['C4']), [light, setLight] = useState('linear-gradient(90deg, #7a0019, #d4145a)'), [kept, setKept] = useState(light), [on, setOn] = useState<{ file: string; since: string } | null>(null), [answer, setAnswer] = useState<unknown>(null), [key, setKey] = useState(false), [zone, setZone] = useState<string | null>('Europe/Berlin'), [lamp, setLamp] = useState<number | null>(null), sends = useRef(0), stops = useRef(0), [screen, setScreen] = useState<string | null>('1')
  const file = files.find((f) => f.value === at), put = (v: string, f: Partial<File>) => setFiles((a) => a.map((x) => (x.value === v ? { ...x, ...f } : x)))
  const save = async () => { const f = file!; setBusy(f.value); await wait(800); setBusy(null); if (sends.current++ < 1) return void toast.error('The server is rewinding', { action: { label: 'Again', onAction: save } }); put(f.value, { saved: f.text }); setAnswer({ ok: true, file: f.label, at: new Date(), read: check(f.text).data, disk: { free: 812_000_000_000n, path: '/reels/' + f.label } }); toast.success(`${f.label} is on the server`) }
  useEffect(() => { document.documentElement.dataset.theme = 'dark' }, [])
  return <div className="min-h-dvh bg-[#101113] text-white"><header className="h-2" style={{ background: kept }} />
    <GlassTabBar aria-label="Room" value={tab} onValueChange={setTab} className="fixed bottom-4 left-1/2 z-10 -translate-x-1/2" items={[{ value: 'files', label: 'Shows', icon: <Ico d="M4 5h16v14H4zM4 9h16M9 9v10" /> }, { value: 'hall', label: 'Hall', icon: <Ico d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M4 11h16v6H4zM6 17v2M18 17v2" /> }, { value: 'lamp', label: 'Lamp', icon: <Ico d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z" /> }]}>
      <GlassTabBarPanel value="files"><main className="mx-auto flex max-w-4xl flex-col gap-5 px-4 pt-5 pb-32">
        <GlassBrowserTabs aria-label="Shows" items={files.map((f): GlassBrowserTab => ({ value: f.value, label: f.label, unsaved: f.text !== f.saved, loading: busy === f.value }))} onItemsChange={(i) => setFiles((a) => i.map((x) => a.find((f) => f.value === x.value)!))} value={at} onValueChange={(v) => { say('tab', v); setAt(v) }} onClose={(i) => (i.unsaved ? ask() : true)} onAdd={() => { const v = `n${++n.current}`; setFiles((a) => [...a, { value: v, label: `show-${n.current}.json`, text: '', saved: '' }]); setAt(v) }}>
          {files.map((f) => <GlassBrowserTabsPanel key={f.value} value={f.value} keepMounted className="pt-4"><div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_17rem]"><GlassCodeEditor title={f.label} lang="json" value={f.text} onValueChange={(t) => put(f.value, { text: t })} problems={f.text ? check(f.text).problems : []} readOnly={on?.file === f.value} rows={8} />
            <div className="flex flex-col gap-4"><Add onAdd={(reel) => { const d = check(f.text || '{"screen":1,"lights":20,"reels":[]}').data; if (!d) return void toast.warning('Put the file right first'); put(f.value, { text: JSON.stringify({ ...d, reels: [...(d.reels ?? []), reel] }, null, 2) }) }} />
              <div className="flex flex-wrap gap-2"><GlassButton disabled={f.text === f.saved || !!busy || check(f.text).problems.length > 0} onClick={save}>Save</GlassButton><GlassButton disabled={!!on || f.text !== f.saved} onClick={() => { setOn({ file: f.value, since: '20:15' }); setAnswer({ playing: f.label, reel: 0 }) }}>Play</GlassButton></div></div></div></GlassBrowserTabsPanel>)}
          {!files.length && <p className="pt-6 text-center">No show is open.</p>}
        </GlassBrowserTabs>
        {on && <GlassPanel className="flex flex-wrap items-center justify-between gap-3 p-4"><p>{files.find((f) => f.value === on.file)?.label ?? 'A show'} plays since {on.since}</p><GlassHoldButton variant="soft" pendingLabel="Closing the shutter" errorLabel="Still playing" onConfirmError={(e) => say('error', String(e))} onConfirm={async () => { await wait(700); if (stops.current++ < 1) throw new Error('shutter'); setOn(null); setAnswer(null); toast('The show is stopped') }}>Hold to stop the show</GlassHoldButton></GlassPanel>}
        {answer != null && <GlassJsonViewer title="What the server said" data={answer} search="Search it" size="sm" />}
        <GlassButton onClick={() => setKey(true)}>A key for a film</GlassButton>
      </main></GlassTabBarPanel>
      <GlassTabBarPanel value="hall"><main className="mx-auto grid max-w-4xl grid-cols-1 gap-5 px-4 pt-5 pb-32 md:grid-cols-[1fr_18rem]"><GlassPanel className="flex flex-col gap-4 p-5"><div className="flex items-center justify-between"><h2 className="text-[17px] leading-6 font-semibold">Broken seats</h2><GlassSelect label="Screen" options={[{ value: '1', label: 'Screen 1' }, { value: '2', label: 'Screen 2' }]} value={screen} onValueChange={(v) => { setScreen(v); setBroken([]) }} /></div>
        <GlassSeatPicker key={screen} aria-label="Broken seats" stage="Screen" rows={screen === '2' ? ROWS.slice(0, 4) : ROWS} taken={screen === '1' ? ['B2', 'B3'] : []} takenLabel="Sold" pickedLabel="Broken" freeLabel="Good" value={broken} onValueChange={(v) => { say('seats', v); setBroken(v) }} /><p role="status">{broken.length ? `Broken: ${broken.join(', ')}` : 'All are good.'}</p>{broken.length > 0 && <GlassButton size="sm" onClick={() => { const was = broken; setBroken([]); toast('All mended', { action: { label: 'Undo', onAction: () => setBroken(was) } }) }}>All mended</GlassButton>}</GlassPanel>
        <div className="flex flex-col gap-4"><div className="h-24 rounded-2xl" style={{ background: light }} /><GlassGradientPanel aria-label="Light on the curtain" className="w-full" alpha={false} value={light} onValueChange={setLight} onValueCommit={(v) => { say('light', v); setKept(v) }} /></div></main></GlassTabBarPanel>
      <GlassTabBarPanel value="lamp"><main className="mx-auto flex max-w-4xl flex-col gap-5 px-4 pt-5 pb-32"><h2 className="text-[17px] leading-6 font-semibold">Light by the age of the lamp</h2><GlassScatterPlot aria-label="Light by age" data={LAMP} x="h" xLabel="Hours" y="lumen" yLabel="Lumen" min={0} label="id" group="lamp" active={lamp} onActiveChange={setLamp}>{({ left, right, y }) => <path d={`M${left} ${y(14000)}H${right}`} stroke="currentColor" strokeOpacity={0.5} strokeDasharray="4 4" />}</GlassScatterPlot>
        <div className="flex items-center gap-3"><GlassButton size="sm" onClick={() => setLamp(LAMP.reduce((m, d, i) => (d.lumen < LAMP[m].lumen ? i : m), 0))}>The darkest night</GlassButton><GlassButton size="sm" onClick={() => setLamp(null)}>None</GlassButton><p>{lamp == null ? 'Under the line it is too dark.' : `${LAMP[lamp].id}: ${LAMP[lamp].lumen} lumen`}</p></div></main></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet side="right" open={key} onOpenChange={setKey}><GlassSheetContent><GlassSheetTitle>A key for a film</GlassSheetTitle><GlassSheetBody><GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { say('key', v); await wait(700); if (v.zone === 'Europe/Berlin') return { zone: 'The distributor does not send there.' } }}>
      <GlassField name="zone"><GlassFieldLabel>Clock of the hall</GlassFieldLabel><GlassTimeZonePicker className="w-full" required value={zone} onValueChange={(v) => { say('zone', v); setZone(v) }} suggested={['local', 'Europe/Berlin']} /><GlassFieldHint>{zone ? `It is ${new Intl.DateTimeFormat('en', { timeZone: zone, hour: 'numeric', minute: '2-digit' }).format(new Date('2027-01-01T12:00:00Z'))} there at noon in Greenwich` : 'Choose one'}</GlassFieldHint><GlassFieldError match="valueMissing">Which clock?</GlassFieldError></GlassField>
      <GlassField name="rule"><GlassFieldLabel>Rule</GlassFieldLabel><GlassCodeEditor required lang="bash" rows={3} defaultValue={'valid --from 18:00 --to 02:00'} /></GlassField>
      <GlassFormMessage sent="It is on its way." /><GlassFormSubmit pendingLabel="Asking" successLabel="Asked">Ask for it</GlassFormSubmit></GlassForm></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close without saving?</GlassDialogTitle><GlassDialogDescription>What you wrote is lost.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
function Add({ onAdd }: { onAdd: (reel: string) => void }) { const [way, setWay] = useState<string[] | null>(null)
  return <GlassField><GlassFieldLabel>Put in a reel</GlassFieldLabel><GlassCascader className="w-full" options={FOLDERS} loadChildren={load} anyLevel empty="No reels here" placeholder="From the disk" value={way} onValueChange={(v) => { say('way', v); setWay(v) }} /><GlassButton size="sm" disabled={!way || way.length < 2} onClick={() => { onAdd(way!.join('/')); setWay(null) }}>Add it</GlassButton></GlassField> }
