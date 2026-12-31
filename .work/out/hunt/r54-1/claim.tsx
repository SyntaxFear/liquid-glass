import { useEffect, useRef, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { maskText } from '@/components/liquid-glass/glass-mask'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const car = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500" viewBox="0 0 450 250"><path fill="#b9c4cc" d="M0 0h450v170H0z"/><path fill="#666" d="M0 170h450v80H0z"/><path fill="#b3312a" d="M60 170q0-50 50-50l40-40h110l50 40q80 0 80 50z"/><path fill="#dfeaf2" d="M160 90h45v30h-75zM215 90h42l38 30h-80z"/><circle cx="130" cy="172" r="26"/><circle cx="320" cy="172" r="26"/><path d="M345 130l14 8-9 6 15 9-11 5" stroke="#fff" fill="none"/><text x="210" y="160" font-size="9" fill="#fff">KL-204</text></svg>')}`
type C = { id: string; who: string; plate: string; share: number | null; parts: { id: string; title: string; price: number; quantity?: number }[]; ms: number; state: 'open' | 'paid' }
const seed: C[] = [{ id: 'c1', who: 'Noor Haddad', plate: 'KL204T', share: 80, parts: [{ id: 'b', title: 'Bumper', price: 310 }, { id: 'p', title: 'Paint, by the hour', price: 65, quantity: 3 }], ms: 0, state: 'open' }, { id: 'c2', who: 'Emil Ravn', plate: 'BX77', share: null, parts: [{ id: 'g', title: 'Rear window', price: 540 }], ms: 0, state: 'open' }]
const calls = [{ id: 'a', title: 'Call, Monday', artist: 'Noor Haddad', src: '/none.wav', duration: 95 }]
let fails = 1
export function Claim() {
  const [cs, setCs] = useState<C[]>([]), [tabs, setTabs] = useState<GlassBrowserTab[]>([]), [tab, setTab] = useState<string | null>(null), [run, setRun] = useState<string | null>(null), [slip, setSlip] = useState<string | null>(null), [night, setNight] = useState(document.documentElement.dataset.theme === 'dark'), [feed, setFeed] = useState<any[]>([]), n = useRef(1), map = useRef<GlassMapHandle>(null)
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  useEffect(() => { setTabs([{ value: 'x', label: 'Loading', loading: true }]); setTab('x'); const t = setTimeout(() => { setCs(seed); setTabs(seed.map((c) => ({ value: c.id, label: c.who }))); setTab('c1') }, 800); return () => clearTimeout(t) }, [])
  const put = (id: string, c: Partial<C>) => setCs((all) => all.map((x) => (x.id === id ? { ...x, ...c } : x))), say = (action: string, icon?: any) => setFeed((f) => [{ id: String(n.current++), people: [{ name: 'You' }], action, time: Date.now() }, ...f]), sum = (c: C) => c.parts.reduce((s, p) => s + p.price * (p.quantity ?? 1), 0)
  return <div className="min-h-screen bg-[#f0efec] p-4 text-neutral-900 dark:bg-[#1a1917] dark:text-white"><div className="mx-auto grid max-w-4xl grid-cols-1 gap-4">
    <div className="flex items-center gap-3"><h1 className="me-auto text-xl font-semibold">Claims</h1><Switch label="Night" checked={night} onChange={setNight} /></div>
    <GlassPanel className="grid grid-cols-1 gap-4 p-4"><GlassBrowserTabs variant="plain" size="sm" aria-label="Claims" items={tabs} onItemsChange={(t) => { log('items', t.map((x) => x.value).join()); setTabs(t) }} value={tab} onValueChange={(v) => { log('tab', v); setTab(v) }} onAdd={() => { const id = `n${n.current++}`; setCs((a) => [...a, { id, who: 'New claim', plate: '', share: null, parts: [], ms: 0, state: 'open' }]); setTabs((t) => [...t, { value: id, label: 'New claim' }]); setTab(id) }}>
      {tabs.map((t) => { const c = cs.find((x) => x.id === t.value); return <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted className="grid grid-cols-1 gap-4">{!c ? <p>One moment…</p> : <>
        <GlassForm className="flex flex-wrap items-start gap-3" onSubmit={async (v: any) => { log('plate', JSON.stringify(v)); await wait(400); put(c.id, { plate: v.plate }); say(`wrote the plate ${maskText(['@@-###-@', '@@ ##'], v.plate)}`) }}><GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask={['@@ ##', '@@-###-@']} uppercase required defaultValue={c.plate} /><GlassFieldError match="valueMissing">Which car?</GlassFieldError></GlassField><GlassFormSubmit pendingLabel="Looking">Look it up</GlassFormSubmit></GlassForm>
        <div className="flex flex-wrap items-center gap-4"><GlassStopwatch variant="plain" size="sm" precision={0} lappable={false} aria-label={`Time on ${c.who}`} running={run === c.id} onRunningChange={(r, ms) => { log('time', r, Math.round(ms / 1000)); setRun(r ? c.id : null); put(c.id, { ms }) }} /><GlassGauge size="sm" label="Their share" value={c.share} format={(v) => `${v}%`} />{c.share !== null && <GlassSoftButton onClick={() => put(c.id, { share: Math.max(0, c.share! - 20) })}>Less</GlassSoftButton>}<GlassPopover><GlassPopoverTrigger>Look at it</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassMagnifier className="aspect-[9/5] w-full" size="sm" zoom={3} rest={{ x: 78, y: 58 }}><img src={car} alt="The car, from its side" /></GlassMagnifier></GlassPopoverContent></GlassPopover></div>
        <GlassAccordion><GlassAccordionItem value="where"><GlassAccordionTrigger>Where it was</GlassAccordionTrigger><GlassAccordionContent><GlassMap aria-label="Where it was" className="h-60" fixed={c.state === 'paid'} places={[{ id: 'h', label: 'Hit here', lat: 41.6934, lng: 44.8015, detail: 'Corner of Mill Street' }, { id: 'g', label: 'Garage', lat: 41.7015, lng: 44.7985, detail: 'Since Tuesday' }]} /></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="calls"><GlassAccordionTrigger>Calls</GlassAccordionTrigger><GlassAccordionContent><GlassPlaylist tracks={calls} title="Calls" speeds={[1, 1.5, 2]} /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
        <div className="grid justify-items-center gap-3"><GlassReceipt title="What we pay" items={c.parts} adjustments={[{ label: 'Their share', amount: c.share == null ? null : -Math.round(sum(c) * (100 - c.share)) / 100 }]} total={c.share == null ? undefined : (sum(c) * c.share) / 100} currency="EUR">{c.state === 'paid' ? 'Paid.' : 'Not paid yet.'}</GlassReceipt>
        <GlassSoftButton disabled={!c.parts.length || c.share == null || c.state === 'paid'} onClick={async () => { await wait(400); if (fails-- > 0) { toast('The bank did not answer'); return } put(c.id, { state: 'paid' }); setSlip(c.id); say(`paid ${c.who}`) }}>{c.state === 'paid' ? 'Paid' : 'Pay it'}</GlassSoftButton></div></>}</GlassBrowserTabsPanel> })}
    </GlassBrowserTabs>{tab === null && <p>All claims are closed.</p>}</GlassPanel>
    <GlassActivityFeed aria-label="What was done" items={feed} labels={{ empty: 'Nothing yet.' }} />
  </div>
  <GlassDialog open={!!slip} onOpenChange={(o) => { if (!o) setSlip(null) }}><GlassDialogContent><GlassDialogTitle>For the garage</GlassDialogTitle><GlassTicket title="Pick up" description={cs.find((c) => c.id === slip)?.who} details={[{ label: 'Until', value: '14 Jan' }, { label: 'Bay', value: '3' }]} code={`https://claims.example/${slip}`} number={`P-${slip}`} /></GlassDialogContent></GlassDialog><GlassToaster />
  </div>
}
