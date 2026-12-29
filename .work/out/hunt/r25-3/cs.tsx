import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const T: any = { en: ['Europe', 'Portugal', 'Lisbon', 'Porto', 'Choose a place', 'Search'], de: ['Dienstleistungen und Beratung', 'Rechtsschutzversicherungen', 'Verkehrsrechtsschutzversicherung', 'Privathaftpflicht', 'Bitte Kategorie auswählen', 'Kategorie suchen'], ka: ['საქართველოს რეგიონები', 'სამეგრელო-ზემო სვანეთი', 'მესტიის მუნიციპალიტეტი', 'ზუგდიდი', 'აირჩიეთ ადგილი', 'ძიება'], ar: ['أوروبا', 'البرتغال', 'لشبونة', 'بورتو', 'اختر مكانا', 'بحث'] }
const opt = (): GlassCascaderOption[] => { const t = T[document.documentElement.lang]; return [{ value: 'a', label: t[0], children: [{ value: 'b', label: t[1], children: [{ value: 'c', label: t[2] }, { value: 'd', label: t[3] }] }] }, { value: 'z', label: t[3] }] }
export const Places = () => <Everywhere of={(c, i) => <GlassCascader key={i} aria-label={'c' + i} options={opt()} defaultValue={i % 2 ? null : ['a', 'b', 'c']} placeholder={T[document.documentElement.lang][4]} className={c} />} />
export const One = () => <GlassCascader aria-label="c" options={opt()} defaultValue={['a', 'b', 'c']} search={T[document.documentElement.lang][5]} className="w-full" />
export const Corner = () => <div className="fixed right-2 bottom-2"><GlassCascader aria-label="c" options={opt()} defaultValue={['a', 'b', 'c']} className="w-56" /></div>
export const Later = () => <LaterTab><GlassCascader aria-label="c" options={opt()} defaultValue={['a', 'b', 'c']} /></LaterTab>
// Filing a cost: category from a server which fails the first time, saved per choice late, and cleared
let fails = 1
export function Cost() {
  const [v, setV] = useState<string[] | null>(null), [log, setLog] = useState('')
  return <form className="flex max-w-sm flex-col gap-3 p-3" onSubmit={(e) => { e.preventDefault(); setLog(new FormData(e.currentTarget).getAll('cat').join('/')) }}><GlassField name="cat"><GlassFieldLabel>Category</GlassFieldLabel><GlassCascader required options={[{ value: 'travel', label: 'Travel', children: [] }, { value: 'food', label: 'Food', children: [{ value: 'lunch', label: 'Lunch' }] }]} value={v} onValueChange={(x) => setTimeout(() => setV(x), 120)} loadChildren={({ value }) => new Promise((r, j) => setTimeout(() => (fails-- > 0 ? j(new Error('x')) : r([{ value: value + '1', label: 'Train' }, { value: value + '2', label: 'Taxi' }])), 300))} /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField><GlassButton type="submit">Save</GlassButton><p data-log="">{log} v={v?.join('/') ?? 'null'}</p></form>
}
