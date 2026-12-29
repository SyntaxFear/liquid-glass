// A field with a list, pressed when it already has the focus: does what is typed take the place of the name in it?
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const Zone = () => { const [v, set] = useState<string | null>('Asia/Tbilisi'); return <><GlassTimeZonePicker aria-label="Field" value={v} onValueChange={set} className="w-64" /><output>{v}</output></> }
const Country = () => { const [v, set] = useState<string | null>('GE'); return <><GlassCountryPicker aria-label="Field" value={v} onValueChange={set} className="w-64" /><output>{v}</output></> }
const Box = () => { const [v, set] = useState<string | null>('Pear'); return <><GlassCombobox aria-label="Field" options={['Apple', 'Pear', 'Quince'].map((v) => ({ value: v, label: v }))} value={v} onValueChange={set} className="w-64" /><output>{v}</output></> }
const Both = ({ children }: { children: React.ReactNode }) => <div className="flex flex-col gap-6 p-10"><GlassButton>Before</GlassButton>{children}</div>
const In = ({ children }: { children: React.ReactNode }) => <div className="p-10"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle>{children}</GlassDialogContent></GlassDialog></div>
export const ZonePage = () => <Both><Zone /></Both>
export const ZoneDialog = () => <In><Zone /></In>
export const CountryDialog = () => <In><Country /></In>
export const BoxDialog = () => <In><Box /></In>
