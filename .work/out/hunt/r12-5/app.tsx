import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const cities = Array.from({ length: 12 }, (_, i) => ({ value: 'c' + i, label: 'City ' + i }))
// A long form kept whole in one state, as many write it.
export function Form() {
  const [v, set] = useState<Record<string, any>>({})
  const on = (k: string) => (x: any) => set((s) => ({ ...s, [k]: x }))
  return <form className="mx-auto grid max-w-xl gap-4 p-6">{Array.from({ length: 8 }, (_, g) => <div key={g} className="grid gap-4">
    <GlassField><GlassFieldLabel>Name {g}</GlassFieldLabel><GlassInput id={'n' + g} value={v['n' + g] ?? ''} onChange={(e: any) => on('n' + g)(e.target.value)} required /><GlassFieldError /></GlassField>
    <GlassField><GlassFieldLabel>Note {g}</GlassFieldLabel><GlassTextarea value={v['t' + g] ?? ''} onChange={(e: any) => on('t' + g)(e.target.value)} /></GlassField>
    <GlassSelect label="City" options={cities} value={v['s' + g] ?? 'c1'} onValueChange={on('s' + g)} />
    <GlassNumberInput aria-label="Guests" value={v['g' + g] ?? 2} onValueChange={on('g' + g)} />
    <GlassPhoneInput aria-label="Phone" value={v['p' + g] ?? ''} onValueChange={on('p' + g)} />
    <GlassCombobox aria-label="Town" options={cities} value={v['c' + g] ?? null} onValueChange={on('c' + g)} />
    <GlassDatePicker aria-label="Day" value={v['d' + g] ?? null} onValueChange={on('d' + g)} />
    <Switch label="News" checked={!!v['w' + g]} onChange={on('w' + g)} /></div>)}</form>
}
export function Rows() {
  const [q, setQ] = useState(''), [on, setOn] = useState<Record<number, boolean>>({}), [show, setShow] = useState(true)
  return <div className="p-6"><GlassInput id="q" aria-label="Filter" value={q} onChange={(e: any) => setQ(e.target.value)} /><button id="flip" onClick={() => setShow(!show)}>flip</button>
    {show && <ul>{Array.from({ length: 100 }, (_, i) => i).filter((i) => ('row ' + i).includes(q)).map((i) => <li key={i} className="flex items-center gap-4 py-1"><Checkbox label={'Row ' + i} checked={!!on[i]} onChange={(x: boolean) => setOn((s) => ({ ...s, [i]: x }))} /><Switch label="On" checked={!!on[i]} onChange={(x: boolean) => setOn((s) => ({ ...s, [i]: x }))} /><div className="w-40"><RangeSlider aria-label="Share" defaultValue={i} /></div>
      <GlassMenu><GlassMenuTrigger size="sm">More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Edit</GlassMenuItem><GlassMenuItem>Copy</GlassMenuItem></GlassMenuContent></GlassMenu></li>)}</ul>}</div>
}
export function Doors() {
  return <div className="flex gap-6 p-40"><GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Edit</GlassMenuItem><GlassMenuItem>Copy</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassDialog><GlassDialogTrigger asChild><GlassButton>Dialog</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hello</GlassDialogTitle><GlassInput aria-label="x" /></GlassDialogContent></GlassDialog><div className="w-60"><GlassSelect label="City" options={cities} defaultValue="c1" /></div></div>
}
