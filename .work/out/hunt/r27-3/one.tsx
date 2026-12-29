import { useEffect, useRef, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'

const CITIES = [['Lisbon', 'Europe/Lisbon'], ['New York', 'America/New_York'], ['Kathmandu', 'Asia/Kathmandu'], ['Tokyo', 'Asia/Tokyo']] as const
export const Clocks = () => {
  const [zone, setZone] = useState('Europe/Lisbon')
  const [sec, setSec] = useState(false)
  const [at, setAt] = useState<string | undefined>()
  return <div className="flex flex-col gap-4">
    <div className="flex items-center gap-3"><GlassAnalogClock size="sm" timeZone="Asia/Tokyo" /><div><p>Tokyo</p><p>Nine hours ahead</p></div></div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{CITIES.map(([n, z]) => <GlassPanel key={z} className="p-4"><GlassAnalogClock label={n} timeZone={z} at="2026-10-16T09:07:30Z" seconds className="w-full" /></GlassPanel>)}</div>
    <div id="own" className="flex items-center gap-3"><GlassAnalogClock id="c" timeZone={zone} seconds={sec} at={at} /><button id="z" onClick={() => setZone('Asia/Kathmandu')}>zone</button><button id="s" onClick={() => setSec((s) => !s)}>sec</button><button id="a" onClick={() => setAt('2026-10-16T23:59:59Z')}>at</button><button id="n" onClick={() => setAt(undefined)}>now</button></div>
  </div>
}
export const Welcome = () => {
  const [done, setDone] = useState<string[]>(['home'])
  const [open, setOpen] = useState(false)
  const mark = (s: string) => setDone((d) => [...d, s])
  return <GlassOnboardingChecklist title="Get ready to travel" doneTitle="All set" value={done} onValueChange={setDone} onDismiss={() => {}} steps={[
    { value: 'home', label: 'Say where you start', description: 'So that we know your station.' },
    { value: 'friends', label: 'Bring your friends', description: 'They see the plan and can add to it.', action:
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassDialogTrigger>
        <GlassDialogContent><GlassDialogTitle>Invite</GlassDialogTitle><GlassInput aria-label="Mail" defaultValue="a@b.ge" /><GlassSoftButton id="send" onClick={() => { mark('friends'); setOpen(false) }}>Send</GlassSoftButton></GlassDialogContent></GlassDialog> },
    { value: 'bag', label: 'Pack a bag', description: 'We have a list.', action: <><GlassSoftButton onClick={() => mark('bag')}>I have</GlassSoftButton><GlassSoftButton variant="bare" onClick={() => mark('bag')}>Skip</GlassSoftButton></> },
    { value: 'pay', label: 'Pay' },
  ]} />
}
export const WelcomeLoads = () => {
  const [done, setDone] = useState<string[]>()
  const [steps, setSteps] = useState<any[]>([])
  useEffect(() => { const a = setTimeout(() => setSteps(['a', 'b', 'c'].map((v) => ({ value: v, label: 'Step ' + v, description: 'About ' + v }))), 300); const b = setTimeout(() => setDone(['a', 'b']), 700); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  return <GlassOnboardingChecklist title="Loads" value={done ?? []} onValueChange={setDone} steps={steps} />
}
export const Call = () => {
  const [log, setLog] = useState<string[]>([]), [muted, setMuted] = useState(false), [level, setLevel] = useState(0), [hold, setHold] = useState(false)
  const [began] = useState(() => new Date(Date.now() - 3599_000))
  useEffect(() => { const t = setInterval(() => setLevel(Math.random()), 100); return () => clearInterval(t) }, [])
  return <div className="relative h-80 overflow-hidden rounded-3xl bg-[#234]"><GlassCallControls startedAt={began} status={hold ? 'On hold' : undefined} className="absolute inset-x-0 bottom-6">
    <GlassCallControl kind="microphone" pressed={muted} onPressedChange={setMuted} level={level} shortcut="mod+d" />
    <GlassCallControl kind="camera" />
    <GlassCallControl kind="screen" disabled />
    <GlassCallControl kind="captions" />
    <GlassCallControl label="Hold" icon={<b>H</b>} pressed={hold} onPressedChange={setHold} />
    <GlassCallAction kind="leave" onAction={() => { setLog((l) => [...l, 'leave']); return new Promise((_, no) => setTimeout(() => no(new Error('x')), 600)) }} onActionError={() => setLog((l) => [...l, 'error'])} />
  </GlassCallControls><output className="text-white">{log.join()}</output></div>
}
const COLS = ['Name', 'City', 'Country', 'Total', 'Tax', 'Due', 'Paid', 'Status', 'Owner', 'Note'].map((l) => ({ value: l.toLowerCase(), label: l }))
export const Columns = () => {
  const [v, setV] = useState<string[]>(['name']), [saved, setSaved] = useState('')
  return <form id="f" onSubmit={(e) => { e.preventDefault(); setSaved(new FormData(e.currentTarget).getAll('cols').join()) }} className="flex max-w-xl flex-col gap-3">
    <GlassTransferList name="cols" aria-label="Columns" options={COLS} value={v} onValueChange={setV} filterable />
    <div className="flex gap-2"><GlassButton type="submit">Save</GlassButton><GlassSelect aria-label="S" options={COLS} defaultValue="name" /></div><output id="v">{v.join()}</output><output id="saved">{saved}</output></form>
}
export const InDialog = () => <GlassDialog><GlassDialogTrigger>Columns</GlassDialogTrigger><GlassDialogContent className="max-w-xl"><GlassDialogTitle>Columns</GlassDialogTitle><GlassTransferList aria-label="Columns" options={COLS} defaultValue={['name']} filterable className="h-80" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
export const Beside = () => <div className="grid max-w-2xl gap-6"><GlassTransferList aria-label="T" options={COLS} defaultValue={['name']} /><GlassListbox aria-label="L" multiple options={COLS} className="h-60 w-60" /><GlassTransferList aria-label="off" disabled options={COLS} defaultValue={['name']} /></div>
