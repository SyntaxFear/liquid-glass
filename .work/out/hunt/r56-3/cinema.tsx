// The projection room of a few small cinemas: which house, tonight's films on the server's disk, the hall's lights and curtain, music before the film, a call to the box office, marks on the screen's plan.
import { useEffect, useRef, useState } from 'react'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarFooter, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogClose, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).heard ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d = 'M4 12h16M12 4v16' }: { d?: string }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const text = (w: string) => `data:text/plain,${encodeURIComponent(w)}`
const poster = (n: string, c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><path fill="${c}" d="M0 0h600v400H0z"/><text x="40" y="220" font-size="60" fill="#fff">${n}</text></svg>`)}`
function wav(sec: number, hz: number) { const r = 8000, n = sec * r, v = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, r, r, 0x80001, 0x64617461, n].forEach((w, i) => v.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128 + 20 * Math.sin((i * hz * 6.28) / r)); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
type Film = GlassQuickLookFile & { size: number; film: string }
const DISK: Record<string, Film[]> = {
  lux: [{ film: 'The Lighthouse Keeper', name: 'Lighthouse poster.svg', size: 182e9, src: poster('Lighthouse', '#24507a') }, { film: 'Nine Kinds of Rain', name: 'Rain notes.txt', size: 141e9, src: text('Reel change at 42 minutes.\nVolume 5.5, not 6.') }, { film: 'Short: Salt', name: 'Salt levels.csv', size: 12e9, src: text('Hall,Level\nOne,5.5\nTwo,6\n') }, { film: 'Trailers, January', name: 'Trailers.zip', size: 34e9, src: '' }],
  odeon: [{ film: 'Old Harbour', name: 'Harbour poster.svg', size: 96e9, src: poster('Old Harbour', '#7a3b24') }],
}
const HOUSES = [{ value: 'lux', name: 'Lux', detail: '2 halls' }, { value: 'odeon', name: 'Odeon on the Long Harbour Road', detail: '1 hall' }, { value: 'rex', name: 'Rex', detail: 'Closed for repairs' }]
const PAGES = [['disk', 'Films'], ['hall', 'Hall'], ['music', 'Music'], ['faults', 'Faults']] as const
export function App() {
  const [house, setHouse] = useState('lux'), [page, setPage] = useState<(typeof PAGES)[number][0]>('disk'), [films, setFilms] = useState<Film[] | null>(null)
  const [hall, setHall] = useState({ lamp: 0, house: 80, sound: 55, curtain: false, hvac: true }), [call, setCall] = useState<null | 'ring' | number>(null), [mute, setMute] = useState(false)
  const [songs, setSongs] = useState<{ id: string; title: string; artist?: string; src: string; duration?: number }[]>([]), [song, setSong] = useState<string | null>(null)
  const [draw, setDraw] = useState<GlassDrawing | null>(null), [faults, setFaults] = useState<{ what: string; d: GlassDrawing }[]>([]), [see, setSee] = useState<number | null>(null), [dark, setDark] = useState(false), [app, setApp] = useState('room')
  const audio = useRef<HTMLAudioElement>(null)
  useEffect(() => { setFilms(null); const t = setTimeout(() => setFilms(DISK[house] ?? []), 700); return () => clearTimeout(t) }, [house])
  useEffect(() => { const t = setTimeout(() => setSongs([{ id: 'a', title: 'Foyer waltz', artist: 'The Ushers', src: wav(6, 300), duration: 6 }, { id: 'b', title: 'Popcorn rag', src: wav(5, 400), duration: 5 }, { id: 'x', title: 'Lost tape', src: '/nothing.mp3' }, { id: 'c', title: 'Last seats', artist: 'The Ushers', src: wav(4, 500), duration: 4 }]), 500); return () => clearTimeout(t) }, [])
  const go = (p: any) => { setPage(p); say('page ' + p) }
  const remove = (f: Film) => { const was = films!; setFilms(was.filter((o) => o !== f)); toast(`${f.film} deleted`, { action: { label: 'Undo', onAction: () => setFilms(was) } }) }
  const start = () => { setHall((h) => ({ ...h, house: 0, curtain: true, lamp: 100 })); audio.current?.pause(); toast.success('The film runs') }
  const controls = (variant: 'panel' | 'bare') => (
    <GlassControlCenter aria-label="Hall" variant={variant}>
      <GlassControlGroup label="Machines"><GlassControlToggle label="Curtain" icon={<I d="M4 4v16M20 4v16M8 4v16M16 4v16" />} pressed={hall.curtain} onPressedChange={(curtain) => setHall((h) => ({ ...h, curtain }))} /><GlassControlToggle label="Air" icon={<I />} tone="green" pressed={hall.hvac} onPressedChange={(hvac) => setHall((h) => ({ ...h, hvac }))} /></GlassControlGroup>
      <GlassControlSlider label="House lights" tone="orange" icon={<I />} value={hall.house} onValueChange={(v) => setHall((h) => ({ ...h, house: v }))} onValueCommit={(v) => say('lights ' + v)} />
      <GlassControlSlider label="Sound" icon={<I d="M4 9v6h4l6 5V4L8 9z" />} value={hall.sound} onValueChange={(v) => { setHall((h) => ({ ...h, sound: v })); if (audio.current) audio.current.volume = v / 100 }} />
      <GlassControlToggle columns={2} label="Lamp" description={hall.lamp ? `${hall.lamp}%` : 'Cold'} icon={<I />} tone="orange" pressed={hall.lamp > 0} onPressedChange={(on) => setHall((h) => ({ ...h, lamp: on ? 100 : 0 }))} disabled={house === 'rex'} />
      <GlassControlButton columns={2} label="Start" description={hall.curtain ? 'Curtain open' : 'Curtain shut'} icon={<I d="M7 4l13 8-13 8z" />} onClick={start} />
      <GlassControlTile label="On now"><p className="truncate px-4 py-3 text-sm">{songs.find((s) => s.id === song)?.title ?? 'Silence'}</p></GlassControlTile>
    </GlassControlCenter>)
  return (
    <GlassSidebarProvider className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader><GlassWorkspaceSwitcher variant="plain" heading="Houses" label="House" workspaces={HOUSES} value={house} onAdd={() => toast('Ask the office')} addLabel="New house" onValueChange={async (v) => { say('house ' + v); await wait(900); if (v === 'rex') { toast.error('Rex does not answer'); throw new Error('no') } setHouse(v) }} /></GlassSidebarHeader>
        <GlassSidebarContent aria-label="Room"><GlassSidebarMenu>{PAGES.map(([v, n]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={page === v} onClick={() => go(v)}><I />{n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
        <GlassSidebarFooter><GlassSidebarMenuButton onClick={() => { setDark(!dark); document.documentElement.dataset.theme = dark ? 'light' : 'dark' }}><I />{dark ? 'Light' : 'Dark'}</GlassSidebarMenuButton></GlassSidebarFooter>
      </GlassSidebar>
      <main className="min-w-0 flex-1 p-4">
        <header className="mb-4 flex items-center gap-2"><GlassSidebarTrigger /><h1 className="min-w-0 flex-1 truncate text-xl font-semibold">{PAGES.find(([v]) => v === page)![1]}, {HOUSES.find((h) => h.value === house)!.name}</h1>
          <GlassPopover><GlassPopoverTrigger>{hall.house}%</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Hall</GlassPopoverTitle>{controls('bare')}</GlassPopoverContent></GlassPopover>
          <GlassAppSwitcher align="end" value={app} onValueChange={(v) => { say('app ' + v); setApp(v); if (v === 'box') setCall('ring') }} apps={[{ value: 'room', label: 'Projection', color: '#1e6ef4', icon: <I /> }, { value: 'box', label: 'Box office', color: '#c2410c', icon: <I /> }, { value: 'rota', label: 'Rota' }, { value: 'web', label: 'Programme', href: '#programme', target: '_blank' }, { value: 'old', label: 'Ledger', disabled: true }]} ><GlassSoftButton onClick={() => say('all')}>All apps</GlassSoftButton></GlassAppSwitcher></header>
        {page === 'disk' && <div className="flex max-w-xl flex-col gap-4">{films ? <><GlassPanel className="p-4"><GlassStorageMeter label="Film server" max={500e9} data={films.map((f) => ({ label: f.film, value: f.size }))} /></GlassPanel>
          <GlassQuickLook files={films} actions={(file: any) => <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${file.film}`} onClick={() => remove(file)}><Glyph name="trash" /></GlassSoftButton>}>
            <GlassItemGroup>{films.map((f, i) => <GlassItem key={f.film} asChild title={f.film} meta={formatFileSize(f.size, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup></GlassQuickLook>{!films.length && <p>No films here.</p>}</> : <p role="status">Reading the disk…</p>}</div>}
        {page === 'hall' && controls('panel')}
        <div hidden={page !== 'music'} className="max-w-md"><GlassPlaylist ref={audio} title="Before the film" tracks={songs} value={song} onValueChange={(v) => { say('song ' + v); setSong(v) }} trackActions={(t) => [{ label: 'Take off', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => setSongs((s) => s.filter((o) => o.id !== t.id)) }, { label: 'Play next', icon: <I />, disabled: t.id === song, onSelect: () => setSongs((s) => { const r = s.filter((o) => o.id !== t.id); r.splice(r.findIndex((o) => o.id === song) + 1, 0, s.find((o) => o.id === t.id)!); return r }) }]} /></div>
        {page === 'faults' && <div className="grid max-w-4xl gap-4 md:grid-cols-2"><GlassForm onSubmit={async (v: any) => { say('fault ' + v.what + ' ' + String(v.plan).slice(0, 22)); await wait(600); if (/smell/.test(v.what)) return { what: 'Call the fire office instead.' }; setFaults((f) => [...f, { what: v.what, d: draw! }]); setDraw(null) }}>
            <GlassField name="what"><GlassFieldLabel>What is wrong</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Say what.</GlassFieldError></GlassField>
            <GlassField name="plan"><GlassFieldLabel>Where on the screen</GlassFieldLabel><GlassDrawingCanvas required value={draw} onValueChange={(d) => { say('lines ' + (d?.strokes.length ?? 0)); setDraw(d) }}><svg viewBox="0 0 320 180" className="block w-full"><path fill="#dfe4ea" d="M0 0h320v180H0z" /><path fill="#fff" stroke="#888" d="M40 20h240v110H40z" /></svg></GlassDrawingCanvas><GlassFieldError match="valueMissing">Mark the place.</GlassFieldError></GlassField>
            <div className="flex items-center gap-3"><GlassFormMessage sent="Written down." /><GlassFormSubmit className="ms-auto">Report</GlassFormSubmit></div></GlassForm>
          <ul className="flex flex-col gap-2">{faults.map((f, i) => <li key={i}><GlassPanel className="flex items-center gap-3 p-3"><GlassDrawingCanvas readOnly aria-label={f.what} value={f.d} className="h-20 w-32" /><span className="min-w-0 flex-1">{f.what}</span><GlassSoftButton size="sm" onClick={() => setSee(i)}>See</GlassSoftButton></GlassPanel></li>)}</ul></div>}
      </main>
      <GlassDialog open={see !== null} onOpenChange={(o) => !o && setSee(null)}><GlassDialogContent><GlassDialogTitle>{faults[see ?? 0]?.what ?? 'Fault'}</GlassDialogTitle><GlassDrawingCanvas readOnly value={faults[see ?? 0]?.d ?? null} className="h-56" aria-label="Mark" /><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setFaults((f) => f.filter((_, i) => i !== see))}>Repaired</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog open={call !== null} onOpenChange={(o) => !o && setCall(null)}><GlassDialogContent><GlassDialogTitle>Box office</GlassDialogTitle><GlassDialogDescription>Ines, at the desk</GlassDialogDescription>
        {call === 'ring' ? <GlassCallControls key="r" size="xl" showLabels status="Calling you"><GlassCallAction kind="decline" onAction={() => { setCall(null); setApp('room') }} /><GlassCallAction kind="answer" onAction={async () => { await wait(700); setCall(Date.now()) }} /></GlassCallControls>
          : <GlassCallControls key="c" startedAt={call}><GlassCallControl kind="microphone" pressed={mute} onPressedChange={setMute} level={mute ? 0 : 0.5} shortcut="mod+d" /><GlassCallControl kind="speaker" /><GlassCallControl kind="hand" /><GlassCallAction kind="leave" onAction={async () => { await wait(500); say('left'); setCall(null); setApp('room') }} /></GlassCallControls>}</GlassDialogContent></GlassDialog>
      
      <GlassToaster />
    </GlassSidebarProvider>)
}
