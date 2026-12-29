import { useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
const w = window as any, q = new URLSearchParams(location.search)
w.log = []
const say = (...x: any[]) => void w.log.push(x.length > 1 ? x : x[0])
const sun = <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6" /></svg>
const IC = ['sun', 'moon', 'star', 'cloud'].map((name) => ({ name, icon: sun, group: 'Sky' }))
const data = (f: HTMLFormElement | null) => [...new FormData(f!)].map(([k, v]) => `${k}=${v}`).join('&')

// ── fieldsets
const Two = ({ id }: { id: string }) => <div id={id} className="flex items-start gap-4"><GlassIconPanel icons={IC} name={id + 'i'} defaultValue="sun" onValueChange={(v) => say(id, v)} /><div className="w-72"><GlassGradientPanel name={id + 'g'} presets={['linear-gradient(90deg, #ff0000, #0000ff)']} onValueChange={(v) => say(id, v)} /></div></div>
export const Sets = () => { const [off, set] = useState(false); return <form className="space-y-4 p-4"><button type="button" id="turn" onClick={() => set(!off)}>turn</button>
  <fieldset disabled><legend><Two id="legend" /></legend><Two id="plain" /></fieldset>
  <fieldset disabled><fieldset><Two id="inner" /></fieldset></fieldset>
  <fieldset><fieldset disabled><p>x</p></fieldset><Two id="beside" /></fieldset>
  <fieldset disabled={off}><Two id="turned" /></fieldset>
  <div id="own" className="flex gap-4"><GlassIconPanel icons={IC} disabled defaultValue="sun" /><div className="w-72"><GlassGradientPanel disabled presets={['linear-gradient(90deg, #ff0000, #0000ff)']} /></div></div></form> }

// ── OTP and keypad in forms
export const Otps = () => { const [a, setA] = useState('12'), [c, setC] = useState(''), f = useRef<HTMLFormElement>(null); w.data = () => data(f.current); w.setA = setA
  return <form ref={f} onSubmit={(e) => { e.preventDefault(); say('sent ' + data(e.currentTarget)) }} onReset={(e) => { if (w.clears) setA(''); if (w.stops) e.preventDefault() }}>
    <GlassOtpInput aria-label="a" name="a" length={4} value={a} onValueChange={(v) => { say('a ' + v); setA(v) }} onComplete={() => f.current!.requestSubmit()} />
    <GlassOtpInput aria-label="b" name="b" length={4} defaultValue="9" onComplete={() => f.current!.requestSubmit()} />
    <GlassOtpInput aria-label="c" name="c" length={3} value={c} onValueChange={setC} onComplete={() => { f.current!.requestSubmit(); setC('') }} />
    <GlassInput aria-label="t" name="t" /><button type="reset">Reset</button><button>Send</button></form> }
export const Pads = () => { const [a, setA] = useState(''), [r, setR] = useState('1'), [m, setM] = useState('5'), f = useRef<HTMLFormElement>(null); w.data = () => data(f.current)
  const K = q.get('k')
  return <form ref={f} onInput={() => say('input')} onSubmit={(e) => { e.preventDefault(); say('sent ' + data(e.currentTarget)) }}>
    {K === 'own' && <GlassNumberKeypad name="p" maxLength={4} onComplete={() => f.current!.requestSubmit()} />}
    {K === 'clears' && <GlassNumberKeypad name="p" maxLength={4} value={a} onValueChange={setA} onComplete={() => { f.current!.requestSubmit(); setA('') }} />}
    {K === 'refuses' && <GlassNumberKeypad name="p" maxLength={4} value={r} onValueChange={(v) => { if (+v <= 20) setR(v) }} />}
    {K === 'flush' && <GlassNumberKeypad name="p" maxLength={4} value={a} onValueChange={(v) => flushSync(() => setA(v))} onComplete={() => { f.current!.requestSubmit(); f.current!.reset(); flushSync(() => setA('')) }} />}
    {K === 'money' && <GlassNumberKeypad name="p" type="decimal" value={m} onValueChange={(v) => { say('v ' + v); setM(v.startsWith('0') ? v : v.slice(0, 6)) }} />}
    {K === 'phone' && <GlassNumberKeypad name="p" type="phone" maxLength={3} onComplete={() => f.current!.requestSubmit()} />}
    {K === 'field' && <GlassField name="p"><GlassFieldLabel>Pin</GlassFieldLabel><GlassNumberKeypad required maxLength={4} onComplete={() => f.current!.requestSubmit()} /><GlassFieldError match="valueMissing">Needed</GlassFieldError></GlassField>}
    <output id="o">{K === 'refuses' ? r : K === 'money' ? m : a}</output><button type="reset">Reset</button><button>Send</button></form> }

// ── resets
const D1 = { width: 300, height: 200, strokes: [] } as any
export const Resets = () => { const [s, setS] = useState(['A1']), [k, setK] = useState('mod+k'), [k2, setK2] = useState('mod+k'), [d, setD] = useState<any>(null); w.st = { s, k, k2, d: d?.strokes?.length ?? 0 }
  const rows = [{ label: 'A', seats: ['A1', 'A2', 'A3'] }]
  return <form className="grid w-96 gap-3"><GlassSeatPicker aria-label="s" name="s" rows={rows} value={s} onValueChange={(v) => { say('s'); setS(v) }} /><GlassSeatPicker aria-label="u" name="u" rows={rows} defaultValue={['A2']} />
    <GlassShortcutRecorder aria-label="k" value={k} onValueChange={(v) => { say('k'); setK(v) }} /><GlassShortcutRecorder aria-label="k2" value={k2} defaultValue="mod+j" onValueChange={(v) => { say('k2 ' + v); setK2(v) }} />
    <GlassDrawingCanvas aria-label="d" value={d} onValueChange={(v) => { say('d'); setD(v) }} /><button type="reset">Reset</button></form> }
export const Knobs = () => { const f = useRef<HTMLFormElement>(null); w.data = () => data(f.current); const [v, set] = useState(20)
  return <form ref={f}><GlassField name="a"><GlassFieldLabel>Gain</GlassFieldLabel><GlassKnob value={v} onValueChange={set} /></GlassField><GlassField name="b"><GlassKnob label="Low" defaultValue={3} /></GlassField><GlassField name="c" disabled><GlassKnob label="Off" defaultValue={3} /></GlassField><GlassKnob label="Alone" name="d" defaultValue={4} /><fieldset disabled><GlassKnob label="Set" name="e" defaultValue={4} /></fieldset><GlassField><GlassKnob label="Nameless" defaultValue={4} /></GlassField><button type="reset">Reset</button></form> }

// ── tree table
const ROWS = [{ id: 'docs', name: 'Docs', size: 1, children: [{ id: 'a', name: 'a.txt', size: 2 }, { id: 'b', name: 'b.txt', size: 2 }, { id: 'c', name: 'c.txt', size: 2 }] }, { id: 'pics', name: 'Pics', size: 3, children: [{ id: 'd', name: 'd.png', size: 3 }] }]
const COLS = [{ accessor: 'name', header: 'Name', cell: (r: any) => <span>{r.name} {r.id === 'docs' && <GlassMenu><GlassMenuTrigger asChild><button type="button">more</button></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => say('rename')}>Rename</GlassMenuItem></GlassMenuContent></GlassMenu>}</span> }, { accessor: 'size', header: 'Size', cell: (r: any) => <button type="button" onClick={() => say('size ' + r.id)}>{r.size} kB</button> }] as any
const Tree = () => <GlassTreeTable aria-label="Files" selectable columns={COLS} data={ROWS as any} defaultExpanded={['docs']} onSelectedChange={(v) => say('sel ' + v)} onExpandedChange={(v) => say('exp ' + v)} />
export const TreePage = () => <main className="w-[600px] p-4"><Tree /></main>
export const TreePop = () => <main className="p-4"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-[30rem]"><GlassPopoverTitle>Files</GlassPopoverTitle><Tree /></GlassPopoverContent></GlassPopover></main>
export const TreeDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Files</GlassDialogTitle><Tree /></GlassDialogContent></GlassDialog>

