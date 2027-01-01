'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const sides = (colour: string, n: number) => Array.from({ length: n }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><path fill="${colour}" d="M0 0h400v400H0z"/><text x="200" y="220" font-size="90" text-anchor="middle" fill="#fff">${Math.round((i * 360) / n)}</text></svg>`)}`)
/** A tailor's dummy: another cloth has more or fewer photos. */
export const Viewer = () => {
  const [cloth, setCloth] = useState('wool'), [late, setLate] = useState(true), [angle, setAngle] = useState(90)
  useEffect(() => { const t = setTimeout(() => setLate(false), 1200); return () => clearTimeout(t) }, [])
  const pics: any = { wool: sides('#7a4', 36), silk: sides('#a47', 8), felt: sides('#47a', 1) }
  return <div className="w-72 space-y-3"><GlassTabs aria-label="Cloth" value={cloth} onValueChange={setCloth} options={['wool', 'silk', 'felt'].map((v) => ({ value: v, label: v }))} /><GlassViewer360 alt="A coat" images={late ? [] : pics[cloth]} value={angle} onValueChange={(a) => { log('a' + a); setAngle(a) }} onValueCommit={(a) => log('c' + a)} /><p data-testid="a">{angle}</p>
    <GlassDialog><GlassDialogTrigger>Larger</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>The coat</GlassDialogTitle><GlassViewer360 alt="A coat, large" images={pics[cloth]} value={angle} onValueChange={setAngle} className="w-full" /></GlassDialogContent></GlassDialog></div>
}
/** A genealogist's cards: a card with a select, a switch and a field on it. */
export const Tilt = () => { const [v, setV] = useState('a'), [on, setOn] = useState(false), [n, setN] = useState('Otar'); return <div className="space-y-4 p-6"><GlassTiltCard tilt={20} className="w-80 space-y-3 p-5"><GlassTiltLayer depth={40}><p className="text-xl font-semibold">{n}, born 1871</p></GlassTiltLayer><GlassSelect label="Branch" value={v} onValueChange={(x: any) => { log(x); setV(x) }} options={[{ value: 'a', label: 'Mother' }, { value: 'b', label: 'Father' }]} /><GlassToggle aria-label="Living" pressed={on} onPressedChange={(c: any) => { log('on ' + c); setOn(c) }}>Living</GlassToggle><GlassInput aria-label="Name" value={n} onChange={(e: any) => setN(e.target.value)} className="w-full" /></GlassTiltCard></div> }
/** A bakery's list of goods: the icons come from a server. */
const P = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const ALL = Array.from({ length: 400 }, (_, i) => ({ name: `Bread${i}Icon`, icon: P(`M4 ${4 + (i % 16)}h16M${4 + (i % 13)} 4v16`), group: ['Bread', 'Cake', 'Drinks', 'Tools'][i % 4], keywords: i === 77 ? ['rye'] : [] }))
export const Icons = () => { const [icons, setIcons] = useState<any[]>([]), [v, setV] = useState<string | null>('Bread333Icon'); useEffect(() => { const t = setTimeout(() => setIcons(ALL), 1200); return () => clearTimeout(t) }, []); return <div className="space-y-4"><GlassIconPicker aria-label="Icon" icons={icons} value={v} onValueChange={(x) => { log('i ' + x); setV(x) }} closeOnSelect={false} /><GlassSoftButton onClick={() => setV('Gone')}>Old one</GlassSoftButton><p data-testid="v">{String(v)}</p><GlassIconPanel icons={icons} value={v} onValueChange={(x) => { log('p ' + x); setV(x) }} className="w-96" /></div> }
/** A court's calendar: a case number, whose shape follows the court. */
export const Mask = () => { const [court, setCourt] = useState('civil'), [v, setV] = useState(''), ref = useRef<HTMLInputElement>(null); return <div className="w-80 space-y-3"><GlassTabs aria-label="Court" value={court} onValueChange={setCourt} options={['civil', 'family'].map((c) => ({ value: c, label: c }))} /><GlassMaskedInput ref={ref} aria-label="Case" mask={court === 'civil' ? '@-####/20##' : '##-FAM-***'} uppercase value={v} onValueChange={(n, m) => { log(`${n}|${m.text}|${m.complete}`); setV(n) }} className="w-full" /><div className="flex gap-2"><GlassSoftButton onClick={() => { setV('K0042' + '26'); ref.current?.focus() }}>Example</GlassSoftButton><GlassSoftButton onClick={() => { setV(''); ref.current?.focus() }}>Empty</GlassSoftButton></div><p data-testid="v">{v}</p></div> }
/** A hotel-less till: one keyboard under all kinds of fields. */
export const Keys = () => { const [tags, setTags] = useState<string[]>([]); return <div className="grid max-w-3xl gap-3 sm:grid-cols-2"><GlassPhoneInput aria-label="Phone" defaultCountry="GE" className="w-full" /><GlassOtpInput aria-label="Code" length={4} onValueChange={(v: any) => log('otp ' + v)} /><GlassTagsInput aria-label="Tags" value={tags} onValueChange={(t: any) => { log('tags ' + t); setTags(t) }} className="w-full" /><GlassSearch label="Search" layers={[{ value: "a", label: "Goods", items: [{ value: "okra", label: "Okra" }, { value: "oats", label: "Oats" }] }] as any} onAction={(i: any) => log("go " + i.value)} className="w-full" /><GlassInput aria-label="Price" type="number" step="0.1" className="w-full" /><div aria-label="Note" role="textbox" contentEditable suppressContentEditableWarning className="min-h-10 rounded-xl border p-2" /><div className="sm:col-span-2"><GlassVirtualKeyboard extra={['.']} className="w-full" /></div></div> }
/** A sound archive: reels in two boxes, and a late one. */
export const Reels = () => { const [f, setF] = useState<string[]>([]), [box, setBox] = useState('a'), [on, setOn] = useState<string | null>(null); useEffect(() => setF([quiet(3), quiet(4), quiet(70)]), []); const all = ['Rain 1931', 'The last tram, recorded by somebody whose name was not kept', 'A market'].map((title, i) => ({ id: 't' + i, title, artist: i ? 'Unknown' : undefined, src: f[i] ?? '', disabled: false })); return <div className="w-80 space-y-3"><GlassTabs aria-label="Box" value={box} onValueChange={setBox} options={['a', 'b'].map((v) => ({ value: v, label: v }))} /><GlassPlaylist tracks={box === 'a' ? all : [...all].reverse().map((t, i) => (i === 1 ? { ...t, disabled: true } : t))} value={on} onValueChange={(v) => { log('on ' + v); setTimeout(() => setOn(v), 120) }} defaultShuffle={false} /></div> }
