import { useEffect, useRef, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

const w = () => window as any
/** A page's own camera: a drawn picture; what reads the codes says what the test puts in window.codes. */
function useCamera() {
  const [stream, setStream] = useState<MediaStream>()
  useEffect(() => {
    const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!
    let i = 0
    const t = setInterval(() => { x.fillStyle = '#887766'; x.fillRect(0, 0, 960, 720); x.fillStyle = '#fff'; x.fillRect(300, 300, 300, 120); x.fillStyle = '#111'; x.fillRect(310 + (i++ % 2), 310, 40, 100) }, 40)
    x.fillRect(0, 0, 9, 9)
    setStream(c.captureStream())
    return () => clearInterval(t)
  }, [])
  return stream
}
const reader = { detect: async () => (w().codes ?? []).map((v: string, i: number) => ({ rawValue: v, format: 'ean_13', boundingBox: { x: 300, y: 300 + i * 150, width: 300, height: 120 } })) }

/** A till: a dialog that scans one and closes; what was scanned is a row. */
export function Till() {
  const stream = useCamera()
  const [open, setOpen] = useState(false)
  const [rows, setRows] = useState<string[]>([])
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">Goods in</h1>
      <GlassDialog open={open} onOpenChange={setOpen}>
        <GlassDialogTrigger asChild><GlassButton>Scan</GlassButton></GlassDialogTrigger>
        <GlassDialogContent><GlassDialogTitle>Scan the box</GlassDialogTitle>
          <GlassBarcodeScanner defaultActive stream={stream} detector={reader} onScan={({ value }) => { setRows((r) => [...r, value]); setOpen(false) }} />
        </GlassDialogContent>
      </GlassDialog>
      <ul id="rows">{rows.map((r, i) => <li key={i}>{r}</li>)}</ul>
    </div>
  )
}
/** On the page, one after the other, with a field of the page's own that shows it. */
export function Gate() {
  const stream = useCamera()
  const [last, setLast] = useState('')
  const [n, setN] = useState(0)
  const [cont, setCont] = useState(false)
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-4">
      <GlassTabs aria-label="How" options={[{ value: 'one', label: 'One' }, { value: 'many', label: 'Many' }] as any} value={cont ? 'many' : 'one'} onChange={(v: any) => setCont(v === 'many')} onValueChange={(v: any) => setCont(v === 'many')} />
      <GlassBarcodeScanner stream={stream} detector={reader} continuous={cont} onScan={({ value }) => { setLast(value); setN((x) => x + 1) }} onActiveChange={(a) => { w().acts = [...(w().acts ?? []), a] }} />
      <GlassInput aria-label="Ticket" value={last} onValueChange={setLast} className="w-full" />
      <p id="n">{n}</p>
    </div>
  )
}
const CARDS = [['der Hund', 'the dog'], ['das Haus', 'the house'], ['die Straße', 'the street'], ['die Geschwindigkeitsbegrenzung', 'the speed limit']]
/** Words to learn: the next one comes with its front up. */
export function Learn() {
  const [i, setI] = useState(0)
  const [known, setKnown] = useState(0)
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-4">
      <p id="k">{i + 1} of 4, {known} known</p>
      <GlassFlipCard key={i} aria-label={CARDS[i][0]} className="h-56 w-72 max-w-full p-5" front={<p className="grid h-full place-items-center text-2xl font-semibold">{CARDS[i][0]}</p>} back={<div className="flex h-full flex-col justify-between"><p className="pe-8 text-xl">{CARDS[i][1]}</p><GlassButton size="sm" onClick={() => { setKnown(known + 1); setI((i + 1) % 4) }}>I knew it</GlassButton></div>} />
      <GlassButton onClick={() => setI((i + 1) % 4)}>Next</GlassButton>
    </div>
  )
}
/** A grid of people: a picture, a link, a form on the back. */
export function Team() {
  const [sent, setSent] = useState('')
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <GlassFlipCard id="f1" aria-label="Ana" className="p-5" front={<div><h3 className="pe-8 font-semibold">Ana Beridze</h3><p>Boats and jeeps. <a href="#ana" className="underline">Her page</a></p></div>} back={<ul className="pe-8"><li>ana@example.com</li><li>+995 555 010 203</li><li>Tbilisi</li><li>Mornings</li></ul>} />
      <GlassFlipCard id="f2" aria-label="Write" className="p-5" front={<h3 className="pe-8 font-semibold">Write to us</h3>} back={<form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setSent(String(new FormData(e.currentTarget).get('t'))) }}><GlassInput name="t" required aria-label="Text" className="w-full" /><GlassButton type="submit" size="sm">Send</GlassButton></form>} />
      <p id="sent">{sent}</p>
    </div>
  )
}
export function Tilt() {
  const [n, setN] = useState(0)
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
        {['Porto', 'Tbilisi', 'Oslo'].map((c, i) => <GlassTiltCard key={c} id={`t${i}`} className="p-5"><GlassTiltLayer><h3 className="text-lg font-semibold">{c}</h3></GlassTiltLayer><p>Three nights, two trains.</p><GlassButton size="sm" onClick={() => setN((x) => x + 1)}>Book {c}</GlassButton></GlassTiltCard>)}
      </div>
      <a id="link" href="#whole" className="block w-72"><GlassTiltCard className="p-5">All of it a link</GlassTiltCard></a>
      <GlassTiltCard id="pic" variant="bare" className="w-64"><div className="h-40 rounded-[28px] bg-[#0a84ff]" /></GlassTiltCard>
      <p id="n">{n}</p>
      <div className="h-[900px]" />
    </div>
  )
}
const DEF: Record<string, string> = { Search: 'mod+k', 'New note': 'alt+n', Share: '' }
/** Settings in a dialog, with a way back to the defaults and a form that is sent. */
export function Keys() {
  const [open, setOpen] = useState(false)
  const [b, setB] = useState(DEF)
  const [ran, setRan] = useState('')
  useEffect(() => { const f = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); setRan((x) => x + 'k') } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  return (
    <div className="flex flex-col gap-4">
      <p id="b">{JSON.stringify(b)}</p><p id="ran">{ran}</p>
      <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger asChild><GlassButton>Shortcuts</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Shortcuts</GlassDialogTitle>
        <div className="flex flex-col gap-3">{Object.keys(DEF).map((a) => <GlassField key={a} name={a}><GlassFieldLabel>{a}</GlassFieldLabel><GlassShortcutRecorder className="w-full" value={b[a]} onValueChange={(k) => setB((x) => ({ ...x, [a]: k }))} refuse={(k) => { const o = Object.keys(b).find((x) => x !== a && b[x] === k); return o && `Used by ${o}` }} /></GlassField>)}
        <GlassButton onClick={() => setB(DEF)}>Reset all</GlassButton></div>
      </GlassDialogContent></GlassDialog>
      <form id="f" className="flex w-80 flex-col gap-3" onSubmit={(e) => { e.preventDefault(); w().form = Object.fromEntries(new FormData(e.currentTarget)) }}>
        <GlassField name="title"><GlassFieldLabel>Title</GlassFieldLabel><GlassInput className="w-full" clearable defaultValue="Hello" /></GlassField>
        <GlassField name="open"><GlassFieldLabel>Open it with</GlassFieldLabel><GlassShortcutRecorder className="w-full" required /><GlassFieldHint>Anywhere on the page.</GlassFieldHint><GlassFieldError match="valueMissing">Record one.</GlassFieldError></GlassField>
        <GlassField name="other"><GlassFieldLabel>Hide it with</GlassFieldLabel><GlassShortcutRecorder className="w-full" defaultValue="mod+shift+h" /></GlassField>
        <div className="flex gap-2"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></div>
      </form>
    </div>
  )
}
