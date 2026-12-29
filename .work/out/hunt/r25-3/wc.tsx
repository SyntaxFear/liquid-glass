import { useEffect, useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const W: any = { en: ['quiet', 'breakfast', 'garden', 'the view', 'friendly', 'apricot jam'], de: ['Frühstücksbuffet', 'Hafenrundfahrt', 'Gastfreundschaft', 'ruhig', 'Garten', 'Donaudampfschifffahrtsgesellschaft'], ka: ['სტუმართმოყვარეობა', 'საუზმე', 'ბაღი', 'ხედი ზღვაზე', 'სიჩუმე', 'გარგარის მურაბა'], ar: ['هادئ', 'الإفطار', 'حديقة', 'ودود', 'مربى المشمش'], ja: ['静か', '朝ごはん', '庭', '海の眺め', '親切'] }
const data = () => W[document.documentElement.lang].map((label: string, i: number) => ({ label, value: 60 / (i + 1) }))
export const Places = () => <Everywhere of={(c, i) => <GlassWordCloud key={i} aria-label="Words" data={data()} height={200} className={c} />} />
export const One = () => <GlassWordCloud aria-label="Words" data={data()} />
export const Later = () => <LaterTab><GlassWordCloud aria-label="Words" data={data()} height={200} /></LaterTab>
// A talk: the room sends words, the cloud grows live; a word is pointed at while it comes; a reset
export function Live() {
  const [m, setM] = useState<Record<string, number>>({}), [on, setOn] = useState<number | null>(null), [t, setT] = useState('')
  useEffect(() => { const ws = ['glass', 'glass', 'speed', 'glass', 'colour', 'speed', 'depth', 'light', 'glass', 'light', 'rain', 'wind']; let i = 0; const id = setInterval(() => { const w = ws[i++ % ws.length]; setM((m) => ({ ...m, [w]: (m[w] ?? 0) + 1 })) }, 250); return () => clearInterval(id) }, [])
  const list = Object.entries(m).map(([label, value]) => ({ label, value }))
  return <div className="flex flex-col gap-3"><GlassInput aria-label="Word" value={t} onValueChange={setT} onKeyDown={(e: any) => { if (e.key === 'Enter') { setM((m) => ({ ...m, [t]: 20 })); setT('') } }} /><button onClick={() => setM({})}>clear</button><GlassWordCloud aria-label="Said" data={list} onActiveChange={setOn} /><p data-on="">{on === null ? '-' : list[on]?.label}</p></div>
}
