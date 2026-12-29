import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: any) => void (w[n] = [...(w[n] ?? []), v])
export const Two = () => { const [k, set] = useState({ a: 'mod+k', b: 'mod+j' }); useShortcut(k.a, () => log('ran', 'a')); useShortcut(k.b, () => log('ran', 'b')); return <div className="grid gap-3"><GlassShortcutRecorder aria-label="A" value={k.a} onValueChange={(a) => set({ ...k, a })} /><GlassShortcutRecorder aria-label="B" value={k.b} onValueChange={(b) => set({ ...k, b })} /><GlassDialog><GlassDialogTrigger asChild><GlassButton>Dlg</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>x</GlassDialogTitle></GlassDialogContent></GlassDialog></div> }
export const Form = () => <GlassForm className="grid w-96 gap-4" onSubmit={(v: any) => { log('sent', v) }}><GlassCalculator defaultValue={3} /><GlassNumberKeypad name="n" /><GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassCodeEditor lang="json" required /><GlassFieldError match="valueMissing">Write some.</GlassFieldError></GlassField><GlassMaskedInput name="m" aria-label="m" mask="##-##" literals /><GlassButton type="submit">Go</GlassButton></GlassForm>
const many = (p: string, n: number, d: number): any[] => Array.from({ length: n }, (_, i) => ({ value: `${p}${i}`, label: `${p} ${i} of the list`, children: d ? many(`${p}${i}.`, n, d - 1) : undefined }))
const OPT = many('p', 20, 2)
export const Casc = () => { const [v, set] = useState<string[] | null>(null); return <div className="flex h-[640px] flex-col justify-end"><GlassCascader aria-label="Place" className="w-full" options={OPT} value={v} onValueChange={set} search="Search" /><output>{JSON.stringify(v)}</output></div> }
export const Looks = () => <div className="grid w-80 gap-3"><GlassInput aria-label="i" defaultValue="Input" /><GlassMaskedInput aria-label="m" mask="@@-###" defaultValue="AB1" /><GlassCardInput defaultValue={{ number: '4242' }} className="w-full" /><GlassShortcutRecorder aria-label="s" defaultValue="mod+shift+k" className="w-full" /><GlassCascader aria-label="c" options={OPT} defaultValue={['p1', 'p1.1', 'p1.1.2']} className="w-full" /><GlassLanguageSwitcher languages={['en', 'de']} /><GlassCountryPicker aria-label="co" className="w-full" /></div>
