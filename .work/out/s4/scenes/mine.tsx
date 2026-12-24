// @ts-nocheck
import * as React from 'react'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
const q = new URLSearchParams(location.search)
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 shrink-0"><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="8" /></svg>
const O = ['Lisbon', 'Oslo', 'Tbilisi', 'Porto', 'Kyoto'].map((l) => ({ value: l, label: l }))
const layers = ['Trips', 'Guides', 'People'].map((l) => ({ value: l, label: l, icon: <I />, items: ['Lisbon', 'Limerick', 'Lima', 'Linz'].map((n) => ({ value: n + l, label: `${n} ${l}`, description: 'By the water' })) }))
const su = q.get('s') || undefined
const Grid = () => <div aria-hidden className="absolute inset-0 flex flex-wrap content-start gap-3 p-2">{Array.from({ length: 160 }, (_, i) => <span key={i} className="size-7 rounded-md" style={{ background: ['#f43f5e', '#0ea5e9', '#f59e0b', '#22c55e'][(i * 7) % 4] }} />)}</div>
const S = {
  search: () => <><GlassSearch layers={layers} label="Search" placeholder="Search" material="tinted" className="w-80 bg-red-600 text-white" layersAfter={200} /></>,
  searchclear: () => <GlassSearch layers={layers} label="Search" placeholder="Search" layersAfter={200} />,
  split: () => <div className="flex flex-col items-start gap-5">{[undefined, 0.1, 0.95].map((t) => <div key={String(t)} className="flex gap-6"><GlassSplitButton aria-label="Send" tint={t} actions={O} onAction={() => {}} /><GlassButtonGroup aria-label="g" tint={t}><GlassButtonGroupItem>Archive</GlassButtonGroupItem><GlassButtonGroupItem>Report</GlassButtonGroupItem></GlassButtonGroup></div>)}</div>,
  fields: () => <div className="grid grid-cols-2 gap-x-10 gap-y-12"><GlassInput aria-label="i" placeholder="Input" surface={su} /><GlassCombobox aria-label="City" placeholder="City or airport" options={O} surface={su} /><GlassMultiSelect aria-label="m" options={O} defaultValue={['Lisbon']} surface={su} /><GlassDatePicker aria-label="d" surface={su} defaultValue="2026-10-16" /><GlassPhoneInput aria-label="p" surface={su} /><GlassTagsInput aria-label="t" surface={su} suggestions={O} defaultValue={['harbour']} /><GlassCombobox aria-label="City2" options={O} defaultValue="Oslo" surface={su} clearable clearLabel="Clear" /><GlassPromptInput label="Ask" placeholder="Ask anything" surface={su} onSubmit={() => {}} /></div>,
}
export default function X() { const C = S[q.get('x')]; return <div className="relative h-screen w-screen overflow-hidden bg-stage">{q.get('g') && <Grid />}<div className="relative p-16"><C /></div></div> }
