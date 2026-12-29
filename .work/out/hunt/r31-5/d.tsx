import { useEffect, useRef, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
// A wallet of coupons at the till: one is taken, taken off again in the basket, another tried that has a floor
export const Till = () => { const [code, setCode] = useState<string | null>(null), [sum, setSum] = useState(30)
  const all = [{ offer: '20% off', title: 'Your first order', code: 'HELLO20', expires: '2099-01-31' }, { offer: 'Free delivery', title: 'Over $50', code: 'SHIP50', expires: '2099-03-01', min: 50 }, { offer: '$5', title: 'Last summer', code: 'SUN5', expires: '2020-08-01' }]
  return <main className="flex flex-col gap-3 p-4"><div className="grid gap-3 sm:grid-cols-2">{all.map((c) => <GlassCoupon key={c.code} offer={c.offer} title={c.title} code={c.code} expires={c.expires} applied={code === c.code} onApply={async (x) => { await wait(250); log('ask', x); if (c.min && sum < c.min) return false; setCode(x) }} onAppliedChange={(on) => log('on', c.code, on)} />)}</div>
    <p data-code="">{code ?? 'none'} {sum}</p><div className="flex gap-2"><GlassSoftButton data-off="" onClick={() => setCode(null)}>Take it off</GlassSoftButton><GlassSoftButton data-more="" onClick={() => setSum(60)}>Add a book</GlassSoftButton></div></main> }
// A cover for a playlist: tried, put back, saved; the panel on the page beside its picture; two themes, one picker
export const Cover = () => { const [saved, setSaved] = useState('linear-gradient(90deg, #ff2d55, #6155f5)'), [cover, setCover] = useState(saved), [past, setPast] = useState<string[]>([saved])
  return <main className="flex max-w-md flex-col gap-3 p-4"><div data-cover="" className="h-24 rounded-2xl" style={{ background: cover }} />
    <GlassField><GlassFieldLabel>Cover</GlassFieldLabel><GlassGradientPicker value={cover} onValueChange={setCover} onValueCommit={(v) => { log('commit', v); setPast((p) => [...p, v]) }} presets={[{ value: 'linear-gradient(180deg, #ffcc00, #ff383c)', label: 'Sunrise' }]} className="w-full" /></GlassField>
    <div className="flex gap-2"><GlassSoftButton data-back="" onClick={() => { setCover(past.at(-2) ?? saved); setPast((p) => p.slice(0, -1)) }}>Undo</GlassSoftButton><GlassSoftButton data-cancel="" onClick={() => setCover(saved)}>Cancel</GlassSoftButton><GlassSoftButton data-save="" onClick={() => setSaved(cover)}>Save</GlassSoftButton></div><p data-v="" className="break-all">{cover}</p></main> }
export const Themes = () => { const [which, setWhich] = useState<'day' | 'night'>('day'), [all, setAll] = useState({ day: 'linear-gradient(90deg, #ffcc00, #ff8d28, #ff383c)', night: 'radial-gradient(circle, #001133, #000000)' })
  return <main className="flex max-w-xs flex-col gap-3 p-4"><GlassTabs aria-label="Theme" value={which} onValueChange={setWhich as any} options={[{ value: 'day', label: 'Day' }, { value: 'night', label: 'Night' }]} /><GlassPanel className="p-4"><GlassGradientPanel aria-label="Background" value={all[which]} onValueChange={(v) => setAll((a) => ({ ...a, [which]: v }))} className="w-full" /></GlassPanel><p data-v="" className="break-all">{all[which]}</p></main> }
// An order in an admin: its name is changed, its tabs change the page's length, a menu of actions
export const Order = () => { const [name, setName] = useState('Order 1042'), [tab, setTab] = useState('items'), [done, setDone] = useState(false)
  return <main className="px-4"><GlassPageHeader title={name} description={done ? undefined : 'Paid yesterday, waits to be packed'} back={<GlassPageHeaderBack href="#orders">Orders</GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" iconOnly aria-label="Print" onClick={() => log('print')}>P</GlassSoftButton><GlassSoftButton size="lg" variant="solid" onClick={() => setDone((d) => !d)}>{done ? 'Packed' : 'Pack'}</GlassSoftButton></>}>
      <GlassTabs aria-label="Part" value={tab} onValueChange={setTab as any} options={[{ value: 'items', label: 'Items' }, { value: 'notes', label: 'Notes' }]} /></GlassPageHeader>
    {tab === 'items' ? Array.from({ length: 30 }, (_, i) => <p key={i} className="h-12" data-i={i}>Item {i}</p>) : <GlassInput aria-label="Name" value={name} onChange={(e: any) => setName(e.target.value)} />}</main> }
// A reception screen: city chosen, 12 or 24 hours, seconds
export const Lobby = () => { const [zone, setZone] = useState('Europe/Berlin'), [twelve, setTwelve] = useState(false), [sec, setSec] = useState(false)
  return <main className="flex max-w-xl flex-col gap-4 p-4"><div className="flex items-center gap-3"><GlassTabs aria-label="City" value={zone} onValueChange={setZone as any} options={[{ value: 'Europe/Berlin', label: 'Berlin' }, { value: 'Asia/Kolkata', label: 'Delhi' }]} /><label>12 h <input type="checkbox" role="switch" checked={twelve} onChange={(e) => setTwelve(e.target.checked)} /></label><label>Seconds <input type="checkbox" role="switch" checked={sec} onChange={(e) => setSec(e.target.checked)} /></label></div><GlassFlipClock className="w-full" label={zone.split('/')[1]} timeZone={zone} hour12={twelve} seconds={sec} /></main> }
export const unused = { GlassForm, GlassButton, GlassFieldError, useEffect, useRef }