// ── contents
const T = ['one', 'two', 'three', 'four', 'five', 'six'], items = T.map((id) => ({ id, label: `Part ${id}` }))
const Text = ({ h = 460 }) => <article>{T.map((i) => <section key={i}><h2 id={i} className="scroll-mt-16 text-xl">Part {i}</h2><p style={{ height: h }}>Words <a href={'#x' + i}>link {i}</a></p></section>)}</article>
const Toc = (p: any) => <GlassTableOfContents items={q.has('found') ? undefined : items} variant={(q.get('v') ?? 'rail') as any} {...p} />
export const TocPage = () => <main className="p-4"><div className="flex gap-6"><div className="min-w-0 flex-1">{q.get('v') === 'pill' && <Toc />}<Text /></div>{q.get('v') !== 'pill' && <Toc className="w-40" />}</div></main>
export const TocBox = () => <main className="p-4"><div data-box="" className="h-[500px] overflow-y-auto"><div className="flex gap-6"><div className="min-w-0 flex-1">{q.get('v') === 'pill' && <Toc hash={false} />}<Text /></div>{q.get('v') !== 'pill' && <Toc hash={false} className="w-40" />}</div></div><p className="h-[900px]">below</p></main>
export const TocSheet = () => <main><GlassSheet defaultOpen side={(q.get('side') ?? 'bottom') as any}><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody><Toc hash={q.has('hash')} /><Text /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const TocDialog = () => <main><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><div data-box="" className="max-h-[400px] overflow-y-auto"><Toc hash={false} /><Text /></div></GlassDialogContent></GlassDialog></main>

