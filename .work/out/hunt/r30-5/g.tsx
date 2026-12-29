import { useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const q = (k: string, or = '') => (typeof location === 'undefined' ? or : (new URLSearchParams(location.search).get(k) ?? or))
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (n: string) => (...a: any[]) => void w.log.push([n, ...a.filter((x) => typeof x !== 'object' || x === null)])
const svg = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
export const ICONS = [['home', 'M4 11 12 4l8 7v9H4z', 'Places'], ['tent', 'M3 20 12 4l9 16z', 'Places'], ['flag', 'M5 21V4h13l-3 5 3 5H5', 'Places'], ['sun', 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10', 'Nature'], ['drop', 'M12 3c5 7 6 9 6 12a6 6 0 0 1-12 0c0-3 1-5 6-12', 'Nature'], ['box', 'M4 7h16v13H4z', 'Things'], ['line', 'M4 12h16', 'Things']].map(([name, d, group]) => ({ name, icon: svg(d), group }))
const houses = Array.from({ length: 18 }, (_, i) => ({ name: `House ${i + 1}`, km: ((i * 7) % 18) / 2 + 0.5, price: 60 + ((i * 37) % 120), place: i % 3 ? 'Town' : 'Water' }))
const flows = [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }, { from: 'Budget', to: 'Savings', value: 1570 }]
const text = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 160 100"><path fill="#f6b38b" d="M0 0h160v100H0z"/><circle cx="110" cy="35" r="14" fill="#fff1c9"/><path fill="#2f6f8f" d="M0 60h160v40H0z"/></svg>')}`
export const FILES = [{ name: 'The bay.svg', size: 2480000, src: pic, thumbnail: pic }, { name: 'Notes.txt', size: 320, src: text('Friday: the night train.\nSaturday: the garden.\n'.repeat(30)) }, { name: 'Old photos.zip', size: 48200000, src: 'data:application/zip;base64,UEsFBg==' }]
const now = Date.now()
const TALK: GlassComment[] = [{ id: 'a', author: 'Ana Beridze', time: now - 18e6, body: 'The bridge is closed until May.', likes: 12, liked: true, replies: [{ id: 'b', author: 'Mina Sato', time: now - 7e6, body: 'Then I bring breakfast.', mine: true }] }, { id: 'c', author: 'Kwame Mensah', time: now - 9e6, body: 'Is there room for a bicycle?', mine: true, likes: 2 }]
const Talk = () => { const [list, set] = useState(TALK); return <GlassCommentThread aria-label="Comments" className="w-full" comments={list} onSend={async (t, to) => { say('send')(t, to?.id ?? null); await wait(300); if (!to) set((l) => [...l, { id: `n${l.length}`, author: 'Mina Sato', body: t, mine: true }]) }} onLike={(c, liked) => { say('like')(c.id, liked); set((l) => l.map((x) => (x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x))) }} onEdit={(c, t) => { say('edit')(c.id, t); set((l) => l.map((x) => (x.id === c.id ? { ...x, body: t, edited: true } : x))) }} onRemove={(c) => set((l) => l.filter((x) => x.id !== c.id))} /> }
export const PARTS: Record<string, () => ReactNode> = {
  scatter: () => <GlassScatterPlot aria-label="Houses" data={houses} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" height={220} onActiveChange={say('active')} />,
  share: () => <GlassShareSheet onOpenChange={say('open')}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="https://tide.app/walks/harbour" image={pic}><GlassShareSheetRow label="People">{['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={() => { say('to')(n); return wait(1500) }} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Add to notes" icon={<Glyph name="plus" />} onSelect={say('notes')} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>,
  user: () => <GlassUserMenu details user={{ name: 'Ana Beridze', email: 'ana@example.com', status: 'online' }}><GlassMenuItem onSelect={say('settings')}>Settings</GlassMenuItem><GlassMenuSeparator /><GlassUserMenuAccounts value="a" onValueChange={say('account')} accounts={[{ value: 'a', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'b', name: 'Tide Ltd', email: 'hi@tide.app' }]} /><GlassMenuSeparator /><GlassMenuItem>Sign out</GlassMenuItem></GlassUserMenu>,
  language: () => <GlassLanguageSwitcher languages={['en', 'de', 'ka', 'fr', 'pt-BR', 'ja']} onValueChange={say('lang')} />,
  workspace: () => <GlassWorkspaceSwitcher workspaces={[{ value: 'h', name: 'Harbour', detail: '24 members' }, { value: 's', name: 'North Studio', detail: '6 members' }]} onValueChange={(v) => { say('ws')(v); return wait(800) }} onAdd={say('add')} />,
  duration: () => <GlassDurationPicker aria-label="Length" defaultValue={5400000} onValueChange={say('length')} />,
  sankey: () => <GlassSankeyChart aria-label="Money" data={flows} height={240} onActiveChange={say('flow')} />,
  stack: () => <GlassCardStack aria-label="Tips" className="h-56 w-full max-w-72">{['One', 'Two', 'Three', 'Four'].map((t) => <div key={t}><h3 className="font-semibold">{t}</h3><p>Words on the card called {t}, enough for two lines.</p><GlassButton size="sm" onClick={say('card')}>Try {t}</GlassButton></div>)}</GlassCardStack>,
  talk: Talk,
  icon: () => <GlassIconPicker icons={ICONS} defaultValue="sun" suggested={['home']} onValueChange={say('icon')} />,
  iconpanel: () => <GlassIconPanel icons={ICONS} defaultValue="sun" onValueChange={say('icon')} className="w-full" />,
  testimonial: () => <GlassTestimonial name="Mateo Silva" description="Bike tours, Oaxaca" rating={5} lines={2} href="#mateo">I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus with one bar of signal, and the new booking was in my mail before the next stop.</GlassTestimonial>,
  spotlight: () => <GlassSpotlightCard className="p-5"><h3 className="font-semibold">Everywhere</h3><p>Your site stands in 34 cities.</p><GlassButton size="sm" onClick={say('spot')}>Try</GlassButton></GlassSpotlightCard>,
  recorder: () => <GlassShortcutRecorder aria-label="Search" defaultValue="mod+k" className="w-full" onValueChange={say('keys')} />,
  look: () => <GlassQuickLook files={FILES} onOpenChange={say('open')} onIndexChange={say('at')}><div className="flex">{FILES.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>,
  zone: () => <GlassTimeZonePicker aria-label="Zone" defaultValue="Asia/Tbilisi" className="w-full" onValueChange={say('zone')} />,
}
const Part = () => <div data-part="" className="w-full min-w-0">{PARTS[q('part', 'scatter')]()}</div>
const Lines = () => <>{Array.from({ length: 5 }, (_, i) => <p key={i} className="py-2">Line {i + 1} of the page, with some words.</p>)}</>
const shut = (o: boolean) => say('frame')(o)
const F: Record<string, () => ReactNode> = {
  Page: () => <main className="mx-auto max-w-lg p-6"><Lines /><Part /><Lines /></main>,
  Popover: () => <main className="p-6"><GlassPopover onOpenChange={shut}><GlassPopoverTrigger>Frame</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Edit</GlassPopoverTitle><Part /></GlassPopoverContent></GlassPopover><Lines /></main>,
  Dialog: () => <main className="p-6"><GlassDialog onOpenChange={shut}><GlassDialogTrigger>Frame</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><Part /></GlassDialogContent></GlassDialog><Lines /></main>,
  Sheet: () => <main className="p-6"><GlassSheet onOpenChange={shut}><GlassSheetTrigger>Frame</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><Part /><Lines /></GlassSheetBody></GlassSheetContent></GlassSheet><Lines /></main>,
}
export const Scene = () => F[q('frame', 'Page')]()
