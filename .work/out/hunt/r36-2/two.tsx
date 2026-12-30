// Steps 2 to 4 for Time Zone Picker, Treemap, Number Keypad, Footer.
import { useState } from 'react'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassTreemap, type GlassTreemapNode } from '@/components/liquid-glass/glass-treemap'
const w = window as any
const log = (k: string, v?: unknown) => (w.log ??= []).push(v === undefined ? k : `${k} ${JSON.stringify(v)}`)
export const Zone = () => {
  const [on, show] = useState(true); const [zone, set] = useState<string | null>('Europe/Berlin'); const [sheet, open] = useState(false); const [zones, only] = useState<string[]>(); w.show = show; w.sheet = open; w.only = only; w.set = set; w.zone = zone
  return <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }} className="grid w-80 gap-4">{on && <GlassTimeZonePicker name="a" aria-label="A" zones={zones} value={zone} onValueChange={(z) => { log('a', z); set(z) }} />}{on && <GlassTimeZonePicker name="b" aria-label="B" defaultValue="Asia/Tokyo" onValueChange={(z) => log('b', z)} />}<GlassTimeZonePicker name="c" aria-label="C" defaultValue="local" /><button type="reset">Reset</button><button>Send</button>
    <GlassSheet open={sheet} onOpenChange={open}><GlassSheetContent><GlassSheetTitle>Zone</GlassSheetTitle><GlassTimeZonePicker aria-label="D" value={zone} onValueChange={(z) => { log('d', z); set(z) }} /></GlassSheetContent></GlassSheet></form>
}
const D: Record<string, GlassTreemapNode[]> = { none: [], one: [{ label: 'Rent', value: 10 }], many: Array.from({ length: 12 }, (_, i) => ({ label: `Shop ${i}`, value: 100 - 8 * i })), less: Array.from({ length: 12 }, (_, i) => ({ label: `Shop ${i}`, value: 100 - 8 * i })).filter((_, i) => i !== 0), zero: [{ label: 'Rent', value: 0 }], groups: [{ label: 'A', children: [{ label: 'x', value: 3 }, { label: 'y', value: 2 }] }, { label: 'B', children: [{ label: 'x', value: 4 }] }], same: [{ label: 'Rent', value: 3 }, { label: 'Rent', value: 5 }], sorted: Array.from({ length: 12 }, (_, i) => ({ label: `Shop ${11 - i}`, value: 100 - 8 * (11 - i) })) }
export const Map2 = () => {
  const [k, set] = useState('many'); const [on, show] = useState(true); const [a, act] = useState<number | null>(null); w.set = set; w.show = show; w.act = act; w.a = a
  return <div className="grid w-[30rem] gap-6">{on && <GlassTreemap data={D[k]} aria-label="One" height={200} active={a} onActiveChange={(i) => { log('active', i); act(i) }} />}<GlassTreemap data={D.many} aria-label="Two" height={200} /></div>
}
export const Pin = () => {
  const [v, set] = useState(''); const [n, again] = useState(0); const [on, show] = useState(true); w.show = show; w.v = v; w.again = () => again((x) => x + 1)
  return <div className="flex gap-6">{on && <GlassNumberKeypad maxLength={4} value={v} onValueChange={(x) => { log('v', x); set(x) }} onComplete={(x) => { log('done', x); set('') }} labels={{ pad: 'Pin' }} />}{on && <GlassNumberKeypad key={n} maxLength={4} onComplete={(x) => { log('own', x); again((y) => y + 1) }} labels={{ pad: 'Own' }} />}</div>
}
export const Amount = () => <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}><GlassNumberKeypad type="decimal" name="sum" defaultValue="5" onValueChange={(x) => log('v', x)} /><button type="reset">Reset</button><button>Send</button></form>
export const Foot = () => {
  const [open, set] = useState(false); const [on, show] = useState(true); const [n, add] = useState(2); w.show = show; w.add = add
  return <div id="foot" className="w-[20rem]">{on && <><GlassFooter><GlassFooterBrand asChild><a href="#home">Wayfare</a></GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Company" open={open} onOpenChange={(o) => { log('open', o); set(o) }}>{Array.from({ length: n }, (_, i) => <GlassFooterLink key={i} href={`#l${i}`}>Link {i}</GlassFooterLink>)}</GlassFooterGroup><GlassFooterGroup title="Help"><GlassFooterLink href="#h">Contact</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026</GlassFooterEnd></GlassFooter></>}</div>
}
