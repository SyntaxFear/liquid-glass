import { useEffect, useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassTable, GlassTableBody, GlassTableRow, GlassTableCell, GlassTableHeader, GlassTableHead } from '@/components/liquid-glass/glass-table'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = window as any
const say = (s: string) => (w.said ??= []).push(s)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type Dev = { id: string; name: string; level: number | null; charging: boolean }
export function Home() {
  const [list, setList] = useState<Dev[] | null>(null), [low, setLow] = useState(20), [flipped, setFlipped] = useState(false), [month, setMonth] = useState<string | null>('2026-10'), [err, setErr] = useState(''), [name, setName] = useState('Hall')
  useEffect(() => { const t = setTimeout(() => setList([{ id: 'a', name: 'Door sensor', level: 21, charging: false }, { id: 'b', name: 'Camera at the gate by the river', level: null, charging: false }, { id: 'c', name: 'Tablet', level: 80, charging: true }]), 500); return () => clearTimeout(t) }, [])
  w.setList = setList; w.home = { flipped, month, name, low }
  const min = Math.min(...(list ?? []).map((d) => d.level ?? 100))
  return <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-[20rem_minmax(0,1fr)]">
    <GlassFlipCard aria-label="Sensors" pressable={false} flipped={flipped} onFlippedChange={(f) => { say('flip ' + f); setFlipped(f) }} className="w-full p-5"
      front={<div className="flex h-full flex-col items-center gap-3"><h2 className="self-start pe-8 text-lg font-semibold">{name}</h2><GlassBattery size="lg" value={list ? min : null} low={low} label="Lowest" /><p className="text-sm">{month}</p></div>}
      back={<form className="flex flex-col gap-3" onSubmit={async (e) => { e.preventDefault(); const f = new FormData(e.currentTarget); say('send ' + JSON.stringify([...f])); await wait(400); if (!w.good) { setErr('No connection'); return } setErr(''); setName(String(f.get('name'))); setFlipped(false) }}>
        <h2 className="pe-8 text-lg font-semibold">Settings</h2>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Hall" required className="w-full" /><GlassFieldError match="valueMissing">A name, please.</GlassFieldError></GlassField>
        <GlassField name="since"><GlassFieldLabel>Since</GlassFieldLabel><GlassMonthPicker value={month} onValueChange={(m) => setTimeout(() => setMonth(m), 120)} className="w-full" today="2026-12-30" /></GlassField>
        <GlassSelect label="Warn at" options={[{ value: '20', label: '20 %' }, { value: '30', label: '30 %' }]} value={String(low)} onValueChange={(v: any) => setLow(Number(v))} />
        {err && <p role="alert">{err}</p>}<GlassButton type="submit">Done</GlassButton></form>} />
    <GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Device</GlassTableHead><GlassTableHead className="text-end">Charge</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>
      {(list ?? []).map((d) => <GlassTableRow key={d.id}><GlassTableCell>{d.name}</GlassTableCell><GlassTableCell className="text-end"><GlassBattery value={d.level} charging={d.charging} low={low} aria-label={d.name} className="flex-row-reverse" /></GlassTableCell></GlassTableRow>)}
    </GlassTableBody></GlassTable>
  </div>
}
const WORDS = [['pan', 'bread'], ['mar', 'sea'], ['luz', 'light']]
/** A pile of words to learn. */
export function Learn() {
  const [i, set] = useState(0), [known, setKnown] = useState(0), [f, setF] = useState(false); const word = WORDS[i % 3]
  w.learn = { i, known, f }
  return <div className="mx-auto flex max-w-sm flex-col gap-4"><GlassFlipCard key={i} aria-label="Word" className="h-56 w-full p-5" flipped={f} onFlippedChange={setF} front={<h3 className="pe-8 text-3xl">{word[0]}</h3>} back={<div className="pe-8"><p className="text-3xl">{word[1]}</p><a href="#x" className="underline">Example</a></div>} />
    <div className="flex gap-3"><GlassButton className="flex-1" onClick={() => { set(i + 1); setF(false) }}>Again</GlassButton><GlassButton className="flex-1" onClick={() => { set(i + 1); setKnown(known + 1); setF(false) }}>I knew it</GlassButton></div>
    <GlassFlipCard variant="bare" controls={false} aria-label="Picture" className="h-40 w-full" front={<div className="h-full rounded-3xl bg-sky-600 p-4 text-white">Front</div>} back={<GlassPanel className="h-full p-4">Back <button onClick={() => say('in back')}>act</button></GlassPanel>} /></div>
}
