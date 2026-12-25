import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const no = () => {}
const T: any = { action: <GlassActionButton onAction={no}>Pay</GlassActionButton>, form: <GlassForm onSubmit={no}><GlassInput aria-label="n" /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>, copy: <GlassCopyButton value="x" />, pass: <GlassPasswordInput aria-label="p" />, tags: <GlassTagsInput aria-label="t" />, slide: <GlassSlideToConfirm onConfirm={no}>Pay</GlassSlideToConfirm>, sw: <Switch label="a" name="a" />, cb: <Checkbox label="a" name="b" />, rg: <RadioGroup label="r" name="r" options={[{ value: 'a', label: 'A' }]} />, sl: <RangeSlider label="v" name="v" /> }
export function One() { return <div className="flex h-dvh flex-col"><header className="h-12">App</header><main className="min-h-0 flex-1 overflow-y-auto"><div className="h-[2000px]" />{T[new URLSearchParams(location.search).get('at')!]}</main></div> }
