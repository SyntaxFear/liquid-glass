import { useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
const w = globalThis as any; w.log = []
const say = (...a: any[]) => w.log.push(a.join(':'))
const Fill = ({ n = 12 }) => <>{Array.from({ length: n }, (_, i) => <p key={i}>Words {i} that stand in an ordinary page so that it scrolls under the finger, some lines of them.</p>)}</>
const apps = ['Mail', 'Calendar', 'Documents', 'Pay', 'Sheets', 'Photos', 'Maps', 'Tasks', 'Meet', 'Contacts', 'Translate', 'Drive', 'Notes', 'Shop', 'Analytics', 'Admin', 'Help', 'Videos', 'Music', 'Forms', 'Sites', 'Chat'].map((label, i) => ({ value: label, label, color: ['#1e6ef4', '#168529', '#7c3aed'][i % 3], href: '#' + label }))
/** The nine dots in an app's header that stays, with links and more apps than fit. */
export const Apps = () => <div><header className="fixed inset-x-0 top-0 z-30 flex justify-between bg-white p-3 dark:bg-black"><b>App</b><GlassAppSwitcher apps={apps} defaultValue="Chat" align="end" onValueChange={(v) => say('app', v)}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher></header><main className="p-4 pt-20"><Fill n={20} /></main></div>
/** Tiles: one that is all a link (its page: `after:absolute after:inset-0`), one with a button. */
const Board = () => <GlassBentoGrid><GlassBentoTile across={2} title={<h3><a href="#a" className="after:absolute after:inset-0">Linked</a></h3>} description="A whole tile"><GlassSoftButton className="relative z-2" onClick={() => say('own')}>Own</GlassSoftButton></GlassBentoTile><GlassBentoTile title="Second"><GlassSoftButton onClick={() => say('two')}>Two</GlassSoftButton></GlassBentoTile><GlassBentoTile title="Plain">x</GlassBentoTile></GlassBentoGrid>
export const Bento = () => <main className="p-4"><Fill n={2} /><Board /><Fill n={20} /></main>
export const BentoSheet = () => <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody><Board /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
const Fonts = () => { const [f, set] = useState<string | null>('Georgia'); return <GlassField name="font"><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker value={f} clearLabel="Clear" onValueChange={(v) => { say('font', v); set(v) }} className="w-full" /></GlassField> }
/** At the foot of a form that is as long as a phone. */
export const FontFoot = () => <main className="flex flex-col gap-3 p-4"><Fill n={11} /><Fonts /><GlassSoftButton onClick={() => say('save')}>Save</GlassSoftButton><Fill n={6} /></main>
export const FontSheet = () => <main className="p-4"><GlassSheet onOpenChange={(o) => say('sheet', o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Text style</GlassSheetTitle><GlassSheetBody><div className="flex flex-col gap-4"><Fill n={4} /><Fonts /><GlassSoftButton onClick={() => say('save')}>Save</GlassSoftButton></div></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const FontDialog = () => <main className="p-4"><GlassDialog onOpenChange={(o) => say('dialog', o)}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Text style</GlassDialogTitle><div className="flex flex-col gap-4"><Fonts /><GlassSoftButton onClick={() => say('save')}>Save</GlassSoftButton></div></GlassDialogContent></GlassDialog></main>
/** A list of a chooser that fills a sheet: a press chooses and shuts it. */
const people = Array.from({ length: 3000 }, (_, i) => ({ id: i, name: 'Person ' + i }))
export const ListSheet = () => { const [open, set] = useState(false); const [who, setWho] = useState(0); return <main className="p-4"><GlassSheet open={open} onOpenChange={(o) => { say('sheet', o); set(o) }}><GlassSheetTrigger>{people[who].name}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Guests</GlassSheetTitle><GlassVirtualList variant="bare" aria-label="Guests" items={people} itemKey={(p) => p.id} className="h-96">{(p) => <GlassItem title={p.name} selected={p.id === who} onClick={() => { say('row', p.id); setWho(p.id); set(false) }} />}</GlassVirtualList></GlassSheetContent></GlassSheet></main> }
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
/** The island fixed at the top of an app, over a header; buttons in its pane end or change what is on. */
export const Isle = () => {
  const [acts, set] = useState(['a', 'b']); const [n, setN] = useState(3); const [sheet, setSheet] = useState(false)
  const activities: GlassActivity[] = acts.map((id) => ({ id, label: id === 'a' ? 'Timer' : 'Song', leading: <b>{id}</b>, trailing: id === 'a' ? `${n} min` : 'Side B', content: <div className="flex flex-col gap-2"><p>{id === 'a' ? 'Timer ' + n : 'Song'}</p><GlassSoftButton onClick={() => { say('more', id); setN(n + 1) }}>More {id}</GlassSoftButton><GlassSoftButton onClick={() => { say('end', id); set(acts.filter((x) => x !== id)) }}>End {id}</GlassSoftButton><GlassSoftButton onClick={() => { say('sheet'); setSheet(true) }}>Details {id}</GlassSoftButton></div> }))
  return <div><div className="fixed inset-x-0 top-2 z-40"><GlassDynamicIsland activities={activities} onExpandedChange={(e) => say('expanded', e)} /></div><main className="p-4 pt-24"><GlassSoftButton onClick={() => set(['a', 'b'])}>Again</GlassSoftButton><Fill n={20} /></main><GlassSheet open={sheet} onOpenChange={(o) => { say('sheet', o); setSheet(o) }}><GlassSheetContent><GlassSheetTitle>Details</GlassSheetTitle><p>Words</p></GlassSheetContent></GlassSheet></div>
}
export const LangSheet = () => { const [l, set] = useState('de'); return <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassSheetBody><Fill n={6} /><GlassLanguageSwitcher languages={['en', 'de', 'fr', 'es', 'it', 'pt', 'nl', 'pl', 'cs', 'sv', 'da', 'fi', 'nb', 'ka', 'tr', 'el', 'uk', 'ar', 'he', 'hi', 'ja', 'ko', 'zh', 'vi']} value={l} onValueChange={(v) => { say('lang', v); set(v) }} /><GlassThemeSwitcher compact onValueChange={(v) => say('theme', v)} /></GlassSheetBody></GlassSheetContent></GlassSheet></main> }
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
export const World = () => { const [c, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Asia/Tokyo' }]); return <main className="p-4"><Fill n={5} /><GlassWorldClock aria-label="Offices" cities={c} onRemove={(g) => { say('gone', g.timeZone); set((a) => a.filter((x) => x !== g)) }} /><Fill n={16} /></main> }
/** An equaliser as a music app has it: in a sheet, all of the width, and edge to edge in a page. */
export const Eq = () => <main className="py-4"><Fill n={6} /><GlassEqualizer aria-label="Eq" className="w-full" defaultValue={[5, 3, -1, -3, 1, 4]} onValueChange={(v) => say('eq', v)} onValueCommit={(v: any) => say('done', v)} /><Fill n={16} /></main>
export const EqSheet = () => <main className="p-4"><GlassSheet onOpenChange={(o) => say('sheet', o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sound</GlassSheetTitle><GlassSheetBody><GlassEqualizer aria-label="Eq" className="w-full" defaultValue={[5, 3, -1, -3, 1, 4]} onValueChange={(v) => say('eq', v)} onValueCommit={(v: any) => say('done', v)} /><Fill n={9} /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const EqDialog = () => <main className="p-4"><GlassDialog onOpenChange={(o) => say('dialog', o)}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sound</GlassDialogTitle><GlassEqualizer aria-label="Eq" className="w-full" defaultValue={[5, 3, -1, -3, 1, 4]} onValueChange={(v) => say('eq', v)} onValueCommit={(v: any) => say('done', v)} /></GlassDialogContent></GlassDialog></main>
