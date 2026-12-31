import { useEffect, useMemo, useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const MIN = 60_000
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const ARCHIVE = Array.from({ length: 3000 }, (_, i) => ({ id: 'rec' + i, name: `${['Harbour walk', 'Night train', 'Old mill', 'Market talk'][i % 4]} ${i + 1}`, note: i % 7 ? undefined : 'A long talk with the keeper of the lighthouse, recorded in the wind, and with two songs at the end.' }))
const TRACKS = ['Sea shanty', 'Blue hour', 'Weather', 'News at six', 'Letter from Ada', 'Station song', 'Long road', 'Small talk'].map((t, i) => ({ value: 't' + i, label: t, trailing: `${i + 2}:00`, group: i < 4 ? 'Music' : 'Speech' }))
const WORDS: Record<string, any[]> = {
  morning: [['coffee', 60], ['weather', 44], ['traffic', 30], ['song', 25], ['news', 22], ['quiet', 12], ['ferry', 9]].map(([label, value]) => ({ label, value })),
  evening: [['song', 70], ['quiet', 50], ['story', 40], ['rain', 20], ['news', 11], ['lamp', 8]].map(([label, value], i) => ({ label, value, tone: i === 2 ? 'orange' : undefined })),
}
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], HOURS = ['6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17']
type Show = { id: string; name: string; tracks: string[]; length: number | null }
export function App() {
  const [shows, setShows] = useState<Show[]>([{ id: 'dawn', name: 'Dawn chorus', tracks: ['t1'], length: 45 * MIN }, { id: 'late', name: 'Late letters', tracks: [], length: null }])
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'dawn', label: 'Dawn chorus' }, { value: 'late', label: 'Late letters' }]), [tab, setTab] = useState<string | null>('dawn')
  const [open, setOpen] = useState<string[]>([]), [query, setQuery] = useState(''), [list] = useState(createVirtualListController)
  const [when, setWhen] = useState<string | null>('morning'), [level, setLevel] = useState<number | null>(null), [air, setAir] = useState(false), [cell, setCell] = useState<any>(null), [heat, setHeat] = useState<(number | null)[][]>([])
  const [ask] = useState(() => createConfirm()), [closing, setClosing] = useState('')
  useEffect(() => { void wait(1500).then(() => setHeat(DAYS.map((_, r) => HOURS.map((_, c) => (r === 2 && c > 8 ? null : (r * 7 + c * 13) % 90))))) }, [])
  useEffect(() => { if (!air) return setLevel(null); let i = 0; const t = setInterval(() => setLevel([42, 67, 91, 58][i++ % 4]), 1200); return () => clearInterval(t) }, [air])
  const found = useMemo(() => ARCHIVE.filter((a) => a.name.toLowerCase().includes(query.toLowerCase())), [query])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [query])
  const edit = (id: string, part: Partial<Show>) => { setShows((all) => all.map((s) => (s.id === id ? { ...s, ...part } : s))); setTabs((all) => all.map((t) => (t.value === id ? { ...t, label: part.name ?? t.label, unsaved: true } : t))) }
  const toggle = (id: string, on: boolean) => setOpen((o) => (on ? [...o.filter((x) => x !== id), id] : o.filter((x) => x !== id)))
  ;(window as any).shows = shows; (window as any).cell = cell
  return (
    <div className="min-h-dvh pb-28 text-neutral-900 dark:text-white"><GlassToaster side="top" />
      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-4">
        <header className="flex items-center gap-3"><h1 className="flex-1 text-xl font-semibold">Harbour FM</h1><GlassThemeSwitcher compact variant="plain" /></header>
        <div className="grid grid-cols-1 gap-4">
          <GlassBrowserTabs aria-label="Open shows" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab}
            onAdd={() => { const id = 's' + Date.now(); setShows((a) => [...a, { id, name: 'Untitled', tracks: [], length: null }]); setTabs((a) => [...a, { value: id, label: 'Untitled' }]); setTab(id) }}
            onClose={(t) => { if (!t.unsaved) return true; setClosing(t.label); return ask() }}>
            {tabs.map((t) => { const s = shows.find((x) => x.id === t.value)!; return (
              <GlassBrowserTabsPanel key={t.value} value={t.value}><GlassPanel className="p-5">
                <GlassForm className="grid grid-cols-1 gap-5" onSubmit={async () => { setTabs((a) => a.map((x) => (x.value === s.id ? { ...x, loading: true } : x))); await wait(900); setTabs((a) => a.map((x) => (x.value === s.id ? { ...x, loading: false, unsaved: s.name === 'Pirate' } : x))); if (s.name === 'Pirate') return { name: 'There is one of that name.' }; toast.success(`${s.name} saved`) }}>
                  <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={s.name} onValueChange={(v: string) => edit(s.id, { name: v })} /><GlassFieldError /></GlassField>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_16rem]">
                    <GlassField name="tracks"><GlassFieldLabel>Running order</GlassFieldLabel><GlassTransferList options={TRACKS} value={s.tracks} onValueChange={(v) => edit(s.id, { tracks: v })} fromLabel="Shelf" toLabel="On air" filterable required /><GlassFieldHint>What is played.</GlassFieldHint><GlassFieldError match="valueMissing">Take one at least.</GlassFieldError></GlassField>
                    <GlassField name="length"><GlassFieldLabel>Length</GlassFieldLabel><GlassDurationPicker className="w-full" min={5 * MIN} max={180 * MIN} step={5} required value={s.length} onValueChange={(v) => edit(s.id, { length: v })} /><GlassFieldError match="valueMissing">Say how long.</GlassFieldError></GlassField>
                  </div>
                  <GlassFormMessage /><GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="justify-self-end">Save</GlassFormSubmit>
                </GlassForm></GlassPanel></GlassBrowserTabsPanel>) })}
          </GlassBrowserTabs>
          {!tabs.length && <p>No show is open.</p>}
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassPanel className="grid grid-cols-1 gap-3 p-5"><GlassSelect label="Listeners wrote in the" value={when} onValueChange={setWhen} options={[{ value: 'morning', label: 'Morning' }, { value: 'evening', label: 'Evening' }]} /><GlassWordCloud aria-label="What listeners wrote" data={WORDS[when ?? 'morning']} height={220} /></GlassPanel>
          <GlassPanel className="grid grid-cols-1 content-start gap-3 p-5"><h2 className="font-semibold">Listeners</h2><GlassHeatmap aria-label="Listeners by the hour" rows={DAYS} columns={HOURS} data={heat} emptyLabel="Counting" onActiveChange={setCell} /><p data-cell>{cell ? JSON.stringify(cell) : 'Nothing read'}</p></GlassPanel>
        </div>
      </main>
      <GlassDock aria-label="Tools" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
        <GlassDockItem label="Archive" icon={G('M4 4h16v16H4z')} running={open.includes('archive')} onSelect={async () => { await wait(600); toggle('archive', true) }} />
        <GlassDockItem label="Mixer" icon={G('M4 12h16')} running={open.includes('mixer')} badge={air ? 'On' : null} badgeLabel="on air" onSelect={() => toggle('mixer', true)} />
        <GlassDockItem label="Phone" icon={G('M12 4v16')} badge={3} onSelect={async () => { await wait(700); toast.error('Nobody on the line') }} />
        <GlassDockSeparator /><GlassDockItem label="Guests" icon={G('M4 20L20 4')} disabled />
        <GlassDockItem label="Site" icon={G('M4 4L20 20')} asChild><a href="#site" /></GlassDockItem>
      </GlassDock>
      <GlassSheet side="right" open={open.includes('archive')} onOpenChange={(o) => toggle('archive', o)}><GlassSheetContent><GlassSheetTitle>Archive</GlassSheetTitle><GlassSheetBody className="flex min-h-0 flex-col gap-3">
        <GlassInput aria-label="Find a recording" value={query} onValueChange={setQuery} /><p data-n>{found.length} recordings</p>
        <GlassVirtualList aria-label="Recordings" controller={list} items={found} itemKey={(a) => a.id} className="h-96" empty="No such recording">{(a) => <GlassItem title={a.name} description={a.note} actions={<GlassSoftButton size="sm" aria-label={`Open ${a.name}`} onClick={() => { if (!tabs.some((t) => t.value === a.id)) { setShows((s) => [...s, { id: a.id, name: a.name, tracks: [], length: null }]); setTabs((t) => [...t, { value: a.id, label: a.name }]) } setTab(a.id); toggle('archive', false) }}>Open</GlassSoftButton>} />}</GlassVirtualList>
        <GlassSoftButton onClick={() => list.scrollTo(found.length - 1, { align: 'end' })}>To the oldest</GlassSoftButton></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={open.includes('mixer')} onOpenChange={(o) => toggle('mixer', o)}><GlassDialogContent><GlassDialogTitle>Mixer</GlassDialogTitle><GlassDialogDescription>{air ? 'You are heard.' : 'Nobody hears you.'}</GlassDialogDescription>
        <div className="grid justify-items-center"><GlassGauge size="lg" label="Level" value={level} target={80} format={(v) => `${v}%`} zones={[{ from: 0, label: 'Quiet', tone: 'green' }, { from: 60, label: 'Loud', tone: 'orange' }, { from: 85, label: 'Too loud', tone: 'red' }]} showRange /></div>
        <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassButton onClick={() => setAir((a) => !a)}>{air ? 'Off air' : 'On air'}</GlassButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close {closing}?</GlassDialogTitle><GlassDialogDescription>It is not saved.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}
