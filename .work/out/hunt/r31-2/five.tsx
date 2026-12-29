import { useEffect, useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const I = ({ c = 'M4 12h16' }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5"><path d={c} /></svg>
// A school's portal: its apps change with who is signed in; the chosen one draws the page.
const APPS = ['Timetable', 'Marks', 'Library', 'Canteen', 'Parents’ evening', 'Transport', 'Clubs', 'Photos', 'Lost and found', 'Payments', 'Messages', 'Homework', 'Sports day', 'Choir'].map((label, i) => ({ value: 'a' + i, label, icon: i % 3 ? <I /> : undefined, color: ['#1e6ef4', '#168529', '#b45309'][i % 3] }))
export const Portal = () => {
  const [app, setApp] = useState('a0'), [teacher, setT] = useState(false)
  return <div style={{ minHeight: 1500 }}><header className="flex items-center gap-3"><GlassAppSwitcher apps={teacher ? APPS : APPS.slice(0, 5)} value={app} onValueChange={setApp}><GlassSoftButton onClick={() => setT(!teacher)}>Everything</GlassSoftButton></GlassAppSwitcher><b>{APPS.find((a) => a.value === app)?.label}</b></header></div>
}
// A clinic's front desk: news of a server, asked for again every second; one is put back with Undo.
let server = Array.from({ length: 6 }, (_, i) => ({ id: 'n' + i, title: ['Mr Osei is here', 'Lab results', 'Room 3 is free'][i % 3]! + ' ' + i, description: 'Desk ' + i, group: i % 2 ? 'Lab' : 'Front desk', time: new Date(Date.now() - i * 60e3).toISOString(), read: i > 3 }))
export const Desk = () => {
  const [news, setNews] = useState<any[]>(server), [log, setLog] = useState('')
  useEffect(() => { let n = 0; const t = setInterval(() => { if (n++ === 2) server = [{ id: 'new', title: 'Ambulance', description: 'Two minutes', group: 'Front desk', time: new Date().toISOString(), read: false }, ...server]; setNews(server.map((x) => ({ ...x, onSelect: () => setLog((l) => l + x.id + ' ') }))) }, 800); return () => clearInterval(t) }, [])
  return <div className="flex justify-end"><GlassNotificationBell items={news} onItemsChange={(next) => { const was = server; server = next as any; setNews(next as any); if (next.length < was.length) toast('Cleared', { action: { label: 'Undo', onAction: () => { server = was; setNews(was) } } }) }} /><GlassToaster side="bottom" /><output data-out="">{log}</output></div>
}
export const Kept = () => { const [n, setN] = useToastNotifications(); return <div className="flex gap-3"><GlassButton onClick={() => toast.error('Not saved', { description: 'Try again' })}>Fail</GlassButton><GlassButton onClick={() => { toast.promise(new Promise((r) => setTimeout(r, 500)), { loading: 'Sending', success: 'Sent', error: 'No' } as any) }}>Send</GlassButton><GlassNotificationBell items={n} onItemsChange={setN} /><GlassToaster /></div> }
// A sales team's screen: this week or this month, sales or returns, and points that go up live.
const team = ['Ana Beridze', 'Kwame Mensah', 'Mei Chen', 'Lucía Ortega', 'Jonas Weber', 'Priya Raman', 'Tom'].map((name, i) => ({ id: name, name, w: [12, 40, 31, 8, 31, 5, 0][i]!, m: [120, 90, 131, 180, 31, 77, 3][i]!, me: name === 'Priya Raman' }))
export const Team = () => {
  const [by, setBy] = useState<'w' | 'm'>('w'), [t, setT] = useState(team), [low, setLow] = useState(false)
  return <div className="max-w-md"><GlassTabs aria-label="Time" value={by} onValueChange={(v: any) => setBy(v)} options={[{ value: 'w', label: 'Week' }, { value: 'm', label: 'Month' }]} /><GlassButton onClick={() => setLow(!low)}>Turn</GlassButton><GlassButton onClick={() => setT((x) => x.map((p) => (p.me ? { ...p, w: p.w + 30 } : p)))}>Sell</GlassButton>
    <GlassLeaderboard className="mt-4" aria-label="Sales" podium max={5} goodWhen={low ? 'down' : 'up'} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} items={t.map((p) => ({ id: p.id, name: p.name, score: p[by], me: p.me, change: p.w % 3 - 1, onSelect: () => {} }))} /></div>
}
// A kiosk that goes away by itself while somebody writes; with a code; with a dialog open.
export const Kiosk = () => {
  const [locked, setLocked] = useState(false), [note, setNote] = useState(''), [n, setN] = useState(0)
  useEffect(() => { if (!n) return; const t = setTimeout(() => setLocked(true), 500); return () => clearTimeout(t) }, [n])
  const body = <><GlassTextarea aria-label="Note" value={note} onValueChange={setNote} /><GlassButton onClick={() => setN(n + 1)}>Leave it</GlassButton></>
  return <div style={{ minHeight: 2000, paddingTop: 700 }}>{body}<GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New patient</GlassDialogTitle><GlassInput aria-label="Name" /><GlassButton onClick={() => setN(n + 1)}>Leave this</GlassButton></GlassDialogContent></GlassDialog>
    <GlassLockScreen locked={locked} onLockedChange={setLocked} check={(c) => new Promise((r) => setTimeout(() => r(c === '2468'), 300))}><p>Two people came by</p></GlassLockScreen></div>
}
export const Photo = () => { const [locked, setLocked] = useState(true); return <div><p>Behind</p><GlassButton onClick={() => setLocked(true)}>Lock</GlassButton><GlassLockScreen locked={locked} onLockedChange={setLocked} wallpaper={<div className="size-full" style={{ background: 'linear-gradient(#f6b38b,#2f6f8f)' }} />} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch"><I /></GlassButton>} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Camera"><I /></GlassButton>} /></div> }
// A hotel room's tablet and phone: lights answered by the house after a while, one that refuses; a scene that sets all.
export const Room = () => {
  const [on, setOn] = useState<any>({ lamp: true, fan: false }), [v, setV] = useState<any>({ lamp: 60, sound: 30 }), [log, setLog] = useState<string[]>([])
  const late = (k: string) => (next: boolean) => { setTimeout(() => setOn((o: any) => ({ ...o, [k]: next })), 200) }
  const pane = <GlassControlCenter variant="bare" aria-label="Room"><GlassControlGroup label="Things"><GlassControlToggle label="Lamp" icon={<I />} pressed={on.lamp} onPressedChange={late('lamp')} /><GlassControlToggle label="Fan" icon={<I />} pressed={on.fan} onPressedChange={late('fan')} /><GlassControlToggle label="Safe" icon={<I />} pressed={false} onPressedChange={() => {}} /></GlassControlGroup><GlassControlSlider label="Light" icon={<I />} value={v.lamp} onValueChange={(x) => setV((o: any) => ({ ...o, lamp: x }))} onValueCommit={(x) => setLog((l) => [...l, 'light ' + x])} /><GlassControlSlider label="Sound" icon={<I />} value={v.sound} onValueChange={(x) => setV((o: any) => ({ ...o, sound: x }))} /><GlassControlButton columns={2} label="Good night" icon={<I />} onClick={() => { setOn({ lamp: false, fan: false }); setV({ lamp: 0, sound: 0 }) }} /><GlassControlTile label="Playing"><p>Nocturne</p></GlassControlTile></GlassControlCenter>
  return <GlassSheet><GlassSheetTrigger>Room 12</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Room 12</GlassSheetTitle>{pane}<output data-out="">{JSON.stringify({ on, v, log })}</output></GlassSheetContent></GlassSheet>
}
export const Lang = () => { const [q, s] = useState('en'); return <GlassLanguageSwitcher languages={['en', 'de', 'fr', 'es', 'et'].map((value) => ({ value, href: '#/' + value }))} onValueChange={s} aria-label={'Language ' + (q ? '' : '')} /> }
