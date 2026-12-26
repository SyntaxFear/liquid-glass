import { useState } from 'react'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
const at = new URLSearchParams(location.search).get('at')
export function One() { return <div dir={at === 'rtl' ? 'rtl' : 'ltr'}><button id="t" onClick={() => toast.info('New version', { action: { label: 'Read what is new today', onAction() {} } })}>go</button><button id="s" onClick={() => toast('Hi', { action: { label: 'Undo', onAction() {} } })}>go</button><GlassToaster gather={false} /></div> }
const FM: any[] = [{}, { style: 'percent' }, { style: 'currency', currency: 'EUR', currencySign: 'accounting' }, { signDisplay: 'always' }, { signDisplay: 'exceptZero' }, { signDisplay: undefined }, { notation: 'compact' }, { style: 'unit', unit: 'liter' }]
export function Nums() { const S: any = GlassStat; return <div>{FM.map((f, i) => <p key={i} data-f={JSON.stringify(f)}>{[-0.0001, -5, 5, 0].map((x) => <span key={x} data-n={x}><GlassCounter value={x} format={f} /><b> </b><GlassNumberTicker value={x} format={f} /></span>)}<dl><S label="a" value={-0.0001} format={f} /></dl></p>)}</div> }
export function Many() { return <div className="bg-stage p-6"><style>{`@keyframes hue{to{background-color:#fc8}} .pulse{animation:hue 1s infinite alternate} .tr{transition:background-color .1s}`}</style><div className="pulse h-6 w-40" /><div id="tr" className="tr h-6 w-40 bg-red-300" /><div className="flex flex-wrap gap-2">{Array.from({ length: 30 }, (_, i) => <GlassButton key={i}>B{i}</GlassButton>)}</div><GlassCard className="mt-4 p-6"><GlassButton>in</GlassButton></GlassCard></div> }
export function AllDay() { const [on, s] = useState(false); return <div className="p-6"><Switch label="All day" checked={on} onChange={s} /><form id="f"><GlassDateReel name="d" mode={on ? 'date' : 'datetime'} defaultValue="2027-03-04T09:30" /><button type="reset">reset</button></form></div> }
