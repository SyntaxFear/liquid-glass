import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassLyrics, parseLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const range = (n: number, from = 0) => Array.from({ length: n }, (_, i) => i + from)
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export const Birthday = () => {
  const [year, setYear] = useState(1990)
  const [month, setMonth] = useState(1)
  const [day, setDay] = useState(31)
  const days = new Date(year, month, 0).getDate()
  const [open, setOpen] = useState(false)
  w.bd = { year, month, day }
  return (
    <GlassDialog open={open} onOpenChange={setOpen}>
      <GlassDialogTrigger asChild><GlassButton>Birthday</GlassButton></GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Your birthday</GlassDialogTitle>
        <GlassWheelPicker aria-label="Birthday">
          <GlassWheel aria-label="Day" options={range(days, 1)} value={Math.min(day, days)} onValueChange={setDay} />
          <GlassWheel aria-label="Month" options={MONTHS.map((label, i) => ({ value: i + 1, label }))} value={month} onValueChange={setMonth} />
          <GlassWheel aria-label="Year" options={range(120, 1907)} value={year} onValueChange={setYear} />
        </GlassWheelPicker>
        <GlassSoftButton size="xl" onClick={() => { log('saved', [year, month, Math.min(day, days)]); setOpen(false) }}>Save</GlassSoftButton>
      </GlassDialogContent>
    </GlassDialog>
  )
}
export const LateWheel = () => {
  const [all, setAll] = useState<string[]>([])
  const [v, setV] = useState<string | null>('Berlin')
  w.load = () => setAll(['Athens', 'Berlin', 'Cairo', 'Delhi'])
  w.preset = setV
  return <div className="flex items-center gap-4"><GlassWheelPicker aria-label="City" options={all} value={v} onValueChange={(x) => { log('city', x); setV(x) }} /><output>{v}</output></div>
}

export const Shop = () => {
  const [size, setSize] = useState('S')
  const [cart, setCart] = useState<string[]>([])
  const [left, setLeft] = useState(1)
  return (
    <main>
      <div className="grid grid-cols-3 gap-4">
        <GlassProductCard title={<h3><a href="#/mug">Enamel mug</a></h3>} description="Sea blue" price={24} originalPrice={32} currency="EUR" rating={4.6} ratingCount={218} mediaAction={<GlassToggle aria-label="Keep" size="sm">♥</GlassToggle>} media={<div className="size-full bg-orange-300" />} onAdd={() => new Promise<void>((r) => setTimeout(() => { setCart((c) => [...c, 'mug']); r() }, 600))} />
        <GlassProductCard title="Shirt" href="#/shirt" price={size === 'S' ? 20 : 26.5} media={<div className="size-full bg-sky-300" />} onAdd={() => { log('add', size) }}>
          <div className="flex gap-1">{['S', 'L'].map((s) => <GlassSoftButton key={s} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</GlassSoftButton>)}</div>
        </GlassProductCard>
        <GlassProductCard title="Last one" href="#/last" price={9} soldOut={!left} media={<div className="size-full bg-lime-300" />} onAdd={async () => { await new Promise((r) => setTimeout(r, 300)); setLeft(0) }} />
      </div>
      <output id="cart">{cart.length}</output>
    </main>
  )
}

const LRC = `[ar:Me]\n[00:00.50]The last tram leaves at two\n[00:04.20]With nobody but you\n[00:08.00]\n[00:12.00]City lights go by\n[00:16.00]Under a paper sky\n[00:20.00]I count the stops to sea\n[00:24.00]One, two and three\n[00:28.00]Home is a quiet street\n[00:32.00]Rain on the window seat\n[00:36.00]And the night tram sings\n[00:40.00]Of small familiar things\n[00:44.00]Last stop`
export const Song = () => {
  const [t, setT] = useState(0)
  const [run, setRun] = useState(false)
  const [tr, setTr] = useState(false)
  w.setT = setT
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => setT((x) => x + 0.25), 100)
    return () => clearInterval(id)
  }, [run])
  const lines = parseLyrics(LRC).map((l) => (tr ? { ...l, translation: 'übersetzt: ' + l.text } : l))
  return (
    <div className="max-w-sm">
      <button onClick={() => setRun(!run)}>run</button><button onClick={() => setTr(!tr)}>translate</button>
      <GlassLyrics value={t} onValueChange={(x) => { log('to', x); setT(x) }} lines={lines} />
      <output id="t">{t}</output>
    </div>
  )
}

type P = { id: string; name: string }
export const Review = () => {
  const [people, setPeople] = useState<P[]>(['Ada', 'Bo', 'Cy', 'Di', 'Eli'].map((name) => ({ id: name.toLowerCase(), name })))
  const [on, setOn] = useState(0)
  w.cur = on
  w.push = () => setPeople((p) => [...p, { id: 'z' + p.length, name: 'Zed' + p.length }])
  return (
    <GlassCardStack aria-label="People" className="max-w-72" value={on} onValueChange={(i) => { log('on', i); setOn(i) }}>
      {people.map((p) => (
        <article key={p.id} data-name={p.name}>
          <h3>{p.name}</h3>
          <GlassInput aria-label={`Note on ${p.name}`} />
          <GlassSoftButton onClick={() => setPeople((all) => all.filter((x) => x.id !== p.id))}>Accept</GlassSoftButton>
        </article>
      ))}
    </GlassCardStack>
  )
}
export const Deck = () => {
  const [cards, setCards] = useState(['One', 'Two', 'Three', 'Four'])
  return (
    <GlassCardStack aria-label="Deck" className="max-w-72" loop>
      {cards.map((c) => <article key={c} data-name={c} className="h-40"><h3>{c}</h3><button onClick={() => setCards((x) => x.filter((y) => y !== c))}>Del</button></article>)}
    </GlassCardStack>
  )
}

export const Funnel = () => {
  const [week, setWeek] = useState(0)
  const [act, setAct] = useState<number | null>(null)
  w.act = act
  const sets = [[12400, 5180, 2010, 1240], [9000, 8000, 300, 20]]
  return (
    <div className="max-w-lg"><button onClick={() => setWeek(1 - week)}>week</button>
      <GlassFunnelChart aria-label="Funnel" onActiveChange={setAct} data={['Opened the page', 'Picked dates', 'Paid', 'Booked'].map((label, i) => ({ label, value: sets[week][i] }))} /></div>
  )
}

export const Months = () => {
  const [from, setFrom] = useState<string | null>('2026-10')
  const [to, setTo] = useState<string | null>(null)
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }} className="flex flex-wrap items-center gap-2">
      <GlassMonthPicker aria-label="From" name="from" value={from} onValueChange={(v) => { log('from', v); setFrom(v) }} today="2026-10-16" />
      <GlassMonthPicker aria-label="To" name="to" value={to} min={from ?? undefined} onValueChange={(v) => { log('to', v); setTo(v) }} today="2026-10-16" />
      <GlassDatePicker aria-label="Day" name="day" today="2026-10-16" />
      <GlassSelect label="Kind" placeholder="Kind" options={[{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]} />
      <GlassMonthPicker aria-label="Own" name="own" defaultValue="2026-03" today="2026-10-16" />
      <button>Send</button><button type="reset">Reset</button>
    </form>
  )
}
