import { useState } from 'react'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { log } from './parts'
const w = () => window as any
const sent = (e: any) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&') || '-') }
const plan = (n: number) => ['A', 'B', 'C'].slice(0, n).map((label) => ({ label, seats: [1, 2, null, 3, 4].map((s) => (s ? { id: label + s, tier: label === 'A' ? 'v' : undefined } : null)) }))
export function Seats() {
  const [rows, set] = useState<any[]>(plan(3)); const [taken, take] = useState(['A3']); const [on, show] = useState(true); const [v, setV] = useState<string[]>(['B1']); const [sheet, setSheet] = useState(false)
  Object.assign(w(), { set, show, take, setV, setSheet, plan })
  const p = { rows, taken, tiers: [{ id: 'v', label: 'VIP', price: '84 €', tone: 'orange' as const }] }
  return <div className="flex gap-6 p-3">{on && <><form id="f" onSubmit={sent}><GlassSeatPicker aria-label="One" name="one" {...p} max={3} defaultValue={['B3']} onValueChange={log('one')} /><button>Send</button><button type="reset">Reset</button></form>
    <section id="two"><GlassSeatPicker aria-label="Two" {...p} max={1} value={v} onValueChange={(x) => { log('two')(x); setTimeout(() => setV(x), 120) }} /></section></>}
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Seats</GlassSheetTitle><GlassSeatPicker aria-label="Three" {...p} defaultValue={['C1']} onValueChange={log('three')} /></GlassSheetContent></GlassSheet></div> }
export function Mask() {
  const [on, show] = useState(true); const [v, setV] = useState('AB12'); const [rows, set] = useState(Array.from({ length: 10 }, (_, i) => ({ id: i, v: String(1000 + i * 37) })))
  Object.assign(w(), { show, setV, set })
  return <div className="flex gap-6 p-3">{on && <><form id="f" onSubmit={sent} className="w-60"><GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase required defaultValue="AB12" onValueChange={log('one')} /><GlassFieldError /></GlassField><button>Send</button><button type="reset">Reset</button></form>
    <section id="two" className="w-60"><GlassMaskedInput aria-label="Two" mask="@@-###-@@" uppercase value={v} onValueChange={(x) => { log('two')(x); setV(x) }} /></section></>}
    <section id="ten" className="grid w-60 gap-2">{rows.map((r) => <GlassMaskedInput key={r.id} aria-label={'Row ' + r.id} mask="##/##" value={r.v} onValueChange={(x) => set((a) => a.map((q) => (q.id === r.id ? { ...q, v: x } : q)))} />)}</section></div> }
export function Month() {
  const [on, show] = useState(true); const [v, setV] = useState<string | null>('2026-09'); const [sheet, setSheet] = useState(false); const [min, setMin] = useState<string | undefined>()
  Object.assign(w(), { show, setV, setSheet, setMin })
  return <div className="flex gap-6 p-3">{on && <><form id="f" onSubmit={sent} className="w-60"><GlassField name="month"><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker today="2026-10-16" min={min} defaultValue="2026-09" onValueChange={log('one')} /><GlassFieldError /></GlassField><button>Send</button><button type="reset">Reset</button></form>
    <section id="two" className="w-60"><GlassMonthPicker aria-label="Two" today="2026-10-16" min={min} value={v} onValueChange={(x: any) => { log('two')(x); setTimeout(() => setV(x), 120) }} /></section></>}
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>When</GlassSheetTitle><GlassMonthPicker aria-label="Three" today="2026-10-16" defaultValue="2026-02" onValueChange={log('three')} /></GlassSheetContent></GlassSheet></div> }
export function Theme() {
  const [on, show] = useState(true); const [v, setV] = useState<any>('light'); const [k, key] = useState(0)
  Object.assign(w(), { show, setV, key })
  return <div key={k} className="flex flex-wrap gap-6 p-3">{on && <><section id="a"><GlassThemeSwitcher onValueChange={log('a')} /></section><section id="b"><GlassThemeSwitcher showLabel onValueChange={log('b')} /></section><section id="c"><GlassThemeSwitcher compact onValueChange={log('c')} /></section><section id="d"><GlassThemeSwitcher value={v} onValueChange={(x) => { log('d')(x); setTimeout(() => setV(x), 120) }} /></section></>}</div> }
const list = ['Mail', 'Calendar', 'Calls', 'Notes', 'People'].map((label) => ({ value: label.toLowerCase(), label, href: '#' + label.toLowerCase() }))
export function Apps() {
  const [on, show] = useState(true); const [apps, set] = useState<any[]>(list); const [v, setV] = useState<string | null>('mail'); const [sheet, setSheet] = useState(false)
  Object.assign(w(), { show, set, setV, setSheet, list })
  return <div className="flex gap-6 p-3">{on && <><section id="a"><GlassAppSwitcher label="One" apps={apps} defaultValue="mail" onValueChange={log('a')} /></section><section id="b"><GlassAppSwitcher label="Two" apps={apps.map(({ href, ...a }) => a)} value={v} onValueChange={(x) => { log('b')(x); setTimeout(() => setV(x), 120) }} /></section></>}
    <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Apps</GlassSheetTitle><GlassAppSwitcher label="Three" apps={apps} defaultValue="notes" onValueChange={log('c')} /></GlassSheetContent></GlassSheet></div> }
