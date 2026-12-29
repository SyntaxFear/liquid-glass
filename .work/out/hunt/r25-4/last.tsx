import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import Demo from '@/docs/demos/glass-font-picker-basic'
import Over from '@/docs/demos/glass-drawing-canvas-over'
import { Spots, InDialog, InSheet, Corner, PHOTO } from './kit'
export const FontDemo = () => <div className="p-6"><Demo /></div>
export const OverDemo = () => <div className="p-6"><Over /></div>
const de = () => document.documentElement.lang === 'de'
const F = ({ cls, id }: { cls: string; id: string }) => <GlassFontPicker aria-label={`Font ${id}`} className={cls} placeholder={de() ? 'Schriftart auswählen' : 'აირჩიეთ შრიფტი'} suggested={['Georgia']} suggestedLabel={de() ? 'In diesem Dokument verwendet' : 'ამ დოკუმენტში გამოყენებული'} defaultValue={id === 'row' ? 'Times New Roman' : null} fonts={['Arial', 'Georgia', { family: 'Times New Roman' }, { family: 'Schwarzwaldschreibschrift Fettgedruckt Schmal', category: de() ? 'Handschriftlich' : 'ხელნაწერი' }, { family: 'ბორჯღალოსანი', category: 'ka' }]} />
const mk = (cls: string, id: string) => <F key={id} cls={cls} id={id} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={mk} />
// Back to top on a page of tabs, over a photo, with words in two languages; the long tab and the short one.
export const Top = () => { const [t, setT] = useState('a'); return <main className="p-4" style={{ backgroundImage: PHOTO }}><GlassTabs aria-label="Part" value={t} onValueChange={setT} options={[{ value: 'a', label: 'Long' }, { value: 'b', label: 'Short' }]} />{Array.from({ length: t === 'a' ? 60 : 3 }, (_, i) => <p key={i} className="h-16"><a href="#q">Row {i}</a></p>)}<GlassBackToTop extended showProgress label={de() ? 'Zurück zum Seitenanfang' : 'გვერდის დასაწყისში დაბრუნება'} className="z-30" /></main> }
// A document with a font for its headings and one for its text, fetched; the choice is saved, may fail, and is put back.
export const FontProg = () => {
  const [f, setF] = useState<Record<string, string | null>>({ head: 'Lora', text: null }); const [log, setLog] = useState<string[]>([])
  const pick = (k: string) => (v: string | null) => { const was = f; setF({ ...f, [k]: v }); setTimeout(() => { if (v === 'Pacifico') { setF(was); setLog((l) => [...l, 'refused']) } }, 200) }
  return <main className="p-4">{['head', 'text'].map((k) => <GlassFontPicker key={k} aria-label={k} value={f[k]} onValueChange={pick(k)} fonts={['Lora', 'Pacifico', 'Inter', 'Sora']} loadFont={async (x) => { setLog((l) => [...l, x]); await new Promise((r) => setTimeout(r, 50)); if (x === 'Sora') throw 0 }} />)}<output>{log.join()}</output><i>{JSON.stringify(f)}</i></main>
}
