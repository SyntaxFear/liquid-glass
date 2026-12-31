import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const DATA = { id: 4120, status: 'paid', items: [{ sku: 'LAMP-02', price: 48.5 }], ship: { to: { city: 'Tbilisi', zip: '0105' }, 'a/b': { x: 1 } }, when: new Date(0), big: 12n, m: new Map([['alpha', { beta: 2 }]]), s: new Set([1, 2]), u: undefined, note: 'long '.repeat(80) }
export const JUsage = () => <GlassJsonViewer title="order.json" data={{ id: 4120, status: 'paid', items: [{ sku: 'LAMP-02', price: 48.5 }] }} />
export const JAll = () => {
  const [open, setOpen] = useState<string[]>(['/ship'])
  return <div className="max-w-lg"><GlassJsonViewer title="order.json" data={DATA} search="Find" expanded={open} onExpandedChange={(e) => { log('opened')(e); setOpen(e) }} size="lg" className="h-80 w-full" countLabel={(n, k) => `${n} ${k}`} foundLabel={(n) => `${n} hits`} noMatchLabel="Nothing" copyLabel="Alles" copyRowLabel="Zeile" /></div>
}
const BIG = Array.from({ length: 100000 }, (_, i) => ({ id: i, name: `Row ${i}`, tags: ['a', 'b'] }))
export const JBig = () => <GlassJsonViewer aria-label="Rows" data={BIG} search="Find" size="sm" />
const own: any = { name: 'self' }; own.me = own
export const JOdd = () => <div className="grid gap-4"><GlassJsonViewer aria-label="deep" data={{ own, a: { b: { c: { d: 1 } } } }} defaultExpanded={Infinity} circularLabel="Kreis" copy={false} variant="bare" /><GlassJsonViewer aria-label="ptr" data={DATA} defaultExpanded={['/ship', '/ship/a~1b', '/items']} /></div>

function Statistics() { return <p>STATS ON</p> }
const CATS = [
  { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
  { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
]
export function CUsage() {
  const { choice, ask, forget } = useCookieConsent()
  const [more, setMore] = useState(false); const [v, setV] = useState(1)
  w.choice = choice
  return (
    <>
      <a href="#x">First link</a>
      <GlassCookieConsent version={v} policy={<a href="/privacy">Read more</a>} categories={more ? [...CATS, { id: 'maps', label: 'Maps' }] : CATS} onConsent={log('consent')} />
      {choice?.statistics && <Statistics />}
      <GlassButton onClick={ask}>Cookies</GlassButton>
      <button onClick={forget}>forget</button><button onClick={() => setMore(true)}>more</button><button onClick={() => setV(2)}>v2</button>
      <button onClick={() => log('under')(1)}>under</button>
    </>
  )
}
export function COwn() {
  const [c, setC] = useState<Record<string, boolean> | null>(null); const { ask } = useCookieConsent({ storageKey: 'mine' })
  return <><GlassCookieConsent storageKey="mine" align="end" className="max-w-sm" choice={c} onConsent={setC} categories={[...CATS, { id: 'ads', label: 'Adverts' }]} labels={{ title: 'Kekse', accept: 'Ja', reject: 'Nein', choose: 'Wählen', save: 'Sichern', close: 'Zu' }}>Zwei Sätze.</GlassCookieConsent><p id="c">{JSON.stringify(c)}</p><GlassButton onClick={ask}>Cookies</GlassButton></>
}
export const COne = () => <GlassCookieConsent categories={[CATS[0]]} labels={{ ok: 'Fine' }} storageKey="one" onConsent={log('one')} days={1} />

const wait = (ms: number, bad?: boolean) => new Promise<void>((r, j) => setTimeout(bad ? () => j(new Error('no')) : r, ms))
export const HAll = () => {
  const [off, setOff] = useState(false)
  return <div className="flex flex-wrap items-center gap-4 p-4">
    <GlassHoldButton pendingLabel="Deleting" successLabel="Deleted" onConfirm={() => { log('a')(performance.now()); return wait(500) }}>Hold to delete</GlassHoldButton>
    <GlassHoldButton variant="soft" errorLabel="Did not work" onConfirmError={log('err')} onConfirm={() => { log('b')(1); return wait(300, true) }}>Hold to leave</GlassHoldButton>
    <GlassHoldButton tone="blue" duration={600} resetAfter={800} successLabel="Sent" onConfirm={log('c')}>Hold to send</GlassHoldButton>
    <GlassHoldButton icon={<b>x</b>} iconOnly tone="orange" size="lg" onConfirm={log('d')}>Hold to stop</GlassHoldButton>
    <GlassHoldButton disabled={off} againLabel="Noch einmal" onConfirm={log('e')}>Hold e</GlassHoldButton>
    {(['sm', 'md', 'lg'] as const).map((s) => <span key={s} className="flex gap-2"><GlassHoldButton size={s} onConfirm={() => {}}>{`g ${s}`}</GlassHoldButton><GlassHoldButton variant="soft" size={s} onConfirm={() => {}}>{`s ${s}`}</GlassHoldButton></span>)}
    <button onClick={() => setTimeout(() => setOff(true), 700)}>off soon</button>
  </div>
}
