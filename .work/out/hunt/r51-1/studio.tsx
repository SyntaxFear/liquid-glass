import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, InboxIcon, Settings01Icon } from '@hugeicons/core-free-icons'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassForm, GlassFormSubmit, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const W: any = window
const log = (...a: any[]) => (W.heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const TABS = [{ value: 'live', label: 'Live', icon: <HugeiconsIcon icon={InboxIcon} /> }, { value: 'plan', label: 'Plan', icon: <HugeiconsIcon icon={Calendar03Icon} /> }, { value: 'set', label: 'Setup', icon: <HugeiconsIcon icon={Settings01Icon} /> }]
const LAST: Record<string, number> = { Feb: 28, Apr: 30 }
export function Studio() {
  const [tab, setTab] = useState('live')
  const view = useRef<HTMLDivElement>(null), dot = useRef<HTMLSpanElement>(null), at = useRef({ x: 0, y: 0 })
  const [lock, setLock] = useState(false), [ask, setAsk] = useState(false), [slow, setSlow] = useState(false), [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [zone, setZone] = useState<string | null>('Asia/Tokyo')
  const [hour, setHour] = useState<any>(9), [min, setMin] = useState<any>(0), [month, setMonth] = useState<any>('Jan'), [day, setDay] = useState<any>(31)
  const [clips, setClips] = useState([{ label: 'Gate', value: 31e9 }, { label: 'Yard', value: 22e9 }, { label: 'Roof', value: 5e9 }])
  const [code, setCode] = useState('pan 20\nwait 2\npan -20'), [ran, setRan] = useState(0), [terms, setTerms] = useState(false), [shots, setShots] = useState<string[]>([])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const move = ({ x, y }: { x: number; y: number }, s: number) => { if (!view.current || !dot.current) return; W.moves = (W.moves ?? 0) + 1; const k = slow ? 60 : 200; at.current = { x: Math.max(-140, Math.min(140, at.current.x + x * k * s)), y: Math.max(-70, Math.min(70, at.current.y - y * k * s)) }; dot.current.style.translate = `${at.current.x}px ${at.current.y}px`; W.at = at.current }
  return (
    <div className="min-h-screen bg-white pb-32 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassTabBar aria-label="Studio" value={tab} onValueChange={(v: any) => setTab(v)} items={TABS} className="fixed bottom-6 left-1/2 z-10 -translate-x-1/2">
        <GlassTabBarPanel value="live"><div className="mx-auto grid max-w-md justify-items-center gap-5 p-4">
          <div ref={view} className="relative grid h-48 w-full place-items-center overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0f766e,#0a5fd6)]"><span ref={dot} className="size-8 rounded-full border-4 border-white" /><GlassCard className="absolute top-3 left-3 w-36 p-3"><GlassFlipClock className="w-full" seconds timeZone={zone ?? undefined} label={zone?.split('/')[1]} /></GlassCard></div>
          <GlassJoystick label="Camera" disabled={lock} onValueChange={(v) => { if (!v.x && !v.y) log('stop') }} onHold={move} />
          <div className="flex flex-wrap items-center justify-center gap-4"><Switch label="Slow" checked={slow} onChange={setSlow} /><Switch label="Lock" checked={lock} onChange={setLock} /><Switch label="Dark" checked={dark} onChange={setDark} /></div>
          <GlassSoftButton onClick={async () => { await wait(300); setClips((c) => c.map((x) => x.label === 'Gate' ? { ...x, value: x.value + 4e9 } : x)); toast('Shot kept', { action: { label: 'Undo', onAction: () => setClips((c) => c.map((x) => x.label === 'Gate' ? { ...x, value: x.value - 4e9 } : x)) } }) }}>Take a shot</GlassSoftButton>
          <GlassStorageMeter label="Card" size="sm" max={64e9} data={clips} /><GlassSoftButton onClick={() => setAsk(true)}>Empty the card</GlassSoftButton>
        </div></GlassTabBarPanel>
        <GlassTabBarPanel value="plan"><div className="mx-auto grid max-w-md gap-5 p-4"><h1 className="text-xl font-semibold">Next shot</h1>
          <GlassWheelPicker aria-label="When" className="w-full">
            <GlassWheel aria-label="Month" options={['Jan', 'Feb', 'Mar', 'Apr']} value={month} onValueChange={(m: any) => { log('month', m); setMonth(m); const most = LAST[m] ?? 31; if (day > most) setDay(most) }} />
            <GlassWheel aria-label="Day" options={Array.from({ length: LAST[month] ?? 31 }, (_, i) => i + 1)} value={day} onValueChange={(d: any) => { log('day', d); setDay(d) }} />
            <GlassWheel aria-label="Hour" loop options={Array.from({ length: 24 }, (_, i) => i)} value={hour} onValueChange={(h: any) => { log('hour', h); setHour(h) }} />
            <GlassWheel aria-label="Minute" loop options={[0, 15, 30, 45].map((v) => ({ value: v, label: String(v).padStart(2, '0') }))} value={min} onValueChange={(v: any) => { log('min', v); setMin(v) }} />
          </GlassWheelPicker>
          <p data-say>{month} {day}, {hour}:{String(min).padStart(2, '0')}</p>
          <GlassSoftButton onClick={(e) => { setShots((s) => [...s, `${month} ${day}, ${hour}:${String(min).padStart(2, '0')}`]); void throwConfetti(e.currentTarget as any) }}>Plan it</GlassSoftButton>
          <ul>{shots.map((s, i) => <li key={i} className="flex justify-between py-1">{s}<GlassSoftButton size="sm" onClick={() => setShots((a) => a.filter((_, n) => n !== i))}>Remove</GlassSoftButton></li>)}</ul>
          <GlassCodeEditor title="script" rows={3} maxRows={6} value={code} onValueChange={setCode} problems={code.split('\n').flatMap((l, i) => (l && !/^(pan|wait) -?\d+$/.test(l) ? [{ line: i + 1, message: 'pan or wait, and a number.' }] : []))} />
          <GlassSoftButton onClick={() => setRan((n) => n + 1)}>Run {ran || ''}</GlassSoftButton>
        </div></GlassTabBarPanel>
        <GlassTabBarPanel value="set"><div className="mx-auto grid max-w-md gap-5 p-4"><h1 className="text-xl font-semibold">Setup</h1>
          <GlassSelect label="Where the camera is" value={zone} onValueChange={setZone} options={['Asia/Tokyo', 'Europe/Lisbon', 'America/New_York'].map((v) => ({ value: v, label: v.split('/')[1].replace('_', ' ') }))} />
          <GlassForm onSubmit={async (v: any) => { log('sent', v); await wait(400) }}><GlassField name="until"><GlassFieldLabel>Kept until</GlassFieldLabel><GlassMonthPicker required className="w-full" min="2026-12" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
            <GlassField name="how"><GlassFieldLabel>Quality</GlassFieldLabel><GlassWheelPicker className="w-full" options={['Low', 'Good', 'Best']} defaultValue={null} required /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
            <GlassField name="script"><GlassFieldLabel>Start script</GlassFieldLabel><GlassCodeEditor rows={3} required /><GlassFieldError match="valueMissing">Write one.</GlassFieldError></GlassField>
            <GlassFormMessage sent="Saved." /><div className="flex justify-between"><GlassSoftButton type="reset">Start over</GlassSoftButton><GlassFormSubmit>Save</GlassFormSubmit></div></GlassForm>
          <GlassSoftButton onClick={() => setTerms(true)}>The terms</GlassSoftButton>
        </div></GlassTabBarPanel>
      </GlassTabBar>
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Empty the card?</GlassDialogTitle><GlassDialogDescription>All shots go.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = clips; setClips([]); toast('Card is empty', { action: { label: 'Undo', onAction: () => setClips(was) } }) }}>Empty</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet open={terms} onOpenChange={setTerms}><GlassSheetContent className="h-[80vh]"><GlassSheetTitle>The terms</GlassSheetTitle><GlassScrollProgress className="absolute" /><GlassSheetBody>{Array.from({ length: 20 }, (_, i) => <p key={i} className="mb-3">{i + 1}. The camera looks where you point it, and keeps what it sees until the month you chose.</p>)}</GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">I agree</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassToaster /><GlassConfetti active={false} />
    </div>
  )
}
