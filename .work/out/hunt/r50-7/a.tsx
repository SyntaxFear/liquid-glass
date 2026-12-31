import { useEffect, useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const W = () => window as any
const log = (...a: any[]) => { (W().heard ??= []).push(a) }
export const Tilt = () => (
  <div className="p-10 pb-[900px]">
    <div className="flex flex-wrap gap-8">
      <GlassTiltCard data-t="use" className="w-72 p-5">
        <GlassTiltLayer depth={40}>
          <h3>Night at the opera</h3>
        </GlassTiltLayer>
        <p>Row 4, seat 12</p>
      </GlassTiltCard>
      <GlassTiltCard data-t="turned" tilt={20} className="size-56 rounded-[40px] p-5 translate-x-3 rotate-6 scale-90">Turned</GlassTiltCard>
      <a href="#ticket" data-t="link"><GlassTiltCard tilt={20} className="h-40 w-64 p-5">A link</GlassTiltCard></a>
      <GlassTiltCard data-t="bare" variant="bare" tilt={14} className="h-60 w-48 overflow-hidden bg-sky-300">
        <GlassTiltLayer data-l="under" depth={-60} className="absolute top-10 left-10 size-12 rounded-full bg-orange-500" />
        <GlassTiltLayer data-l="over" depth={40} className="absolute -inset-x-6 -bottom-6 bg-emerald-800 px-10 pt-3 pb-9 text-white">Kazbegi</GlassTiltLayer>
      </GlassTiltCard>
      <GlassTiltCard data-t="form" className="w-72 p-5">
        <GlassTiltLayer><button onClick={() => log('buy')}>Buy</button></GlassTiltLayer>
        <label>Name <input name="n" /></label>
        <a href="#more">More</a>
      </GlassTiltCard>
      <GlassTiltCard data-t="still" tilt={0} className="w-40 p-5">Still</GlassTiltCard>
    </div>
  </div>
)
export function Cloud() {
  const [v, setV] = useState<any>({})
  const [data, setData] = useState<any[]>([{ label: 'quiet', value: 64 }, { label: 'breakfast', value: 41, tone: 'orange' }, { label: 'garden', value: 27, tone: 'green' }, { label: 'dog', value: 16 }, { label: 'nil', value: 0 }, { label: 'less', value: -4 }, { label: 'none', value: null }])
  useEffect(() => void Object.assign(W(), { use: setV, data: setData }), [])
  return <div className="p-6"><GlassWordCloud aria-label="What guests wrote" data={data} onActiveChange={(i) => log(i)} {...v} /><p>after</p></div>
}
export function Batt() {
  const [v, setV] = useState<any>({ value: 64 })
  useEffect(() => void Object.assign(W(), { use: setV }), [])
  return (
    <div className="flex flex-col items-start gap-4 p-6">
      <GlassBattery value={80} aria-label="Phone, battery" />
      <GlassBattery size="lg" value={64} charging label="Phone" />
      <GlassBattery value={0.42} max={1} charging={false} label="This laptop" />
      <GlassBattery size="md" value={12} label="Watch" color="rebeccapurple" className="flex-row-reverse" />
      <GlassBattery size="lg" tube={false} value={50} max={200} low={60} label="Van" format={(n) => `${n} km`} />
      <GlassBattery value={null} label="Keyboard" />
      <GlassBattery size="lg" value={undefined} label="Car" emptyLabel="Not in reach" />
      <GlassBattery size="lg" id="mine" {...v} aria-label="Mine" />
    </div>
  )
}
export function Polls() {
  const [sent, setSent] = useState('')
  const [v, setV] = useState<any>({})
  const [refused, setRefused] = useState<string | null>(null)
  useEffect(() => void Object.assign(W(), { use: setV }), [])
  return (
    <form className="grid max-w-md gap-6 p-4" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
      <GlassPoll data-p="use" question="Where shall we meet?" name="place" required options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }, { value: 'pub', label: 'In the pub', votes: 0, disabled: true }, { value: 'home', label: 'At home', votes: 1 }]} onValueChange={(value) => log(value)} note="2 days left" {...v} />
      <GlassPoll data-p="many" multiple question="Which evenings suit you?" name="days" options={[{ value: 'tue', label: 'Tuesday', votes: 9 }, { value: 'wed', label: 'Wednesday', votes: 14 }, { value: 'thu', label: 'Thursday', votes: 6 }]} voters={18} onValueChange={(v) => log(v)} />
      <GlassPoll data-p="ref" question="Refused?" value={refused} onValueChange={(v) => { log(v); setTimeout(() => setRefused(null), 200) }} options={[{ value: 'a', label: 'Yes', votes: 2 }, { value: 'b', label: 'No', votes: 5 }]} />
      <GlassPoll data-p="end" ended results="ended" question="Read next?" defaultValue="t" options={[{ value: 's', label: 'Sea', votes: 12 }, { value: 't', label: 'Trains', votes: 19 }]} />
      <GlassPoll data-p="hide" results="ended" question="Secret?" options={[{ value: 's', label: 'Sea', votes: 12 }, { value: 't', label: 'Trains', votes: 19 }]} />
      <GlassPoll data-p="alw" results="always" question="Open?" options={[{ value: 's', label: 'Sea', votes: 1200 }, { value: 't', label: 'Trains', votes: 1 }]} />
      <div className="flex gap-2"><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton></div>
      <output>{sent}</output>
    </form>
  )
}
/** all at once, for a picture */
export const Pic = () => (
  <div className="relative isolate grid grid-cols-2 gap-6 p-6">
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,#7dd3fc,#fde68a_40%,#fca5a5)]" />
    <GlassTiltCard className="w-72 p-5"><GlassTiltLayer depth={40}><h3>Night at the opera</h3></GlassTiltLayer><p>Row 4, seat 12</p></GlassTiltCard>
    <div className="flex items-center gap-6"><GlassBattery size="lg" value={64} charging label="Phone" /><GlassBattery size="lg" value={12} label="Watch" /><GlassBattery size="md" value={42} label="Ear" /></div>
    <GlassPoll question="Where shall we meet?" defaultValue="lake" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }]} />
    <GlassWordCloud aria-label="What guests wrote" defaultActive={1} data={[{ label: 'quiet', value: 64 }, { label: 'breakfast', value: 41, tone: 'orange' }, { label: 'garden', value: 27, tone: 'green' }, { label: 'dog', value: 16 }]} />
  </div>
)
