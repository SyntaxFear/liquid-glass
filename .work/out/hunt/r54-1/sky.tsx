import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const cloud = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 600 300"><path fill="#27507a" d="M0 0h600v300H0z"/><path fill="#3f7d4d" d="M40 250Q90 90 210 120T400 60T590 240V300H40z"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 300}" r="${8 + (i % 7) * 3}" fill="#fff" opacity="${0.25 + (i % 5) / 8}"/>`).join('')}${Array.from({ length: 20 }, (_, i) => `<text x="${20 + (i % 5) * 120}" y="${40 + Math.floor(i / 5) * 70}" font-size="7" fill="#fff">st ${i + 1}</text>`).join('')}</svg>`)}`
type St = { id: string; name: string; lat: number; lng: number; wind: number | null; rules: string }
const START = '{\n  "wind": 60,\n  "every": 30\n}'
const seed: St[] = [['cape', 'Cape Lamp', 38.1832, -33.0034, 34], ['ridge', 'High Ridge', 38.2088, -33.0172, 71], ['mole', 'Harbour Mole', 38.2027, -32.982, null], ['wood', 'Old Wood', 38.2128, -33.0206, 12]].map(([id, name, lat, lng, wind]: any) => ({ id, name, lat, lng, wind, rules: START }))
const read = (t: string) => { try { return { v: JSON.parse(t), problems: [] } } catch (e: any) { const at = +(/position (\d+)/.exec(e.message)?.[1] ?? t.length), line = t.slice(0, at).split('\n').length; return { v: null, problems: [{ line, message: e.message.split(' in JSON')[0].slice(0, 60) }] } } }
let fails = 1
export function Sky() {
  const [sts, setSts] = useState<St[] | null>(null), [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'all', label: 'All stations', icon: <span>⌂</span>, pinned: true }]), [tab, setTab] = useState<string | null>('all'), [drafts, setDrafts] = useState<Record<string, string>>({}), [ask, setAsk] = useState<{ id: string; done: (ok: boolean) => void } | null>(null), [add, setAdd] = useState(false), [help, setHelp] = useState(false), [night, setNight] = useState(document.documentElement.dataset.theme === 'dark'), [view, setView] = useState<Record<string, string>>({})
  const [feed, setFeed] = useState<any[]>([]), n = useRef(1)
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  useEffect(() => { const t = setTimeout(() => setSts(seed), 700); return () => clearTimeout(t) }, [])
  W.wind = (id: string, w: number | null) => { setSts((s) => s!.map((x) => (x.id === id ? { ...x, wind: w } : x))); setFeed((f) => [{ id: String(n.current++), people: [{ name: id }], action: ({ who, count }: any) => <>{who} sent {count === 1 ? 'a reading' : `${count} readings`}</>, group: 'read', time: Date.now() }, ...f]) }
  const go = (s: St) => { setTabs((t) => (t.some((x) => x.value === s.id) ? t : [...t, { value: s.id, label: s.name }])); setTab(s.id) }
  const dirty = (id: string) => drafts[id] !== undefined && drafts[id] !== sts?.find((s) => s.id === id)?.rules
  const items = useMemo(() => tabs.map((t) => ({ ...t, unsaved: dirty(t.value) })), [tabs, drafts, sts])
  const save = async (id: string) => { const text = drafts[id]; setTabs((t) => t.map((x) => (x.value === id ? { ...x, loading: true } : x))); await wait(600); setTabs((t) => t.map((x) => (x.value === id ? { ...x, loading: false } : x))); if (fails-- > 0) { toast('The station did not answer', { action: { label: 'Again', onAction: () => save(id) } }); return } setSts((s) => s!.map((x) => (x.id === id ? { ...x, rules: text } : x))); toast('Kept') }
  return <div className="min-h-screen bg-[#eef2f6] text-neutral-900 dark:bg-[#15181c] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Weatherdesk</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => setHelp(true)}>Rules</GlassNavbarAction><GlassNavbarAction variant="solid" onClick={() => setAdd(true)}>Add</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto grid max-w-5xl grid-cols-1 gap-4 p-4">
      <GlassBrowserTabs aria-label="Stations" items={items} onItemsChange={(t) => { log('items', t.map((x) => x.value).join()); setTabs(t.map(({ unsaved, ...x }) => x)) }} value={tab} onValueChange={(v) => { log('tab', v); setTab(v) }} onClose={(t) => (dirty(t.value) ? new Promise((done) => setAsk({ id: t.value, done: done as any })) : true)}>
        {items.map((t) => { const s = sts?.find((x) => x.id === t.value), text = drafts[t.value] ?? s?.rules ?? '', r = read(text), lim = read(s?.rules ?? '').v
          return <GlassBrowserTabsPanel key={t.value} value={t.value} className="grid grid-cols-1 gap-4">
            {t.value === 'all' ? (!sts ? <p>Asking the stations…</p> : <><div className="flex items-center gap-3"><h1 className="me-auto text-xl font-semibold">All stations</h1><Switch label="Night" checked={night} onChange={setNight} /></div>
              <GlassMap aria-label="Stations" className="h-72" places={sts.map((x) => ({ id: x.id, label: x.name, lat: x.lat, lng: x.lng, detail: x.wind == null ? 'Silent' : `${x.wind} km/h`, color: x.wind == null ? '#888888' : x.wind > 60 ? '#e5484d' : undefined }))} />
              <GlassPanel className="flex flex-wrap justify-around gap-6 p-4">{sts.map((x) => <GlassGauge key={x.id} label={x.name} value={x.wind} max={120} tube={sts.length < 5} zones={[{ from: 0, label: 'Calm', tone: 'green' }, { from: 40, label: 'Windy', tone: 'orange' }, { from: 75, label: 'Storm', tone: 'red' }]} target={read(x.rules).v?.wind} targetLabel="Warn at" emptyLabel="Silent" />)}</GlassPanel>
              <GlassItemGroup aria-label="Open a station">{sts.map((x) => <GlassItem key={x.id} title={x.name} description={x.wind == null ? 'Silent' : `${x.wind} km/h`} onClick={() => go(x)} />)}</GlassItemGroup>
              <GlassActivityFeed aria-label="Readings" items={feed} labels={{ empty: 'No reading yet.' }} /></>)
              : s && <><GlassTabs aria-label="Part" className="min-w-0" value={view[s.id] ?? 'sky'} onValueChange={(v) => setView((x) => ({ ...x, [s.id]: v }))} options={[{ value: 'sky', label: 'Sky' }, { value: 'rules', label: 'Warnings' }]} />
                {(view[s.id] ?? 'sky') === 'sky' ? <><GlassMagnifier className="aspect-[2/1]" zoom={3} label="Look closer"><img src={cloud} alt={`Clouds over ${s.name}`} /></GlassMagnifier><p>Warns at {lim?.wind} km/h, asks every {lim?.every} minutes.</p></>
                  : <><GlassCodeEditor title={`${s.id}.json`} lang="json" value={text} problems={r.problems} onValueChange={(v) => setDrafts((d) => ({ ...d, [s.id]: v }))} />
                    <p>Ask every</p><GlassDurationPicker aria-label="Ask every" units={['hours', 'minutes']} step={5} min={5 * 60_000} max={6 * 3600_000} disabled={!r.v} value={r.v?.every ? r.v.every * 60_000 : null} onValueChange={(ms) => { log('every', ms / 60_000); setDrafts((d) => ({ ...d, [s.id]: JSON.stringify({ ...r.v, every: ms / 60_000 }, null, 2) })) }} />
                    <div className="flex gap-2"><GlassSoftButton onClick={() => setDrafts((d) => { const { [s.id]: _, ...o } = d; return o })} disabled={!dirty(s.id)}>Undo</GlassSoftButton><GlassSoftButton variant="solid" disabled={!dirty(s.id) || !r.v} onClick={() => save(s.id)}>Keep</GlassSoftButton></div></>}</>}
          </GlassBrowserTabsPanel> })}
      </GlassBrowserTabs>{tab === null && <p>Nothing is open.</p>}
    </main>
    <GlassDialog open={!!ask} onOpenChange={(o) => { if (!o) { ask?.done(false); setAsk(null) } }}><GlassDialogContent><GlassDialogTitle>Close without keeping?</GlassDialogTitle><GlassDialogDescription>What you wrote is lost.</GlassDialogDescription><GlassDialogFooter><GlassSoftButton size="xl" onClick={() => { ask!.done(false); setAsk(null) }}>Stay</GlassSoftButton><GlassSoftButton size="xl" variant="solid" onClick={() => { const { id, done } = ask!; setDrafts((d) => { const { [id]: _, ...o } = d; return o }); done(true); setAsk(null) }}>Close it</GlassSoftButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog open={add} onOpenChange={setAdd}><GlassDialogContent><GlassDialogTitle>A new station</GlassDialogTitle><GlassForm onSubmit={async (v: any) => { log('add', JSON.stringify(v)); await wait(400); if (v.key === 'AA00FF') return { key: 'This key is taken.' }; const s: St = { id: v.key, name: `Station ${v.key}`, lat: 38.2 + Math.random() / 50, lng: -33 - Math.random() / 50, wind: 20, rules: START }; setSts((x) => [...(x ?? []), s]); setAdd(false); go(s) }}>
      <GlassField name="key"><GlassFieldLabel>Its key</GlassFieldLabel><GlassMaskedInput mask="hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} uppercase required className="w-full" /><GlassFieldError match="valueMissing">It is on its back.</GlassFieldError></GlassField><GlassFormMessage /><GlassFormSubmit pendingLabel="Calling">Call it</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
    <GlassSheet side="right" open={help} onOpenChange={setHelp}><GlassSheetContent><GlassSheetTitle>Rules</GlassSheetTitle><div className="relative flex min-h-0 flex-col"><GlassScrollProgress className="absolute" /><GlassSheetBody>{Array.from({ length: 14 }, (_, i) => <p key={i} className="pb-4">{i + 1}. A station warns once when the wind goes over its number and once when it is under it again for ten minutes. Between the two it says nothing.</p>)}</GlassSheetBody></div></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
export function Ed() { const [t, s] = useState('{\n  "a": 1\n}'); return <GlassCodeEditor title="a.json" lang="json" value={t} onValueChange={s} /> }
export function EdOwn() { return <GlassCodeEditor title="b.json" lang="json" defaultValue="{}" onValueChange={(v) => (W.told ??= []).push(v)} /> }
