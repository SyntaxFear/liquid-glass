import { useEffect, useRef, useState } from 'react'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = globalThis as any
const sky = ['clear', 'cloudy', 'rain', 'snow', 'storm', 'fog', 'wind', 'drizzle', 'partly-cloudy'] as const
const hours = (n = 24) => Array.from({ length: n }, (_, i) => ({ time: i ? `2026-12-${29 + Math.floor((13 + i) / 24)}T${String((13 + i) % 24).padStart(2, '0')}:00` : 'Now', temperature: 12 - i / 2.3, condition: sky[i % 9], night: i > 5 && i < 17, rain: i % 4 ? 0 : i / 24 }))
const days = Array.from({ length: 7 }, (_, i) => ({ date: i ? `2027-01-0${i}` : 'Today', condition: sky[i], high: 12 + i, low: 3 - i, rain: i % 2 ? 0.35 : undefined }))
export const Dash = () => {
  const [city, set] = useState(0), [f, setF] = useState(false), [there, setThere] = useState(false)
  useEffect(() => { const t = setTimeout(() => setThere(true), 500); return () => clearTimeout(t) }, [])
  const c = (n: number) => (f ? n * 1.8 + 32 : n)
  return <div className="flex flex-wrap items-start gap-5">
    <div className="w-full"><button id="next" onClick={() => set((city + 1) % 2)}>next</button> <button id="unit" onClick={() => setF(!f)}>unit</button></div>
    <GlassWeatherCard place={['Tbilisi', 'Frankfurt am Main'][city]} temperature={there ? c([11.6, -3.2][city]) : null} condition={(['partly-cloudy', 'snow'] as const)[city]} high={there ? c([14, 0][city]) : null} low={there ? c([3, -9][city]) : null} hours={there ? hours().map((h) => ({ ...h, temperature: c(h.temperature) })) : []} days={there ? days.map((d) => ({ ...d, high: c(d.high), low: c(d.low) })) : []} unit={f ? 'fahrenheit' : 'celsius'} note="Updated 13:02" />
    <GlassWeatherCard className="w-64" place="Oslo" temperature={-12} condition="storm" high={-8} low={-19} days={days} />
    <div className="grid w-full grid-cols-3 gap-4">{['Rome', 'Paris', 'Kyiv'].map((p, i) => <GlassWeatherCard key={p} place={p} temperature={20 - i * 9} condition={sky[i]} high={22} low={9} />)}</div>
  </div>
}
export const Glassy = () => <div className="flex flex-wrap gap-6 bg-[linear-gradient(120deg,#2563eb,#f59e0b)] p-8"><GlassWeatherCard variant="glass" place="Lisbon" temperature={16} condition="rain" high={19} low={12} hours={hours(12)} days={days} /><GlassWeatherCard place="Lisbon" temperature={16} condition="clear" night high={19} low={12} hours={hours(12)} days={days} /></div>
const P = ({ n = 30 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="my-4 text-lg">Paragraph {i}. The ferry leaves at nine and takes the long way round the island, past the lighthouse and the two small harbours.</p>)}</>
export const Read = () => { const [page, set] = useState(0), [more, setMore] = useState(false)
  return <div><header className="sticky top-0 z-10 h-14 bg-white/80">Head <button id="go" onClick={() => { set(page + 1); scrollTo(0, 0) }}>next article</button> <button id="more" onClick={() => setMore(!more)}>open</button></header><GlassScrollProgress from="article" className="top-14" data-p="art" /><GlassScrollProgress data-p="all" />
    <article key={page} className="mx-auto max-w-lg"><h1 className="text-3xl">Article {page}</h1><P n={page ? 15 : 30} />{more && <P n={20} />}</article><section className="mx-auto max-w-lg"><h2>Comments</h2><P n={20} /></section></div> }
export const Box = () => <div className="flex gap-6"><div className="relative w-80"><div id="box" className="h-72 overflow-y-auto rounded-xl bg-white p-4"><P n={12} /></div><GlassScrollProgress className="absolute" data-p="box" /></div>
  <GlassDialog><GlassDialogTrigger>Terms</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><div className="relative"><div id="dbox" className="h-60 overflow-y-auto"><P n={12} /></div><GlassScrollProgress className="absolute" data-p="dlg" /></div></GlassDialogContent></GlassDialog></div>
