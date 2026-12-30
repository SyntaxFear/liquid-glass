import { useState } from 'react'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
export const Shop = () => { const [ps, setPs] = useState<any[]>([{ id: 'a', t: 'Mug', p: 24 }, { id: 'b', t: 'Lamp', p: 89.5 }]), [here, setHere] = useState(true), [cur, setCur] = useState('USD'); (window as any).S = { setPs, setHere, setCur }
  return <main className="p-6">{here && <div className="grid grid-cols-3 gap-3">{ps.map((x) => <GlassProductCard key={x.id} title={x.t} price={x.p} currency={cur} href={'#' + x.id} soldOut={x.sold} onAdd={async () => { log('add', x.id); await wait(500); if (x.id === 'b' && !(window as any).ok) throw new Error('no') }} />)}</div>}</main> }
export const Tick = () => { const [t, setT] = useState<any>({ title: 'Night', details: [{ label: 'Date', value: '14 Feb' }], code: 'https://a.b/1', number: 'N1' }); (window as any).S = { setT }
  return <main className="p-6 text-center uppercase"><GlassTicket className="max-w-lg" {...t}>{t.kids && <GlassButton>Add to wallet</GlassButton>}</GlassTicket><GlassTicket className="mt-4 max-w-lg" {...t} variant="glass" status="used" /></main> }
export const Rec = () => { const [r, setR] = useState<any>({ items: [] }), [here, setHere] = useState(true); (window as any).S = { setR, setHere }
  return <main className="p-6">{here && <GlassReceipt title="Shop" details={[{ label: 'Order', value: 'N-1', copy: true }]} {...r} />}</main> }
export const Clock = () => { const [at, setAt] = useState<any>(new Date(2026, 0, 1, 9, 5)), [here, setHere] = useState(true); (window as any).S = { setAt, setHere }
  return <main className="p-6">{here && <GlassFlipClock aria-label="T" at={at} className="w-80" />}<GlassFlipClock aria-label="U" at={at} label="Tbilisi" timeZone="Asia/Tbilisi" locale="ja" hour12 /></main> }
export const Call = () => { const [on, setOn] = useState(true), [m, setM] = useState(false); (window as any).S = { setOn }
  return <main className="p-6">{on ? <GlassCallControls startedAt={Date.now() - 5000}><GlassCallControl kind="microphone" pressed={m} onPressedChange={(x) => { log('mic', x); setM(x) }} /><GlassCallControl kind="camera" onPressedChange={(x) => log('cam', x)} /><GlassCallAction kind="leave" onAction={async () => { log('leave'); await wait(400); setOn(false) }} /><GlassCallAction kind="answer" onAction={() => { log('answer') }} /></GlassCallControls> : <button onClick={() => { log('again'); setOn(true) }}>Call again</button>}</main> }
export const Down = () => { const [here, setHere] = useState(true); (window as any).S = { setHere }
  return <main className="p-6">{here && <GlassDownloadButton filename="a.txt" onDownload={async ({ signal, progress }) => { log('start'); signal.addEventListener('abort', () => log('stopped')); for (let i = 0; i < 10; i++) { progress(i / 10); await wait(120); signal.throwIfAborted() } return new Blob(['x']) }} onDownloaded={() => log('done')} />}</main> }
