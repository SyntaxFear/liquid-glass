import { useState } from 'react'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const w = (typeof window === 'undefined' ? {} : window) as any
w.said = []
const say = (k: string) => (...a: any[]) => void w.said.push([k, ...a])
export const XyUsage = () => <GlassXYPad aria-label="Filter" x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} onValueChange={say('v')} onValueCommit={say('c')} />
export function XyOnly() { const [v, set] = useState({ x: -6, y: 8 }); return <><GlassXYPad aria-label="Light" className="h-40 w-full" showValue={false} value={v} onValueChange={set} x={{ label: 'Across', min: -20, max: 20 }} y={{ label: 'Up', min: -20, max: 20 }} /><output>{JSON.stringify(v)}</output></> }
export const XyProps = () => <form onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&') }}><GlassXYPad aria-label="P" className="w-60" color="tomato" locale="de" defaultValue={{ x: 0.5, y: 1500 }} x={{ label: 'A', min: 0, max: 1, step: 0.05, format: { style: 'percent' }, name: 'a' }} y={{ label: 'B', min: 0, max: 5000, step: 250, name: 'b' }} /><button>Send</button><button type="reset">Reset</button></form>
export const TzUsage = () => <form onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&') }}><GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker defaultValue="local" onValueChange={say('v')} className="w-full" /></GlassField><button>Send</button><button type="reset">Reset</button></form>
export const TzProps = () => <GlassTimeZonePicker aria-label="z" size="sm" suggested={['Asia/Tokyo', 'local']} suggestedLabel="Oft" allLabel="Alle" zones={['Asia/Tokyo', 'Europe/Berlin', 'America/Los_Angeles', 'UTC']} date="2026-01-15" clearable={false} placeholder="Zone?" start={<b data-start="">*</b>} announcement={() => 'gehört'} />
export function TzHook() { const z = useTimeZoneOptions({ suggested: [], zones: ['Asia/Kolkata', 'Europe/London'] }); return <GlassCombobox aria-label="h" {...z} onValueChange={say('v')} /> }
const places = [{ value: 'europe', label: 'Europe', children: [{ value: 'portugal', label: 'Portugal', children: [{ value: 'lisbon', label: 'Lisbon' }, { value: 'porto', label: 'Porto' }] }] }, { value: 'none', label: 'None', children: [] }]
export function CaUsage() { const [place, setPlace] = useState<string[] | null>(null); return <GlassCascader aria-label="Place" options={places} value={place} onValueChange={(v, o) => (say('v')(v, o.map((x) => x.label)), setPlace(v))} /> }
let n = 0
export const CaLoad = () => <form onSubmit={(e) => { e.preventDefault(); w.sent = JSON.stringify(new FormData(e.currentTarget).getAll('place')) }}><GlassCascader aria-label="L" name="place" options={[{ value: 'a', label: 'Aa', children: [] }, { value: 'z', label: 'Zz', disabled: true }]} loadChildren={async (o) => { say('load')(o.value); await new Promise((d) => setTimeout(d, 300)); if (o.value === 'b' && n++ < 1) throw new Error('no'); return o.value === 'a' ? [{ value: 'b', label: 'Bb', children: [] }, { value: 'c', label: 'Cc' }] : [{ value: 'd', label: 'Dd' }] }} defaultValue={['a', 'c']} anyLevel search="Suche" loadingLabel="Lädt" errorLabel="Fehler" retryLabel="Nochmal" noMatchLabel="Nix" clearLabel="Weg" size="lg" /><button>Send</button><button type="reset">Reset</button></form>
