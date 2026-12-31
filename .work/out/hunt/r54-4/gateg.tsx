// An airport's gate desk: the flight at this gate, its boarding (live), a delay on two wheels, the bus's battery, crew vote, messages as they come, papers in a dialog, calls on a pad.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassFooter, GlassFooterEnd, GlassFooterLink } from '@/components/liquid-glass/glass-footer'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const two = (n: number) => String(n).padStart(2, '0')
const HOURS = Array.from({ length: 24 }, (_, i) => two(i)), MINS = Array.from({ length: 12 }, (_, i) => two(i * 5))
type Msg = { at: string; from: string; text: string }
export function App() {
  const [tab, setTab] = useState('board'), [on, setOn] = useState(false), [seated, setSeated] = useState(96), [batt, setBatt] = useState(23), [chg, setChg] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([{ at: '17:40', from: 'tower', text: 'Slot 18:35' }]), [step, setStep] = useState<number | null>(null)
  const [time, setTime] = useState({ h: '18', m: '35' }), [draft, setDraft] = useState({ h: '18', m: '35' }), [delay, setDelay] = useState(false), [refuse, setRefuse] = useState(false)
  const [papers, setPapers] = useState(false), [crew, setCrew] = useState(false), [vote, setVote] = useState<string[]>([]), [tool, setTool] = useState('Look'), [marks, setMarks] = useState<string[]>([])
  const [fol, setFol] = useState<Record<string, boolean>>({}), [rows, setRows] = useState(['NX 14 Lisbon', 'NX 88 Oslo', 'QF 1 Perth']), full = seated >= 120, out = useRef<HTMLParagraphElement>(null)
  useEffect(() => { if (!on) return; const t = setInterval(() => { setSeated((n) => Math.min(120, n + 3)); setBatt((b) => Math.max(0, b - 1)); setMsgs((m) => [...m, { at: `17:${41 + m.length}`, from: m.length % 2 ? 'gate' : 'tower', text: `Message ${m.length}` }]) }, 400); return () => clearInterval(t) }, [on])
  useEffect(() => { if (full) setOn(false) }, [full])
  const data = [{ label: 'Booked', value: 124 }, { label: 'Checked in', value: 122 }, { label: 'At the gate', value: 121 }, { label: 'On board', value: seated }]
  const log = useMemo(() => ({ gate: 'B12', flight: { number: 'NX 14', to: 'Lisbon', at: `${time.h}:${time.m}` }, messages: msgs }), [msgs, time])
  const hours = Array.from({ length: 24 }, (_, i) => ({ h: two(i), queue: Math.round(20 + 18 * Math.sin(i / 3) + (i === 17 ? seated / 10 : 0)) }))
  return (
    <div className="flex min-h-dvh flex-col text-neutral-900 dark:text-white">
      <header className="flex items-center gap-3 px-4 pt-4"><GlassAppSwitcher defaultValue="gate" apps={[{ value: 'gate', label: 'Gate', color: '#1e6ef4', icon: <I d="M4 12h16" /> }, { value: 'bags', label: 'Bags', color: '#b45309', icon: <I d="M6 8h12v12H6z" /> }]} onValueChange={(v) => { say('app ' + v); toast(`${v} is closed today`) }} /><h1 className="flex-1 text-xl font-semibold">Gate B12 · Lisbon <span role="status">{time.h}:{time.m}</span></h1><GlassAnalogClock size="sm" at={`2026-07-01T${time.h}:${time.m}Z`} timeZone="UTC" aria-label="Leaves" /></header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5">
        <GlassTabs aria-label="Desk" value={tab} onValueChange={setTab} options={[{ value: 'board', label: 'Boarding' }, { value: 'apron', label: 'Apron' }, { value: 'log', label: 'Messages' }, { value: 'call', label: 'Call' }]} />
        <div className="mt-5" hidden={tab !== 'board'}><div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <GlassPanel className="p-5"><GlassFunnelChart aria-label="Boarding" data={data} active={step} onActiveChange={(i) => { say('step ' + i); setStep(i) }} valueLabel="Guests" /><p role="status" className="mt-2 text-sm">{step == null ? 'Point at a step' : `${data[step].label} ${data[step].value}`}</p><div className="mt-3 flex flex-wrap gap-2"><GlassConfetti active={full}><GlassSoftButton variant="solid" disabled={full} onClick={() => setOn(!on)}>{full ? 'All on board' : on ? 'Pause' : 'Begin boarding'}</GlassSoftButton></GlassConfetti><GlassSoftButton onClick={() => { setDraft(time); setDelay(true) }}>Move the time</GlassSoftButton><GlassSoftButton onClick={() => setPapers(true)}>Load sheet</GlassSoftButton><GlassSoftButton onClick={() => setCrew(true)}>Crew</GlassSoftButton></div></GlassPanel>
          <GlassPanel className="flex flex-col items-center gap-3 p-5"><GlassBattery size="lg" value={batt} charging={chg} label="Bus 4" /><GlassSoftButton size="sm" onClick={() => setChg(!chg)}>{chg ? 'Drive' : 'Charge'}</GlassSoftButton><GlassRadarChart aria-label="Queue by the hour" data={hours} x="h" series={[{ key: 'queue', label: 'People' }]} height={240} className="w-full" /></GlassPanel>
          <GlassPanel className="p-3 md:col-span-2"><ul>{rows.map((r) => <li key={r} className="flex items-center gap-3 p-2"><span className="flex-1">{r}</span><GlassFollowButton variant="soft" size="sm" label="Watch" pressedLabel="Watching" undoLabel="Stop" aria-label={`Watch ${r}`} pressed={!!fol[r]} onPressedChange={(v) => { say(`${r} ${v}`); setFol((f) => ({ ...f, [r]: v })); setRows((l) => (v ? [r, ...l.filter((x) => x !== r)] : [...l.filter((x) => x !== r), r])) }} /></li>)}</ul></GlassPanel></div></div>
        <div className="mt-5" hidden={tab !== 'apron'}><div className="relative h-96 overflow-clip rounded-[28px] bg-[#cfd8e3] dark:bg-[#1b2436]"><span className="absolute top-20 left-24 h-24 w-56 rounded-full bg-[#ff8a5c]" /><p role="status" className="absolute top-4 left-5 font-semibold">{tool} · {marks.join(', ') || 'no marks'}</p>
          {(['top-4 right-4', 'bottom-4 right-4'] as const).map((c, i) => <GlassRadialMenu key={c} className={`absolute ${c}`} label={i ? 'Put down' : 'Tool'} icon={i ? undefined : <I d="M5 3l14 9-7 1-3 7z" />} items={(i ? ['Stairs', 'Bus', 'Cones', 'Fuel', 'Baggage'] : ['Look', 'Measure', 'Draw']).map((label, j) => ({ label, icon: <I d={['M4 12h16', 'M12 4v16', 'M4 4l16 16', 'M6 6h12v12H6z', 'M4 20L20 4'][j]} />, onSelect: () => { say(label); i ? (setMarks((m) => [...m, label]), toast(`${label} put down`, { action: { label: 'Undo', onAction: () => setMarks((m) => m.slice(0, -1)) } })) : setTool(label) } }))} />)}</div></div>
        <div className="mt-5" hidden={tab !== 'log'}><GlassJsonViewer title="Messages" data={log} defaultExpanded={2} search="Find a message" className="h-96" onExpandedChange={(e) => say('open ' + e.join(' '))} /><div className="mt-3 flex gap-2"><GlassSoftButton onClick={() => setOn(!on)}>{on ? 'Hold them' : 'Let them come'}</GlassSoftButton><GlassDownloadButton variant="soft" href="/guide.pdf" label="Save the log" filename="log.pdf" resetAfter={1500} onDownloaded={() => say('saved')} /><GlassDownloadButton variant="soft" iconOnly href="/none.pdf" aria-label="Save yesterday's" onDownloadError={(e: any) => say('err ' + e.message)} /></div></div>
        <div className="mt-5" hidden={tab !== 'call'}><GlassForm className="mx-auto max-w-sm" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(400); if (!v.phone.startsWith('+')) return { phone: 'Begin with a plus and the country.' } }}><GlassField name="phone"><GlassFieldLabel>Whom to call</GlassFieldLabel><Pad /><GlassFieldError match="valueMissing">Press a number first.</GlassFieldError></GlassField><GlassFormMessage sent="Calling" /><GlassFormSubmit>Call</GlassFormSubmit></GlassForm></div>
      </main>
      <GlassFooter className="px-4 pb-4"><GlassFooterEnd>Ground services <GlassFooterLink href="#rules">Rules</GlassFooterLink><GlassFooterLink href="#today" current>Today</GlassFooterLink></GlassFooterEnd></GlassFooter>
      <GlassSheet open={delay} onOpenChange={setDelay}><GlassSheetContent><GlassSheetTitle>New time</GlassSheetTitle><GlassSheetBody><GlassWheelPicker aria-label="Leaves at" className="w-full"><GlassWheel aria-label="Hour" loop options={HOURS} value={draft.h} onValueChange={(h) => { say('h ' + h); setDraft((d) => ({ ...d, h: String(h) })) }} /><GlassWheel aria-label="Minute" loop options={MINS} value={draft.m} onValueChange={(m) => { say('m ' + m); setDraft((d) => ({ ...d, m: String(m) })) }} /></GlassWheelPicker><p role="status" className="mt-2 text-center text-sm">{refuse ? 'The tower says no. Not before 18:35.' : `Boarding ends ${draft.h}:${draft.m}`}</p></GlassSheetBody>
        <GlassSheetFooter><GlassSheetClose>Leave it</GlassSheetClose><GlassSoftButton size="xl" variant="solid" onClick={async () => { await wait(400); if (`${draft.h}:${draft.m}` < '18:35') { setRefuse(true); setDraft({ h: '18', m: '35' }); return } setRefuse(false); setTime(draft); setDelay(false); toast.success(`Leaves at ${draft.h}:${draft.m}`) }}>Tell the tower</GlassSoftButton></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassDialog open={papers} onOpenChange={setPapers}><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Load sheet</GlassDialogTitle><GlassPdfViewer src={papers ? '/guide.pdf' : null} load={openPdf} defaultZoom="page" className="h-96" aria-label="Load sheet" /><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => toast.success('Signed')}>Sign</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={crew} onOpenChange={setCrew} side="right"><GlassSheetContent><GlassSheetTitle>Crew</GlassSheetTitle><GlassSheetBody><GlassPoll multiple question="Where do we eat in Lisbon?" voters={6} options={[{ value: 'fish', label: 'The fish place by the river, if they still have the long table', votes: 5 }, { value: 'bar', label: 'Hotel bar', votes: 2 }, { value: 'no', label: 'I sleep', votes: 1 }]} value={vote} onValueChange={(v) => { say('vote ' + v); setVote(v as string[]) }} /><div className="mt-4 flex gap-2"><GlassSoftButton onClick={() => setVote([])}>None of them</GlassSoftButton><GlassSoftButton onClick={(e) => { void throwConfetti(e.currentTarget, { count: 40 }) }}>Cheer</GlassSoftButton></div></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
const Pad = () => { const [n, setN] = useState(''); return <div className="grid justify-items-center gap-3"><output className="h-9 text-3xl font-semibold tabular-nums">{n || ' '}</output><GlassNumberKeypad type="phone" letters maxLength={12} value={n} onValueChange={(v) => { say('n ' + v); setN(v) }} /></div> }
