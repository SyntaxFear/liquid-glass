// A lost thing is reported: what it is (kept from the draft, its lists fetched), the lists of the server later; sent with a form, taken back, in a sheet on a phone.
import { useEffect, useState } from 'react'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const w = globalThis as any; w.heard = []
const K: Record<string, string[]> = { clothes: ['coat', 'hat', 'glove'], bag: ['ruck', 'hand'], coat: ['red', 'blue'] }
const opt = (v: string): GlassCascaderOption => ({ value: v, label: v[0].toUpperCase() + v.slice(1), children: K[v] && [] })
export function Scene() { const [o, setO] = useState<GlassCascaderOption[]>([]), [first, setFirst] = useState<string[] | null>(null)
  useEffect(() => { const t = setTimeout(() => { setO(['clothes', 'bag', 'key'].map(opt)); setFirst(['clothes', 'coat', 'red']) }, 900); return () => clearTimeout(t) }, [])
  return <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>What did you lose?</GlassSheetTitle><GlassSheetBody><div className="h-40 rounded-3xl bg-[#ffb340]" /><GlassForm className="mt-4 flex flex-col gap-4" summary="Something is missing" onReset={() => setFirst(null)} onSubmit={async (v: any) => { w.heard.push(JSON.stringify(v)); await new Promise((r) => setTimeout(r, 500)); if (v.thing?.[0] === 'bag') return { thing: 'We have no bags.' } }}>
    <GlassField name="thing"><GlassFieldLabel>The thing</GlassFieldLabel><GlassCascader className="w-full" required options={o} empty="Nothing yet" value={first} onValueChange={(v) => { w.heard.push('v ' + v); setFirst(v) }} loadChildren={async ({ value }) => { await new Promise((r) => setTimeout(r, 500)); return K[value].map(opt) }} /><GlassFieldError match="valueMissing">What was it?</GlassFieldError></GlassField>
    <GlassField name="where"><GlassFieldLabel>Line</GlassFieldLabel><GlassCascader className="w-full" options={[{ value: 'tram', label: 'Tram', children: [{ value: '4', label: '4' }, { value: '11', label: '11' }] }, { value: 'bus', label: 'Bus', children: [{ value: '90', label: '90', disabled: true }, { value: '91', label: '91' }] }]} defaultValue={['tram', '11']} /></GlassField>
    <GlassFormMessage sent="We will look." /><div className="flex gap-3"><GlassFormReset /><GlassFormSubmit>Report it</GlassFormSubmit></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet> }
