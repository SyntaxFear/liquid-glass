// An insurer's desk for storm damage: claims in a side bar, the place and its weather that day, files looked at before they are sent, a claim withdrawn, the desk put away by itself.
import { useEffect, useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassWeatherCard, type GlassWeather } from '@/components/liquid-glass/glass-weather-card'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const pic = (a: string, b: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><path fill="${b}" d="M10 110l35-60 35 60v30H10z"/></svg>`)
const txt = (s: string) => 'data:text/plain,' + encodeURIComponent(s)
type Claim = { id: string; what: string; sky: GlassWeather; wind: number; to: Partial<GlassAddress>; files: GlassQuickLookFile[] }
const FIRST: Claim[] = [
  { id: 'C-104', what: 'Roof, two tiles', sky: 'storm', wind: 9, to: { country: 'DE', line1: 'Hafenstraße 4', city: 'Kiel', postalCode: '24103' }, files: [{ name: 'Roof.svg', size: 2400, src: pic('#8ec5e8', '#a33c1f') }, { name: 'Letter.txt', size: 300, src: txt('Dear all,\n\nthe wind took two tiles.\n\nM. Holm') }, { name: 'Costs.csv', size: 90, src: 'data:text/csv,' + encodeURIComponent('What,Euro\nTiles,140\nRoofer,380') }, { name: 'Plan.dwg', size: 90000, src: '' }] },
  { id: 'C-105', what: 'Cellar under water', sky: 'rain', wind: 6, to: { country: 'JP', postalCode: '150-0001', region: 'Tokyo', city: 'Shibuya', line1: '1-2-3 Jingumae' }, files: [] },
  { id: 'C-106', what: 'Greenhouse', sky: 'snow', wind: -3, to: { country: 'IE', line1: '3 Quay Road', city: 'Cobh' }, files: [{ name: 'Glass.svg', size: 1200, src: pic('#cfd8ea', '#3d4a6b') }] },
]
export function App() {
  const [all, setAll] = useState(FIRST), [at, setAt] = useState('C-104'), [day, setDay] = useState<string | null>(null), [dark, setDark] = useState(false), [away, setAway] = useState(false), [tour, setTour] = useState(false), [ask, setAsk] = useState(false), saves = useRef(0), c = all.find((x) => x.id === at)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { setDay(null); const t = setTimeout(() => setDay(at), 600); return () => clearTimeout(t) }, [at])
  const edit = (id: string, f: (c: Claim) => Claim) => setAll((a) => a.map((x) => (x.id === id ? f(x) : x)))
  return <GlassSidebarProvider className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassSidebar className="w-60"><GlassSidebarHeader><GlassSidebarMenuButton size="lg"><b>Holm and Rask</b></GlassSidebarMenuButton></GlassSidebarHeader>
      <GlassSidebarContent aria-label="Claims"><GlassSidebarMenu>{all.map((x) => <GlassSidebarMenuItem key={x.id}><GlassSidebarMenuButton current={x.id === at} onClick={() => setAt(x.id)}>{x.id}</GlassSidebarMenuButton>{x.files.length > 0 && <GlassSidebarMenuBadge>{x.files.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
      <GlassSidebarFooter><GlassUserMenu side="top" align="start" user={{ name: 'Mette Holm', email: 'mette@holm.example', status: away ? 'away' : 'online' } as any} trigger={<GlassSidebarMenuButton size="lg" tooltip="Mette Holm"><GlassAvatar name="Mette Holm" className="size-8" aria-hidden /><span className="truncate">Mette Holm</span></GlassSidebarMenuButton>}><GlassMenuItem onSelect={() => setAway(true)}>Put the desk away</GlassMenuItem><GlassMenuItem onSelect={() => setTour(true)}>What is new</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassMenuItem></GlassUserMenu></GlassSidebarFooter></GlassSidebar>
    <main className="min-w-0 flex-1 p-4 pb-24"><div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="truncate text-xl font-semibold">{c ? `${c.id}: ${c.what}` : 'No claims left'}</h1></div>
      {c ? <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_18rem]">
        <GlassForm key={c.id} className="flex flex-col gap-5" onSubmit={async (v: Record<string, unknown>) => { say('sent', Object.fromEntries(Object.entries(v).map(([k, x]) => [k, Array.isArray(x) ? x.length : x instanceof File ? x.name : x]))); await wait(600); if (saves.current++ < 1) return { 'where.postalCode': 'The code is not of this town.' }; toast(`${c.id} sent on`) }}>
          <GlassAddressInput legend="Where it happened" name="where" required defaultValue={c.to} />
          <GlassField name="papers"><GlassFieldLabel>New pictures and papers</GlassFieldLabel><GlassFileUpload multiple size="sm" className="w-full" onValueChange={(f) => { const files = (Array.isArray(f) ? f : f ? [f] : []) as File[]; say('files', files.map((x) => x.name)); edit(c.id, (x) => ({ ...x, files: [...FIRST.find((y) => y.id === x.id)!.files, ...(files as unknown as GlassQuickLookFile[])] })) }} /><GlassFieldError /></GlassField>
          <div className="flex items-center gap-3"><GlassFormMessage sent="On its way." /><GlassFormSubmit className="ms-auto">Send on</GlassFormSubmit></div></GlassForm>
        <div className="flex flex-col gap-4"><GlassWeatherCard place={`${c.to.city}, that day`} temperature={day === c.id ? c.wind : null} condition={day === c.id ? c.sky : undefined} days={day === c.id ? [{ date: '2026-12-28', condition: c.sky, high: c.wind + 2, low: c.wind - 4 }, { date: '2026-12-29', condition: 'wind', high: c.wind + 5, low: null }] : undefined} />
          {c.files.length > 0 && <GlassQuickLook files={c.files} onIndexChange={(i) => say('look', i)}><GlassItemGroup>{c.files.map((f, i) => <GlassItem key={f.name} asChild title={f.name} meta={formatFileSize(f.size ?? 0, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup></GlassQuickLook>}
          <GlassSpotlightCard className="flex flex-col gap-3 p-4"><p className="text-sm">A claim that is withdrawn cannot be opened again.</p><GlassButton onClick={() => setAsk(true)}>Withdraw</GlassButton></GlassSpotlightCard></div>
        <div className="relative isolate overflow-hidden rounded-[28px] p-6 lg:col-span-2" style={{ background: 'linear-gradient(120deg,#0f766e,#1d5c8a 60%,#f2b93b)' }}><GlassTestimonial size="lg" variant="glass" name="Per Rask" description="Roofer" href="https://example.com/a" rating={5} className="max-w-md" lines={3} trailing="May 2026">They sent somebody the same evening. He held the ladder, and then the lamp, and then he stayed for soup, and in the morning the money was there.</GlassTestimonial></div>
      </div> : <GlassPanel className="mt-4 p-6"><GlassSoftButton onClick={() => { setAll(FIRST); setAt('C-104') }}>Bring them back</GlassSoftButton></GlassPanel>}
      <GlassBackToTop after={200} /></main>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Withdraw {at}?</GlassDialogTitle><GlassDialogDescription>Its files are thrown away.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassHoldButton variant="soft" size="lg" pendingLabel="Withdrawing" onConfirm={async () => { await wait(500); const left = all.filter((x) => x.id !== at); setAll(left); setAt(left[0]?.id ?? ''); setAsk(false); toast(`${at} is withdrawn`) }}>Hold to withdraw</GlassHoldButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassStoryViewer row={false} open={tour} onOpenChange={setTour} duration={Infinity} people={[{ id: 'new', name: 'What is new', src: pic('#1c2447', '#f2b93b'), stories: [{ id: 'a', src: pic('#1c2447', '#f2b93b'), alt: 'Files', caption: 'Look at a file with the space bar' }, { id: 'b', src: pic('#0f766e', '#fff'), alt: 'Weather', caption: 'The weather of that day' }] }]} />
    <GlassLockScreen locked={away} onLockedChange={setAway} wallpaper={pic('#22405f', '#f6b38b')} />
    <GlassToaster />
  </GlassSidebarProvider>
}
