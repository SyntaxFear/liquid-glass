import { useEffect, useState } from 'react'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const w = window as any
const PLACES = [['Tbilisi', 'Asia/Tbilisi'], ['Lisbon', 'Europe/Lisbon'], ['Tokyo', 'Asia/Tokyo']]
export const Call = () => {
  const [state, setState] = useState<'idle' | 'rings' | 'call' | 'over'>('idle'), [began, setBegan] = useState<number | null>(null)
  const [muted, setMuted] = useState(false), [cam, setCam] = useState(false), [share, setShare] = useState(false), [ask, setAsk] = useState(false), [level, setLevel] = useState(0)
  const [minutes, setMinutes] = useState(540), [news, setNews] = useToastNotifications(), [door, setDoor] = useState(['Tom', 'Aylin'])
  Object.assign(w, { muted, cam, share, state, ring: () => setState('rings') })
  useEffect(() => { if (state !== 'call') return; const t = setInterval(() => setLevel(muted ? 0 : Math.abs(Math.sin(Date.now() / 300))), 120); return () => clearInterval(t) }, [state, muted])
  useEffect(() => { const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === 'd') { e.preventDefault(); setMuted((m) => !m) } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const leave = () => { setState('over'); setBegan(null); setShare(false); toast('The call has ended', { description: 'With Nino' }) }
  if (state === 'call') return (
    <main className="relative isolate h-dvh overflow-hidden bg-[#a9c3c9]">
      <div aria-hidden className="absolute bottom-0 left-1/2 -z-10 size-96 -translate-x-1/2 translate-y-1/3 rounded-full bg-[#3d4f7c]" /><div aria-hidden className="absolute top-[24%] left-1/2 -z-10 size-44 -translate-x-1/2 rounded-full bg-[#eab28d]" />
      <div className="absolute inset-x-4 top-4 flex items-start justify-between"><GlassAnalogClock size="sm" label="Tokyo" timeZone="Asia/Tokyo" /><div className="flex gap-2"><GlassNotificationBell items={news} onItemsChange={setNews} />
        <GlassSheet side="right"><GlassSheetTrigger>Chat</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Chat</GlassSheetTitle><GlassSheetBody><GlassInput aria-label="Message" className="w-full" />{door.length > 0 && <GlassCardStack aria-label="At the door" className="mt-6">{door.map((n) => <div key={n} className="flex h-28 flex-col justify-between"><p>{n} wants to come in</p><GlassSoftButton size="lg" variant="solid" onClick={() => { setDoor((d) => d.filter((x) => x !== n)); toast(`${n} is in`) }}>Let {n} in</GlassSoftButton></div>)}</GlassCardStack>}</GlassSheetBody></GlassSheetContent></GlassSheet></div></div>
      <GlassCallControls startedAt={began} className="absolute inset-x-0 bottom-6 px-4">
        <GlassCallControl kind="microphone" autoFocus shortcut="mod+d" level={level} pressed={muted} onPressedChange={setMuted} />
        <GlassCallControl kind="camera" pressed={cam} onPressedChange={(v) => setTimeout(() => setCam(v), 150)} />
        <GlassCallControl kind="screen" pressed={share} onPressedChange={(v) => v ? setAsk(true) : setShare(false)} />
        <GlassCallControl kind="hand" /><GlassCallControl kind="captions" />
        <GlassCallAction kind="leave" onAction={leave} />
      </GlassCallControls>
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Share the screen?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setShare(true)}>Share</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster side="top" align="center" />
    </main>)
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 px-4 pb-16">
      <GlassPageHeader title="Calls" description="Nino is free at nine." actions={<GlassNotificationBell variant="plain" items={news} onItemsChange={setNews} />} />
      <GlassCard className="flex flex-col gap-6 p-5"><div className="grid grid-cols-3 justify-items-center gap-2">{PLACES.map(([label, timeZone]) => <GlassAnalogClock key={label} variant="bare" size="md" label={label} timeZone={timeZone} at={Date.UTC(2026, 11, 29) + minutes * 60000} />)}</div><RangeSlider label="Call" min={0} max={1435} step={5} value={minutes} onChange={setMinutes} format={(m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} UTC`} /></GlassCard>
      <section className="flex flex-col items-center gap-6"><GlassAvatar name="Nino Kapanadze" size="2xl" aria-hidden /><p className="text-xl font-semibold">Nino Kapanadze</p>
        {state === 'rings' ? <GlassCallControls key="r" showLabels size="xl" status="Is calling…"><GlassCallAction kind="decline" onAction={() => setState('over')} /><GlassCallAction kind="answer" onAction={() => new Promise<void>((d) => setTimeout(() => { setBegan(Date.now()); setState('call'); d() }, 500))} /></GlassCallControls>
          : <GlassButton size="lg" autoFocus={state === 'over'} onClick={() => setState('rings')}>{state === 'over' ? 'Call back' : 'Call Nino'}</GlassButton>}</section>
      <GlassToaster side="top" align="center" />
    </main>)
}
