import { GlassButton } from '@/components/liquid-glass/glass-button'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
export function All() { return <main className="min-h-dvh bg-stage p-6 text-neutral-900 dark:text-white"><form onSubmit={(e) => { e.preventDefault(); (window as any).sent = Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v).slice(0, 40)])) }} className="grid grid-cols-3 gap-6">
  <div data-k="slider"><RangeSlider {...{ name: 'slider', 'aria-label': 'slider', label: 'slider', defaultValue: 20 } as any} /></div>
  <div data-k="switch"><Switch {...{ name: 'switch', label: 'switch' } as any} /></div>
  <div data-k="knob"><GlassKnob {...{ name: 'knob', 'aria-label': 'knob', defaultValue: 20 } as any} /></div>
  <div data-k="number"><GlassNumberInput {...{ name: 'number', 'aria-label': 'number', defaultValue: 2 } as any} /></div>
  <div data-k="tags"><GlassTagsInput {...{ name: 'tags', 'aria-label': 'tags' } as any} /></div>
  <div data-k="rating"><GlassRating {...{ name: 'rating', 'aria-label': 'rating' } as any} /></div>
  <div data-k="color"><GlassColorPicker {...{ name: 'color', 'aria-label': 'color', variant: 'panel', defaultValue: '#ff0000' } as any} /></div>
  <div data-k="time"><GlassTimePicker {...{ name: 'time', 'aria-label': 'time', defaultValue: '09:30' } as any} /></div>
  <div data-k="phone"><GlassPhoneInput {...{ name: 'phone', 'aria-label': 'phone', defaultCountry: 'US' } as any} /></div>
  <div data-k="rich"><GlassRichTextEditor {...{ name: 'rich', 'aria-label': 'rich' } as any} /></div>
  <div data-k="sign"><GlassSignaturePad {...{ name: 'sign', 'aria-label': 'sign' } as any} /></div>
  <div data-k="edit"><GlassEditableText {...{ name: 'edit', 'aria-label': 'edit', defaultValue: 'Old' } as any} /></div>
  <div data-k="combo"><GlassCombobox {...{ name: 'combo', 'aria-label': 'combo', options: ['Oslo', 'Rome', 'Paris'].map((x) => ({ value: x, label: x })) } as any} /></div>
  <GlassButton type="submit">Save</GlassButton></form></main> }