// ── checklist
const Steps = ({ make, children }: { make: (finish: () => void) => ReactNode; children?: ReactNode }) => { const [done, set] = useState<string[]>(['a']); w.done = done
  return <main className="flex flex-col items-start gap-4 p-4"><GlassOnboardingChecklist title="Start" value={done} onValueChange={set} steps={[{ value: 'a', label: 'Account' }, { value: 'b', label: 'Friends', description: 'Better.', action: make(() => set((x) => [...new Set([...x, 'b'])])) }, { value: 'c', label: 'Trip', description: 'Two days.', action: <GlassSoftButton>New trip</GlassSoftButton> }]} />{children}<GlassButton>after</GlassButton></main> }
const Dlg = ({ finish, late }: any) => <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Friends</GlassDialogTitle><GlassSoftButton onClick={() => (late ? setTimeout(finish, 900) : finish())}>Send</GlassSoftButton><GlassDialogFooter><GlassDialogClose>Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
export const StDialog = () => <Steps make={(f) => <Dlg finish={f} />} />
export const StLate = () => <Steps make={(f) => <Dlg finish={f} late />} />
export const StPop = () => <Steps make={(f) => <GlassPopover><GlassPopoverTrigger>Invite</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Friends</GlassPopoverTitle><GlassSoftButton onClick={f}>Send</GlassSoftButton><GlassPopoverClose>Close it</GlassPopoverClose></GlassPopoverContent></GlassPopover>} />
export const StMenu = () => <Steps make={(f) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={f}>Send</GlassMenuItem></GlassMenuContent></GlassMenu>} />
export const StTip = () => <Steps make={(f) => <GlassTooltip><GlassTooltipTrigger asChild><GlassSoftButton onClick={f}>Invite</GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>By letter</GlassTooltipContent></GlassTooltip>} />
const Out = () => { const [o, set] = useState(false); w.openIt = () => set(true); return <Steps make={() => <GlassSoftButton onClick={() => set(true)}>Invite</GlassSoftButton>}><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Friends</GlassDialogTitle><GlassDialogClose>Close it</GlassDialogClose></GlassDialogContent></GlassDialog></Steps> }
export const StOut = Out

export const Slots = () => { const S = ['2026-10-19T07:00', '2026-10-19T12:15', '2026-10-19T18:30', '2026-10-20T09:00']; const [slots, set] = useState<any[]>(S); w.slots = set; const [v, setV] = useState<any>(null); w.v = v
  return <div className="grid w-[36rem] gap-4"><GlassInput aria-label="Before" /><GlassBookingSlots aria-label="Visit" today="2026-10-16" slots={slots} value={v} onValueChange={(x: any) => { say(x); setV(x) }} /><GlassInput aria-label="After" /></div> }
export const Top = () => <main className="p-4">{Array.from({ length: 80 }, (_, i) => <p key={i} className="py-3">Line {i}</p>)}<GlassBackToTop onClick={(e: any) => { if (w.halt) e.preventDefault(); say('top ' + scrollY) }} /></main>
