import { useEffect, useRef, useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import D1 from '@/docs/demos/glass-barcode-scanner-basic'
import D2 from '@/docs/demos/glass-barcode-scanner-list'
import D3 from '@/docs/demos/glass-barcode-scanner-field'
import D4 from '@/docs/demos/glass-flip-card-basic'
import D5 from '@/docs/demos/glass-flip-card-actions'
import D6 from '@/docs/demos/glass-flip-card-pictures'
import D7 from '@/docs/demos/glass-dock-basic'
import D8 from '@/docs/demos/glass-dock-apps'
export const Demos = () => <div className="grid gap-8 justify-items-center"><D1 /><D2 /><D3 /><D4 /><D5 /><D6 /><D7 /><D8 /></div>
const Site = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mx-auto max-w-3xl pb-40">
    <header className="flex items-center justify-between py-3"><strong>{title}</strong><GlassButton size="sm">Account</GlassButton></header>
    <h1 className="py-4 text-2xl font-semibold">{title}</h1>
    {children}
    <p className="py-6">Our opening hours are nine to six, every day but Sunday. Write to us when something is missing.</p>
    <footer className="py-6 text-sm opacity-70">© 2026 Harbour Hall</footer>
  </div>
)
const w = () => window as any
const reader: GlassBarcodeDetector = { detect: async () => (w().codes ?? []).map(([rawValue, x, y]: any) => ({ rawValue, format: 'qr_code', boundingBox: { x, y, width: 120, height: 120 } })) }
const GUESTS: Record<string, string> = { 'T-1': 'Ana Beridze', 'T-2': 'Tom Webb', 'T-3': 'Maximiliane Oberleitner-Schmidt' }
/** A door: guests are let in one after the other; the list is kept in localStorage. */
export const Door = () => {
  const [inside, setInside] = useState<string[]>(() => JSON.parse(localStorage.getItem('in') ?? '[]'))
  const [bad, setBad] = useState('')
  useEffect(() => localStorage.setItem('in', JSON.stringify(inside)), [inside])
  return (
    <Site title="Guests at the door">
      <GlassToaster />
      <GlassBarcodeScanner
        continuous
        detector={async () => { await new Promise((r) => setTimeout(r, 300)); return reader }}
        className="mx-auto w-full max-w-md"
        onScan={({ value }) => {
          const name = GUESTS[value.toUpperCase()]
          if (!name) return setBad(value)
          setBad('')
          if (inside.includes(name)) return void toast(`${name} is in already`)
          setInside((all) => [...all, name]); toast.success(`${name} is in`)
        }}
      />
      {bad && <p role="alert">Nobody has {bad}</p>}
      <GlassPanel className="mt-4 p-4"><h2>In: {inside.length}</h2><ul data-in="">{inside.map((n) => <li key={n}>{n}</li>)}</ul></GlassPanel>
    </Site>
  )
}
/** One parcel: scan, see what it is, take another. */
export const Parcel = () => {
  const [code, setCode] = useState<string | null>(null)
  const [tab, setTab] = useState('scan')
  return (
    <Site title="Track a parcel">
      <form onSubmit={(e) => { e.preventDefault(); w().sent = (w().sent ?? 0) + 1 }}>
        <GlassTabs aria-label="Way" value={tab} onValueChange={setTab} options={[{ value: 'scan', label: 'Scan' }, { value: 'help', label: 'Help' }]} />
        <div hidden={tab !== 'scan'}><GlassBarcodeScanner className="mt-4 h-96 w-full" detector={reader} onScan={({ value }) => setCode(value)} onActiveChange={(on) => ((w().act ??= []).push(on))} /></div>
        {tab === 'help' && <p>Hold the label flat.</p>}
      </form>
      <p data-code="">{code}</p>
    </Site>
  )
}
export const Usage = () => <Site title="Usage"><GlassBarcodeScanner onScan={({ value, format }) => ((w().got ??= []).push(value, format))} /></Site>
const WORDS = [['Saudade', 'A longing'], ['Mar', 'The sea'], ['Ponte', 'A bridge']]
export const Cards = () => {
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  return (
    <Site title="Words of the day">
      <GlassFlipCard aria-label="Word" className="h-56 w-full max-w-80 p-5" flipped={flipped} onFlippedChange={setFlipped}
        front={<p className="pe-8 text-2xl font-semibold">{WORDS[i][0]}</p>}
        back={<div><p className="pe-8">{WORDS[i][1]}</p><GlassSoftButton onClick={() => { setI((i + 1) % 3); setFlipped(false) }}>Next word</GlassSoftButton></div>} />
    </Site>
  )
}
export const Pay = () => (
  <Site title="Pay"><form onSubmit={(e) => { e.preventDefault(); w().form = Object.fromEntries(new FormData(e.currentTarget)) }}>
    <GlassFlipCard aria-label="Your card" className="h-56 w-80 p-5" front={<label className="block pe-10">Number<GlassInput name="number" required /></label>} back={<label className="block pe-10">Code<GlassInput name="code" required /></label>} />
    <GlassButton type="submit" className="mt-4">Pay</GlassButton></form></Site>
)
export const Apps = () => {
  const [open, setOpen] = useState<string[]>(() => JSON.parse(localStorage.getItem('open') ?? '["mail"]'))
  useEffect(() => localStorage.setItem('open', JSON.stringify(open)), [open])
  const start = async (id: string) => { if (id === 'notes' && !open.includes(id)) await new Promise((r) => setTimeout(r, 900)); setOpen((o) => [...new Set([...o, id])]) }
  return (
    <Site title="Desk">
      <p>{open.join(', ')}</p>{Array.from({ length: 30 }, (_, i) => <p key={i} className="py-2">Line {i} of the letters of today, which one reads down to the end.</p>)}
      <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
        <GlassDockItem label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} badge={3} running={open.includes('mail')} onSelect={() => start('mail')} />
        <GlassDockItem label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} running={open.includes('notes')} onSelect={() => start('notes')} />
        <GlassDockItem label="Calendar" icon={<HugeiconsIcon icon={Calendar03Icon} />} badge="New" color="#df2530" running={open.includes('cal')} onSelect={() => start('cal')} />
        <GlassDockItem label="Music" icon={<HugeiconsIcon icon={MusicNote03Icon} />} running={open.includes('music')} onSelect={() => start('music')} />
        <GlassDockItem label="Song" onSelect={() => start('song')}><img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='50'%3E%3Crect width='80' height='50' fill='teal'/%3E%3C/svg%3E" /></GlassDockItem>
        <GlassDockSeparator />
        <GlassDockItem label="Help" icon={<HugeiconsIcon icon={Note01Icon} />} asChild><a href="#help" /></GlassDockItem>
      </GlassDock>
    </Site>
  )
}
