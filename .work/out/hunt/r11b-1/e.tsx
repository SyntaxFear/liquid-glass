import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const o: any = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }], no: any = () => {}
const T: any = { action: <GlassActionButton onAction={no}>Pay</GlassActionButton>, range: <RangeSlider label="v" />, progress: <Progress label="u" value={3} />, tabs: <GlassTabs aria-label="t" defaultValue="a" onValueChange={no} options={o} />, counter: <GlassCounter value={12} />, ticker: <GlassNumberTicker value={12} />, split: <GlassSplitButton {...({ options: o, actions: o, onAction: no, label: 'x' } as any)} />, copy: <GlassCopyButton value="x" />, tags: <GlassTagsInput aria-label="t" name="t" />, select: <GlassSelect label="s" name="s" placeholder="x" options={o} />, combo: <GlassCombobox aria-label="c" name="c" options={o} {...({} as any)} />, multi: <GlassMultiSelect aria-label="m" name="m" options={o} {...({} as any)} />, phone: <GlassPhoneInput aria-label="p" name="p" />, native: <GlassNativeSelect aria-label="n" name="n"><option>a</option></GlassNativeSelect>, knob: <GlassKnob aria-label="k" /> }
;(window as any).ids = Object.keys(T)
export function One() { return <div className="flex h-dvh flex-col"><header className="h-12">App</header><main className="min-h-0 flex-1 overflow-y-auto"><div className="h-[2000px]" />{T[new URLSearchParams(location.search).get('at')!]}</main></div> }
