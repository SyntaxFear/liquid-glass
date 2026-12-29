import type { ReactNode } from 'react'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
const O = [{ value: 'a', label: 'Apple' }, { value: 'b', label: 'Pear' }]
const T = ({ children }: { children: ReactNode }) => <main className="p-4"><GlassTable className="max-h-[500px]"><GlassTableBody>{[0, 1].map((i) => <GlassTableRow key={i}><GlassTableCell>Row number {i}</GlassTableCell><GlassTableCell><div className="w-80">{children}</div></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></main>
const S = ({ children }: { children: ReactNode }) => <main className="p-4"><div className="overflow-x-auto"><div className="w-[600px] ps-60">{children}</div></div></main>
export const Country = () => <T><GlassCountryPicker aria-label="C" className="w-full" /></T>
export const Combo = () => <T><GlassCombobox aria-label="C" options={O} className="w-full" /></T>
export const Select = () => <T><GlassSelect label="C" options={O} className="w-full" /></T>
export const Multi = () => <T><GlassMultiSelect aria-label="C" options={O} className="w-full" /></T>
export const Zone = () => <T><GlassTimeZonePicker aria-label="C" className="w-full" /></T>
export const Input = () => <T><GlassInput aria-label="C" className="w-full" /></T>
export const CountryS = () => <S><GlassCountryPicker aria-label="C" className="w-full" /></S>
export const ComboS = () => <S><GlassCombobox aria-label="C" options={O} className="w-full" /></S>
export const InputS = () => <S><GlassInput aria-label="C" className="w-full" /></S>
export const ComboA = () => <main className="p-4"><GlassScrollArea orientation="horizontal" aria-label="x"><div className="w-[600px] ps-60"><GlassCombobox aria-label="C" options={O} className="w-full" /></div></GlassScrollArea></main>
