import { useEffect, useMemo, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const MAP = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700"><rect width="1200" height="700" fill="#bfe3c8"/><path d="M120 560C300 120 620 90 820 250S1100 600 760 610 300 640 120 560z" fill="none" stroke="#fff" stroke-width="26"/><circle cx="560" cy="380" r="120" fill="#7cc0e8"/></svg>')}`
const POSTS = [{ id: 's', name: 'Start', x: 10, y: 80, text: 'Numbers from eight.' }, { id: 'w', name: 'Water', x: 52, y: 22, text: 'Water and bananas.' }, { id: 'f', name: 'Finish', x: 64, y: 87, text: 'Soup for everyone.' }]
const RUN = [['a', 'Ana Beridze', 1840], ['b', 'Ben Okafor', 1320], ['c', 'Chiara Conti', 1320], ['d', 'Dai Evans', 910], ['e', 'Elif Yıldız', 640], ['f', 'Frøya Nilsen', 300]].map(([id, name, score]: any) => ({ id, name, score }))
const REASONS: [string, number][] = [['my mother', 9], ['the clinic', 14], ['fresh air', 7], ['Lena', 4], ['cake', 11], ['friends', 12], ['a bet', 2]]
let failSign = 1, failMonth = 1, failStop = 1
const GOAL = 9000
export function Run() {
  const [tab, setTab] = useState('run'), [all, setAll] = useState<any[] | null>(null), [me, setMe] = useState<any>(null), [sign, setSign] = useState(false), [give, setGive] = useState<any>(null), [slots, setSlots] = useState<string[]>([]), [loading, setLoading] = useState(false), [slot, setSlot] = useState<string | null>(null), [words, setWords] = useState(REASONS), [active, setActive] = useState<number | null>(null), [began, setBegan] = useState<number | null>(null), [over, setOver] = useState(false), [dark, setDark] = useState(false), [post, setPost] = useState<string | null>(null), [quiet, setQuiet] = useState(false)
  const [notes, setNotes] = useState<any[]>([{ id: '1', author: 'Organisers', badge: 'Team', time: new Date(Date.now() - 5e6), body: 'Dogs may come. They do not count as runners.', likes: 12 }])
  useEffect(() => { const t = setTimeout(() => setAll(RUN), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const load = async (m: string) => { log('month', m); setLoading(true); await wait(700); if (m.endsWith('-11') && failMonth-- > 0) { setLoading(false); toast.error('Could not load the times'); return } setSlots((a) => [...new Set([...a, ...[`${m}-05T08:00`, `${m}-05T08:20`, `${m}-06T17:40`, `${m}-20T12:00`]])]); setLoading(false) }
  useEffect(() => { void load('2026-10') }, [])
  const items = useMemo(() => [...(all ?? []), ...(me ? [{ ...me, me: true }] : [])], [all, me]), total = items.reduce((a, r) => a + (r.score ?? 0), 0), reached = total >= GOAL
  return <div className="min-h-screen bg-[#e2f0e4] pb-36 text-neutral-900 dark:bg-[#14201a] dark:text-white">
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={(v) => { setTab(v); scrollTo(0, 0) }} items={[{ value: 'run', label: 'Run', icon: <Glyph name="play" /> }, { value: 'way', label: 'Way', icon: <Glyph name="search" /> }, { value: 'why', label: 'Why', icon: <Glyph name="pencil" /> }, { value: 'day', label: 'The day', icon: <Glyph name="clock" /> }]} className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2">
      <GlassTabBarPanel value="run"><main className="mx-auto grid max-w-2xl grid-cols-1 gap-6 px-4">
        <GlassPageHeader title="Run for the clinic" description={me ? `${me.name}, your number is ready.` : 'Ten kilometres, 15 November.'} actions={<><GlassSoftButton size="lg" onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassSoftButton><GlassSoftButton size="lg" tone="blue" onClick={() => setSign(true)}>{me ? 'Change' : 'Sign up'}</GlassSoftButton></>} />
        <GlassConfetti active={reached} className="block w-full" onEnd={() => log('paper down')}><GlassCard className="p-5"><GlassStorageMeter label="Collected" max={GOAL} className="max-w-none" format={(v) => `€${Math.round(v).toLocaleString('en')}`} freeLabel="To go" data={items.map((r) => ({ label: r.name, value: r.score ?? 0 }))} /></GlassCard></GlassConfetti>
        <GlassLeaderboard aria-label="Who collected most" podium max={4} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} items={items.map((r) => ({ ...r, onSelect: () => setGive(r) }))} labels={{ empty: 'Loading the runners' }} />
        {me && <GlassHoldButton pendingLabel="Withdrawing" successLabel="Withdrawn" errorLabel="Not withdrawn" onConfirm={async () => { await wait(600); if (failStop-- > 0) throw new Error(); const was = me; setMe(null); toast('You are out', { action: { label: 'Undo', onAction: () => setMe(was) } }) }}>Hold to withdraw</GlassHoldButton>}
      </main></GlassTabBarPanel>
      <GlassTabBarPanel value="way"><main className="mx-auto grid max-w-2xl grid-cols-1 gap-6 px-4"><GlassPageHeader title="The way" back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setTab('run')}>Run</button></GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" onClick={() => setPost('f')}>Where is the soup?</GlassSoftButton>} />
        <GlassHotspots aria-label="Posts on the way"><img src={MAP} width={1200} height={700} alt="The way round the lake" className="h-auto w-full rounded-3xl" />{POSTS.map((h, i) => <GlassHotspot key={h.id} x={h.x} y={h.y} label={h.name} mark={i + 1} open={post === h.id} onOpenChange={(o) => setPost((n) => (o ? h.id : n === h.id ? null : n))}><GlassPopoverTitle>{h.name}</GlassPopoverTitle><GlassPopoverDescription>{h.text}</GlassPopoverDescription><GlassPopoverClose onClick={() => setTab('day')}>When?</GlassPopoverClose></GlassHotspot>)}</GlassHotspots>
        <p>Nine bends and one hill.</p></main></GlassTabBarPanel>
      <GlassTabBarPanel value="why"><main className="mx-auto grid max-w-2xl grid-cols-1 gap-6 px-4"><GlassPageHeader title="Why we run" />
        <GlassWordCloud aria-label="Reasons" active={active} onActiveChange={setActive} data={words.map(([label, value]) => ({ label, value }))} /><p role="note">{active === null ? 'Point at a word.' : `${words[active][1]} run for ${words[active][0]}.`} <GlassSoftButton size="sm" disabled={active === null} onClick={() => active !== null && setWords((a) => a.map((w, i) => (i === active ? [w[0], w[1] + 1] : w)))}>Me too</GlassSoftButton></p>
        <GlassCommentThread aria-label="Talk" lines={2} comments={toCommentTree(notes)} onSend={async (body, to) => { await wait(300); const w = body.trim().toLowerCase(); setNotes((a) => [...a, { id: 'n' + a.length, parentId: to?.id, author: 'You', mine: true, time: new Date(), body }]); setWords((a) => (a.some((x) => x[0] === w) ? a.map((x) => (x[0] === w ? [w, x[1] + 1] : x)) : [...a, [w, 3]])) }} onLike={(c, on) => setNotes((a) => a.map((n) => (n.id === c.id ? { ...n, liked: on, likes: (n.likes ?? 0) + (on ? 1 : -1) } : n)))} onRemove={(c) => setNotes((a) => a.filter((n) => n.id !== c.id))} /></main></GlassTabBarPanel>
      <GlassTabBarPanel value="day"><main className="mx-auto grid max-w-2xl grid-cols-1 justify-items-center gap-6 px-4"><GlassPageHeader title="The day" description="Start at nine in Tbilisi." className="w-full" />
        <div className="flex gap-8"><GlassAnalogClock size="md" label="Tbilisi" timeZone="Asia/Tbilisi" at={began ?? '2026-11-15T05:00Z'} /><GlassAnalogClock size="md" label="Here" seconds={!quiet} /></div><Switch label="Quiet clock" checked={quiet} onChange={setQuiet} />
        {began ? <GlassHoldButton key="stop" tone="red" duration={900} resetAfter={1500} onConfirm={() => { setBegan(null); setOver(true) }}>Hold to stop the run</GlassHoldButton> : <GlassHoldButton key="go" tone="green" successLabel="Go" onConfirm={async () => { await wait(250); setBegan(Date.now()); setOver(false) }}>Hold to start the run</GlassHoldButton>}
        {over && <p role="status">The run is over.</p>}</main></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet open={sign} onOpenChange={setSign}><GlassSheetContent><GlassSheetTitle>{me ? 'Change' : 'Sign up'}</GlassSheetTitle><GlassForm className="grid gap-4" onSubmit={async (v: any) => { log('sign', v); await wait(600); if (failSign-- > 0) return { name: 'There is a runner of this name.' }; setMe({ id: 'me', name: v.name, country: v.country, slot: v.slot, score: +v.goal || null, description: v.slot?.slice(0, 10) }); setSign(false); toast.success('You are in') }}><GlassSheetBody className="grid gap-4">
      <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" defaultValue={me?.name} /><GlassFieldError match="valueMissing">Who runs?</GlassFieldError><GlassFieldError match="customError" /></GlassField>
      <GlassField name="country"><GlassFieldLabel>Where from</GlassFieldLabel><GlassCountryPicker required className="w-full" defaultValue={me?.country} suggested={['GE', 'AM']} /><GlassFieldError match="valueMissing">Which country?</GlassFieldError></GlassField>
      <GlassField name="goal"><GlassFieldLabel>You promise</GlassFieldLabel><GlassInput inputMode="numeric" className="w-full" defaultValue={me?.score} /></GlassField>
      <GlassField name="slot"><GlassFieldLabel>Fetch your number</GlassFieldLabel><GlassBookingSlots variant="plain" required className="w-full" today="2026-10-01" min="2026-10-01" max="2026-12-31" slots={slots} loading={loading} value={slot} onValueChange={setSlot} onMonthChange={load}>In the town hall, Tbilisi time.</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
    </GlassSheetBody><GlassSheetFooter><GlassFormMessage /><GlassFormSubmit>{me ? 'Save' : 'Sign up'}</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!give} onOpenChange={(o) => !o && setGive(null)}><GlassDialogContent><GlassDialogTitle>{give?.name}</GlassDialogTitle><GlassDialogDescription>Give €500 to this run?</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose><GlassDialogClose variant="solid" onClick={(e) => { void throwConfetti(e.currentTarget, { count: 30 }); const id = give.id; if (id === 'me') setMe((m: any) => ({ ...m, score: (m.score ?? 0) + 500 })); else setAll((a) => a!.map((r) => (r.id === id ? { ...r, score: r.score + 500, change: 1 } : r))) }}>Give</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassBackToTop after={200} className="bottom-28" /><GlassToaster side="top" />
  </div>
}
