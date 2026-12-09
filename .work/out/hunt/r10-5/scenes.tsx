import { useState } from 'react'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassCommand } from '@/components/liquid-glass/glass-command'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
const P = { tr: 'Onaylamak için kaydırın', de: 'Zum Bestätigen schieben', ka: 'გადაასრიალეთ დასადასტურებლად', ja: 'スライドして確認する', fr: 'Glisser pour confirmer', ru: 'Проведите для подтверждения', en: 'Slide to send $1,240.50' }
export const slides = () => <div className="flex w-full flex-col gap-3">{(['sm', 'md', 'lg', 'xl'] as const).map((size) => Object.values(P).map((t) => <GlassSlideToConfirm key={size + t} size={size}>{t}</GlassSlideToConfirm>))}</div>
export const badges = () => <div className="flex flex-wrap gap-3">{['New', 'Yakında', 'Ausverkauft', 'Demnächst', 'მალე', 'ახალია', '近日公開', 'قريبًا', 'Güncellendi'].map((t) => <GlassBadge key={t}>{t}</GlassBadge>)}</div>
export const slider = () => { const [v, set] = useState(40); return <div className="w-full max-w-sm"><RangeSlider label="B" value={v} onChange={set} startIcon="moon" endIcon="sun" /></div> }
const names = ['İstanbul', 'Işık', 'Iğdır', 'ılıca', 'Şırnak', 'Çanakkale', 'Köln', 'Straße', 'თბილისი', 'القاهرة', 'مُحَمَّد', '東京', 'さっぽろ', 'カナダ', 'Zürich', 'Ångström', '한국']
const options = names.map((label, i) => ({ value: 'v' + i, label }))
export const combo = () => <GlassCombobox aria-label="C" options={options} className="w-72" />
export const multi = () => <GlassMultiSelect aria-label="M" options={options} className="w-72" />
export const tags = () => <GlassTagsInput aria-label="T" suggestions={names} className="w-72" />
export const search = () => <GlassSearch label="Search" layers={[{ label: 'All', value: 'a', items: options.map((o) => ({ ...o, id: o.value })) }] as any} className="w-80" />
export const command = () => <GlassCommand items={options as any} className="w-80" />
export const phone = () => <GlassPhoneInput aria-label="P" className="w-80" defaultCountry="TR" />
export const numbers = () => <div className="flex flex-col gap-3">{['de', 'ka', 'tr', 'ja', 'ar', 'ar-EG', 'fr', 'de-CH', 'hi', 'en-IN', 'fa'].map((l) => <GlassNumberInput key={l} aria-label={l} locale={l} defaultValue={1234567.5} step={0.5} format={{ maximumFractionDigits: 2 }} className="w-64" />)}</div>
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Progress } from '@/components/liquid-glass/controls/Progress'
// A phone's form with two columns, and a list of people to share with
export const form = () => <div className="flex w-full flex-col gap-6">
  <div className="grid grid-cols-2 gap-3">
    <GlassField name="a"><GlassFieldLabel>Aufenthaltsgenehmigung</GlassFieldLabel><GlassInput className="w-full" /><GlassFieldHint>Wie auf der Aufenthaltsgenehmigungskarte</GlassFieldHint></GlassField>
    <GlassField name="b"><GlassFieldLabel>Rechtsschutzversicherung</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
  </div>
  <div className="flex flex-col gap-3">{['ana.beridze@example.com', 'konstantinos.papadopoulos@thessaloniki.example.com'].map((t) => <Checkbox key={t} label={t} defaultChecked />)}</div>
  <RadioGroup label="Rechnung an" defaultValue="a" options={[{ value: 'a', label: 'konstantinos.papadopoulos@thessaloniki.example.com' }, { value: 'b', label: 'ana@example.com' }] as any} />
  <Switch label="Benachrichtigungseinstellungen" description="konstantinos.papadopoulos@thessaloniki.example.com" />
  <Progress label="konstantinos_papadopoulos_thessaloniki_2026.zip" value={64} max={100} />
</div>
export const slidesDemo = () => <div className="flex w-full flex-col items-center gap-3">{['Slide to stop', 'Kapatmak için kaydır', 'Durdurmak için kaydır', 'Zum Stoppen schieben', 'Zum Ausschalten schieben', 'Desliza para detener', 'შესაჩერებლად გაასრიალე', 'スライドで停止'].map((t) => <GlassSlideToConfirm key={t} size="xl" className="max-w-72">{t}</GlassSlideToConfirm>)}</div>
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassEmojiPanel } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
// (On a page of one's own, not the docs' stage, whose styles.css makes the days smaller.)
import { createPortal } from 'react-dom'
const Page = ({ children }: any) => <><i />{createPortal(<div className="fixed inset-0 z-50 flex flex-col items-start gap-6 overflow-auto bg-white p-4 text-neutral-900">{children}</div>, document.body)}</>
export const cal = () => <Page><GlassCalendar aria-label="A" defaultValue="2026-09-15" /><GlassCalendar aria-label="B" defaultValue="2026-09-15" weekNumbers /></Page>
export const emoji = () => <Page><GlassEmojiPanel onEmojiSelect={() => {}} /></Page>
export const dates = () => <Page><GlassDatePicker aria-label="A" defaultValue="2026-09-15" /><GlassDatePicker aria-label="B" time defaultValue={'2026-09-15T14:30' as any} /><GlassDateRangePicker aria-label="C" defaultValue={['2026-09-15', '2026-09-30']} /><GlassTimePicker aria-label="D" defaultValue="14:30" /></Page>
export const jp = () => { const [v, set] = useState(''); const [n, setN] = useState<number | null>(null); const [o, setO] = useState<any>(null); const [h, setH] = useState<any>(null); return <div className="flex flex-col gap-4"><GlassPhoneInput aria-label="P" className="w-80" defaultCountry="JP" value={v} onValueChange={set} /><GlassPhoneInput aria-label="U" className="w-80" defaultCountry="JP" /><GlassNumberInput aria-label="N" value={n} onValueChange={setN} className="w-64" /><GlassDatePicker aria-label="D" value={o} onValueChange={setO} /><GlassTimePicker aria-label="H" value={h} onValueChange={setH} /><output>{JSON.stringify([v, n, o, h])}</output></div> }
