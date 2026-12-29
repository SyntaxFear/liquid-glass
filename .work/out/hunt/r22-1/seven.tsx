import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: any) => void (w[n] = [...(w[n] ?? []), v])
export const Till = () => { const [q, setQ] = useState(''); const [name, setName] = useState('Trip'); return <div className="grid w-[640px] gap-3">
  <GlassSearch label="Search" layers={[{ value: 'l', label: 'Fruit', items: [{ value: 'apple', label: 'Apple' }, { value: 'pear', label: 'Pear' }] }]} />
  <GlassDatePicker aria-label="Date" /><GlassTimePicker aria-label="Time" /><GlassOtpInput aria-label="Code" /><GlassNumberInput aria-label="Count" max={50} /><GlassEditableText label="Title" value={name} onSave={(v: any) => { log('title', v); setName(v) }} /><GlassPasswordInput aria-label="Pass" /><GlassTextarea aria-label="Note" maxLength={5} /><GlassInput aria-label="Up" value={q} onValueChange={(v: string) => setQ(v.toUpperCase())} /><GlassTagsInput aria-label="Tags" /><GlassVirtualKeyboard /></div> }
export const Hidden = () => { const [t, set] = useState('a'); return <><GlassTabs aria-label="t" options={[{ value: 'a', label: 'View' }, { value: 'b', label: 'Code' }]} value={t} onValueChange={set as any} /><div hidden={t !== 'b'}><GlassCodeEditor aria-label="code" lang="js" maxRows={8} defaultValue={Array.from({ length: 30 }, (_, i) => `line(${i})`).join('\n')} /><GlassIconPanel icons={Array.from({ length: 200 }, (_, i) => ({ name: 'x' + i, icon: <b>{i % 10}</b> }))} /></div></> }
export const Short = () => { const [k, set] = useState({ a: 'mod+k', b: 'mod+j' }); const [on, setOn] = useState(false); useShortcut(k.a, () => log('ran', 'a'), { enabled: !on } as any); useShortcut(k.b, () => log('ran', 'b')); return <GlassDialog><GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Keys</GlassDialogTitle><GlassShortcutRecorder aria-label="A" className="w-full" onRecordingChange={setOn} value={k.a} refuse={(x) => x === k.b ? 'Used by B' : null} onValueChange={(a) => { log('v', a); set({ ...k, a }) }} /><GlassShortcutRecorder aria-label="B" className="w-full" value={k.b} refuse={(x) => x === k.a ? 'Used by A' : null} onValueChange={(b) => set({ ...k, b })} /></GlassDialogContent></GlassDialog> }
export const Rtl = () => <div className="grid gap-4"><GlassCodeEditor aria-label="code" lang="js" defaultValue={'let a = 1'} /><GlassNumberKeypad size="sm" /><GlassVirtualKeyboard size="sm" extra={['@', '.com', '.org']} /></div>
export const Addr = () => { const [a, set] = useState<any>({ country: 'US' }); return <><GlassAddressInput legend="Ship to" value={a} onValueChange={(v) => { log('a', v); set(v) }} loadOptions={async (q) => { await new Promise((r) => setTimeout(r, 100)); return [{ value: '1', label: '10 Downing St', description: 'London', address: async () => { await new Promise((r) => setTimeout(r, 300)); return { country: 'GB', line1: '10 Downing St', city: 'London', postalCode: 'SW1A 2AA' } } }] }} /><button onClick={() => set({ country: 'DE', line1: 'Kept', city: 'Berlin' })}>saved address</button></> }
