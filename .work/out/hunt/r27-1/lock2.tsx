import { useEffect, useRef, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const w = () => window as any
/** A dashboard whose tiles come from the server and are taken away. */
export function Board() {
  const [tiles, setTiles] = useState<string[]>([])
  const [cols, setCols] = useState<'2' | '3' | '4'>('4')
  useEffect(() => { const t = setTimeout(() => setTiles(['Trips', 'Guests', 'Bookings', 'Rating', 'Notes', 'Weather', 'Team']), 300); return () => clearTimeout(t) }, [])
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3"><GlassTabs aria-label="Columns" options={[{ value: '2', label: '2' }, { value: '3', label: '3' }, { value: '4', label: '4' }]} value={cols} onValueChange={setCols} /><GlassButton size="sm" onClick={() => setTiles((t) => t.slice(1))}>Hide the first</GlassButton></div>
      <GlassBentoGrid columns={Number(cols) as 2 | 3 | 4}>
        {tiles.map((t, i) => <GlassBentoTile key={t} across={i % 4 === 0 ? 2 : 1} down={i === 0 ? 2 : 1} title={<h3>{t}</h3>} description={i % 2 ? 'The last twelve weeks, with all who came' : undefined} media={i === 0 ? <div className="absolute inset-0 bg-[#24506e]" /> : undefined}>{t === 'Bookings' ? <GlassSparkline aria-label="Bookings" data={[1, 4, 2, 6]} className="h-12 w-full" /> : t === 'Notes' ? <GlassInput aria-label="Note" className="w-full" /> : t === 'Team' ? <GlassButton size="sm">Invite</GlassButton> : undefined}</GlassBentoTile>)}
      </GlassBentoGrid>
    </div>
  )
}
const ME = { a: { name: 'Ana Beridze', email: 'ana@example.com' }, b: { name: 'Ana at work', email: 'ana.beridze@longcompanyname.example.com' } }
/** The header of an app: beside a Menu, with accounts, a dialog from an item, signing out and in. */
export function Header() {
  const [at, setAt] = useState<'a' | 'b' | null>('a')
  const [dlg, setDlg] = useState(false)
  return (
    <div>
      <header className="flex items-center justify-between gap-3"><h1 className="font-semibold">Trips</h1><div className="flex min-w-0 items-center gap-2">
        <GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Print</GlassMenuItem></GlassMenuContent></GlassMenu>
        <GlassUserMenu details user={at && ME[at]}>
          {at ? <><GlassUserMenuAccounts value={at} onValueChange={(v) => setAt(v as 'a')} accounts={[{ value: 'a', ...ME.a }, { value: 'b', ...ME.b }]} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => setDlg(true)}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => setAt(null)}>Sign out</GlassMenuItem></> : <GlassMenuItem onSelect={() => setAt('a')}>Sign in</GlassMenuItem>}
        </GlassUserMenu>
      </div></header>
      <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><GlassInput aria-label="Name" className="w-full" /></GlassDialogContent></GlassDialog>
    </div>
  )
}
/** Locks after a while of nothing, with a code, over a page where one was typing. */
export function Idle() {
  const [locked, setLocked] = useState(false)
  const t = useRef(0)
  useEffect(() => { const again = () => { clearTimeout(t.current); t.current = window.setTimeout(() => setLocked(true), 1500) }; again(); addEventListener('keydown', again); addEventListener('pointerdown', again); return () => { clearTimeout(t.current); removeEventListener('keydown', again); removeEventListener('pointerdown', again) } }, [])
  return <div className="flex flex-col gap-4"><GlassInput aria-label="Letter" className="w-full" /><p>What nobody should read.</p><GlassLockScreen locked={locked} onLockedChange={setLocked} check={(c) => new Promise((d) => setTimeout(() => d(c === '2468'), 300))}><GlassPanel className="p-4">Ana: the jeep leaves at six</GlassPanel></GlassLockScreen></div>
}
/** A long page that is read, with a tab that is short. */
export function Read() {
  const [tab, setTab] = useState<'long' | 'short'>('long')
  return <div><nav className="mb-4"><a href="#one">First link</a></nav><GlassTabs aria-label="Page" options={[{ value: 'long', label: 'Long' }, { value: 'short', label: 'Short' }]} value={tab} onValueChange={setTab} />{Array.from({ length: tab === 'long' ? 60 : 3 }, (_, i) => <p key={i} className="py-3">Line {i} of a page that goes on for a while</p>)}<GlassButton id="end" onClick={() => setTab('short')}>To the short one</GlassButton><GlassBackToTop showProgress /></div>
}
const FONTS = [{ family: 'Loma', category: 'Sans serif' }, { family: 'Caladea', category: 'Serif' }, { family: 'FreeMono', category: 'Monospace' }]
/** A profile: loaded from the server, with pickers beside a Combobox; sent. */
export function Profile() {
  const [v, setV] = useState<{ zone: string | null; font: string | null; city: string | null } | null>(null)
  const [load, setLoad] = useState(false)
  useEffect(() => { const t = setTimeout(() => { setV({ zone: 'Asia/Calcutta', font: 'Caladea', city: 'tbilisi' }); setLoad(true) }, 400); return () => clearTimeout(t) }, [])
  const x = v ?? { zone: null, font: null, city: null }
  return (
    <form id="f" className="mx-auto flex max-w-sm flex-col gap-4" onSubmit={(e) => { e.preventDefault(); w().form = Object.fromEntries(new FormData(e.currentTarget)) }}>
      <GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox className="w-full" clearable value={x.city} onValueChange={(city: any) => setV({ ...x, city })} options={[{ value: 'tbilisi', label: 'Tbilisi' }, { value: 'porto', label: 'Porto' }]} /></GlassField>
      <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker required clearable className="w-full" value={x.zone} onValueChange={(zone) => setV({ ...x, zone })} /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
      <GlassField name="font"><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker clearable className="w-full" fonts={load ? FONTS : []} loadFont={(f) => { w().fonts = [...(w().fonts ?? []), f] }} value={x.font} onValueChange={(font) => setV({ ...x, font })} /></GlassField>
      <GlassField name="mine"><GlassFieldLabel>Mine</GlassFieldLabel><GlassTimeZonePicker defaultValue="local" className="w-full" /></GlassField>
      <p id="v">{JSON.stringify(x)}</p>
      <div className="flex gap-2"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></div>
      <p style={{ fontFamily: x.font ?? undefined }}>A line in the font</p><div className="h-80" />
    </form>
  )
}
