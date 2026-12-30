import type { ReactNode } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { useState } from 'react'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
const [Keypad, Cart, Wheel, Wheels, Country] = (() => {

const w = (typeof window === 'undefined' ? {} : window) as any
function rig(C: any, base: any, cases: Record<string, any>) {
  return function Scene() {
    const names = Object.keys(cases)
    const [s, set] = useState({ n: names[0], k: 0 })
    w.H = { names, go: (n: string) => set((x) => ({ ...x, n })), fresh: (n: string) => set((x) => ({ n, k: x.k + 1 })) }
    const { wrap, ...props } = { ...base, ...cases[s.n] }
    return (
      <div data-ground="" className="relative min-h-[600px] p-6">
        <div className="absolute top-10 left-10 h-40 w-56 rounded-full bg-orange-400" /><div className="absolute top-52 left-48 h-56 w-40 bg-sky-500" />
        <div data-above="" className="shrink-0" />
        <div data-box="" className="relative"><C key={s.k} {...props} /></div>
      </div>
    )
  }
}
const noop = () => {}
const Keypad = rig(GlassNumberKeypad, { value: '12', onValueChange: noop }, {
  a: {}, decimal: { type: 'decimal', value: '1.5' }, phone: { type: 'phone', letters: true }, sm: { size: 'sm' }, lg: { size: 'lg', letters: true }, off: { disabled: true }, ar: { locale: 'ar-EG', type: 'decimal' }, corner: { corner: <GlassButton size="sm">Exit</GlassButton> }, full: { maxLength: 2 }, tall: { className: 'h-96 w-full' },
})
const pic = <GlassImage src={`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#2b7a99" d="M0 0h64v64H0z"/></svg>')}`} alt="" />
const L = [{ id: 'a', title: 'Mug', description: 'Blue', media: pic, price: 24, originalPrice: 32, quantity: 2 }, { id: 'b', title: 'Lamp', price: 89.5, max: 3 }]
const Cart = rig(GlassShoppingCart, { items: L, onQuantityChange: noop, onRemove: noop, onCheckout: noop, className: 'max-w-sm', adjustments: [{ label: 'Delivery', amount: 4.5 }] }, {
  a: {}, empty: { items: [] }, double: { items: [...L, ...L.map((x) => ({ ...x, id: x.id + '2' }))] }, turned: { items: [...L].reverse() }, sold: { items: [{ ...L[0], soldOut: true }, L[1]] }, eur: { currency: 'JPY', locale: 'ja' }, noadj: { adjustments: [] }, nullp: { items: [{ ...L[0], price: null }, L[1]] }, bare: { variant: 'bare' }, read: { onQuantityChange: undefined, onRemove: undefined }, notitle: { title: null }, scroll: { className: 'max-w-sm max-h-72' },
})
const Wheel = rig(GlassWheelPicker, { 'aria-label': 'Size', options: ['Small', 'Medium', 'Large', 'Huge'], value: 'Medium', onValueChange: noop }, {
  a: {}, val: { value: 'Huge' }, none: { value: null }, nums: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], value: 9, unit: 'kg' }, long: { options: ['A very long entry of words', 'Medium', 'Small', 'x'] }, empty: { options: [] }, loop: { loop: true }, off: { disabled: true }, unit: { unit: 'size' }, turned: { options: ['Huge', 'Large', 'Medium', 'Small'] }, dis: { options: ['Small', { value: 'Medium', label: 'Mittel' }, { value: 'Large', disabled: true }, 'Huge'] },
})
function Two({ n = 2, ...p }: any) { return <GlassWheelPicker aria-label="Time" {...p}>{Array.from({ length: n }, (_, i) => <GlassWheel key={i} aria-label={`w${i}`} unit={['h', 'min', 's'][i]} options={Array.from({ length: 24 }, (_, i) => i)} loop value={(i + 1) * 5} />)}</GlassWheelPicker> }
const Wheels = rig(Two, {}, { a: {}, one: { n: 1 }, three: { n: 3 }, wide: { className: 'w-full' } })
const Country = rig(GlassCountryPicker, { value: 'FR', onValueChange: noop, 'aria-label': 'C' }, {
  a: {}, none: { value: null }, ka: { locale: 'ka', value: 'GE' }, sm: { size: 'sm' }, lg: { size: 'lg', clearable: true }, off: { disabled: true }, only: { countries: ['DE'], value: 'FR' }, wide: { className: 'w-full' }, unknown: { value: 'XX' },
})

return [Keypad, Cart, Wheel, Wheels, Country]
})()
export { Keypad, Cart, Wheel, Wheels, Country }
const [Center, Hold, Joy, Panel, Icon, Testi, Short, IconOpen] = (() => {
const w = (typeof window === 'undefined' ? {} : window) as any
function rig(C: any, base: any, cases: Record<string, any>) {
  return function Scene() {
    const names = Object.keys(cases)
    const [s, set] = useState({ n: names[0], k: 0 })
    w.H = { names, go: (n: string) => set((x) => ({ ...x, n })), fresh: (n: string) => set((x) => ({ n, k: x.k + 1 })) }
    const { wrap, ...props } = { ...base, ...cases[s.n] }
    return (
      <div data-ground="" className="relative min-h-[600px] p-6">
        <div className="absolute top-10 left-10 h-40 w-56 rounded-full bg-orange-400" /><div className="absolute top-52 left-48 h-56 w-40 bg-sky-500" />
        <div data-above="" className="shrink-0" />
        <div data-box="" className="relative"><C key={s.k} {...props} /></div>
      </div>
    )
  }
}
const noop = () => {}
const Dot = ({ r = 8 }: any) => <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r={r} fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const Sq = () => <svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 5h14v14H5z" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
function CC({ on = true, v = 60, cols = 2, more = false, less = false, tone = 'blue', orient = 'vertical', off = false, group = true, ...p }: any) {
  return <GlassControlCenter aria-label="C" {...p}>
    {group && <GlassControlGroup label="Net"><GlassControlToggle label="Plane" tone="orange" icon={<Sq />} pressed={!on} /><GlassControlToggle label="Wifi" icon={<Dot />} pressed={on} /><GlassControlToggle label="Mob" tone="green" icon={<Dot r={5} />} pressed={on} />{!less && <GlassControlToggle label="Blue" icon={<Sq />} pressed={false} />}</GlassControlGroup>}
    <GlassControlSlider label="Bright" icon={<Dot />} value={v} orientation={orient} tone={tone} disabled={off} />
    <GlassControlSlider label="Vol" icon={<Sq />} value={100 - v} columns={2} rows={2} />
    <GlassControlToggle columns={cols} label="Focus" description={on ? 'Until 6 pm' : 'Off'} icon={<Dot />} pressedIcon={<Sq />} pressed={on} disabled={off} tone={tone} />
    <GlassControlButton columns={cols} rows={cols === 1 ? 1 : cols - 1} label="Camera" icon={<Sq />} />
    {more && <GlassControlTile label="Now">Playing</GlassControlTile>}
  </GlassControlCenter>
}
const Center = rig(CC, {}, { a: {}, off1: { on: false }, v: { v: 5 }, cols1: { cols: 1 }, cols3: { cols: 3 }, more: { more: true }, less: { less: true, tone: 'green' }, horiz: { orient: 'horizontal' }, dis: { off: true }, glass: { variant: 'glass' }, bare: { variant: 'bare' }, wide: { className: 'w-[560px]' }, nogroup: { group: false } })
const Hold = rig(GlassHoldButton, { children: 'Hold to delete', onConfirm: noop }, { a: {}, words: { children: 'Halten, um das Projekt zu löschen' }, icon: { icon: <Dot /> }, only: { icon: <Dot />, iconOnly: true }, soft: { variant: 'soft' }, sm: { size: 'sm' }, lg: { size: 'lg', tone: 'green' }, off: { disabled: true }, full: { className: 'w-full' }, frosted: { surface: 'frosted' } })
const Joy = rig(GlassJoystick, { 'aria-label': 'J' }, { a: {}, sm: { size: 'sm' }, lg: { size: 'lg' }, x: { axis: 'x' }, y: { axis: 'y', color: '#f00' }, label: { label: 'Move' }, off: { disabled: true } })
const G = ['Home', 'Work', 'Play']; const I = (n: number, o = 0) => Array.from({ length: n }, (_, i) => ({ name: `icon-${i + o}`, group: G[(i + o) % 3], icon: (i + o) % 2 ? <Sq /> : <Dot r={3 + ((i + o) % 6)} /> }))
const [I60, I6, Iz, I30] = [I(60), I(6), [] as any[], I(40, 30)]
const Panel = rig(GlassIconPanel, { icons: I60, value: 'icon-4' }, { a: {}, none: { value: null }, val: { value: 'icon-50' }, few: { icons: I6 }, empty: { icons: Iz }, other: { icons: I30, value: 'icon-33' }, sug: { suggested: ['icon-9', 'icon-3'] }, noclear: { clearable: false }, off: { disabled: true }, labels: { labels: { search: 'Suchen', hint: 'Wähle' } }, big: { className: 'w-full h-80' } })
const Icon = rig(GlassIconPicker, { icons: I60, value: 'icon-4' }, { a: {}, none: { value: null }, val: { value: 'icon-5' }, sm: { size: 'sm' }, lg: { size: 'lg' }, off: { disabled: true }, frosted: { surface: 'frosted' }, open: { open: true }, })
const Testi = rig(GlassTestimonial, { children: 'We were open again by noon, and nobody in the queue had noticed that anything was wrong, which is all one can ask of a thing like that on a Monday morning in March.', name: 'Ana Beridze', description: 'Runs a bakery', rating: 5 }, { a: {}, lg: { size: 'lg' }, glass: { variant: 'glass' }, plate: { variant: 'plate' }, lines: { lines: 2 }, rate: { rating: 3 }, norate: { rating: null }, href: { href: '#x', trailing: 'March' }, short: { children: 'Good.' }, linesglass: { lines: 2, variant: 'glass', size: 'lg' }, other: { name: 'Mateo Silva', description: undefined }, nomarks: { marks: false } })
const Short = rig(GlassShortcutRecorder, { value: 'mod+k', onValueChange: noop, 'aria-label': 'S', className: 'w-56' }, { a: {}, none: { value: '' }, long: { value: 'mod+alt+shift+enter' }, sm: { size: 'sm' }, lg: { size: 'lg' }, off: { disabled: true }, thin: { className: 'w-32', value: 'mod+alt+shift+enter' }, wide: { className: 'w-full', value: 'mod+alt+shift+enter' }, frosted: { surface: 'frosted' } })
const IconOpen = rig(GlassIconPicker, { icons: I60, value: 'icon-4', open: true }, { a: {}, empty: { icons: Iz }, few: { icons: I6 } })

return [Center, Hold, Joy, Panel, Icon, Testi, Short, IconOpen]
})()
export { Center, Hold, Joy, Panel, Icon, Testi, Short, IconOpen }
const [Dock, Equal, Code, Pdf] = (() => {
const w = (typeof window === 'undefined' ? {} : window) as any
function rig(C: any, base: any, cases: Record<string, any>) {
  return function Scene() {
    const names = Object.keys(cases)
    const [s, set] = useState({ n: names[0], k: 0 })
    w.H = { names, go: (n: string) => set((x) => ({ ...x, n })), fresh: (n: string) => set((x) => ({ n, k: x.k + 1 })) }
    const { wrap, ...props } = { ...base, ...cases[s.n] }
    return (
      <div data-ground="" className="relative min-h-[600px] p-6">
        <div className="absolute top-10 left-10 h-40 w-56 rounded-full bg-orange-400" /><div className="absolute top-52 left-48 h-56 w-40 bg-sky-500" />
        <div data-above="" className="shrink-0" />
        <div data-box="" className="relative"><C key={s.k} {...props} /></div>
      </div>
    )
  }
}
const noop = () => {}
const Dot = ({ r = 8 }: any) => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r={r} fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const N = ['Mail', 'Music', 'Maps', 'Notes', 'Photos', 'Files', 'Chat', 'Shop', 'News', 'Game', 'Bank', 'Tools', 'Fit', 'Zoo']
function D({ items = N.slice(0, 5), badge = 3, run = ['Mail'], sep = true, ...p }: any) { return <GlassDock aria-label="Apps" {...p}>{items.map((n: string, i: number) => <GlassDockItem key={n} label={n} icon={<Dot r={3 + (n.length % 5) * 1.5} />} color={i % 2 ? '#1763f5' : undefined} badge={i === 1 ? badge : null} running={run.includes(n)} />)}{sep && <GlassDockSeparator />}{sep && <GlassDockItem label="Bin" icon={<Dot r={4} />} />}</GlassDock> }
const Dock = rig(D, {}, { a: {}, none: { items: [], sep: false }, many: { items: N }, turned: { items: N.slice(0, 5).reverse() }, badge: { badge: 120 }, word: { badge: 'New' }, nobadge: { badge: 0, run: ['Maps', 'Notes'] }, sm: { size: 'sm' }, md: { size: 'md' }, frosted: { surface: 'frosted' }, liquid: { surface: 'liquid' }, nomag: { magnify: false }, wide: { className: 'w-full' } })
const Equal = rig(GlassEqualizer, { value: [3, -4, 0, 6, 2, -8], onValueChange: noop }, { a: {}, vals: { value: [-3, 4, 9, -6, -2, 8] }, three: { bands: ['Bass', 'Mid', 'Treble'], value: [4, 0, -5] }, ten: { bands: Array.from({ length: 10 }, (_, i) => `${i * 100}`), value: [1, 2, 3, 4, 5, -1, -2, -3, -4, -5] }, range: { min: 0, max: 100, value: [10, 20, 90, 40, 50, 60], unit: '%' }, nocurve: { curve: false }, noval: { showValue: false }, off: { disabled: true }, red: { color: '#ff0000' }, wide: { className: 'w-full h-80' }, ar: { locale: 'ar-EG' }, none: { bands: [], value: [] } })
const JS = `// Greets\nconst name = 'Ana'\nfunction greet(who: string) {\n  return \`Hello \${who}\`\n}\n\nconst n = 12\n`
const Code = rig(GlassCodeEditor, { value: JS, onValueChange: noop, lang: 'ts', 'aria-label': 'Code' }, { a: {}, empty: { value: '' }, long: { value: JS.repeat(8) }, json: { lang: 'json', value: '{\n  "a": 1\n}' }, line: { value: 'const a = ' + '"x" + '.repeat(60) }, off: { disabled: true }, ro: { readOnly: true }, tall: { className: 'h-80' } })
const paper = (pages: number, w = 400, h = 560, c = '#dde8ff') => ({ numPages: pages, getPage: async (n: number) => ({ getViewport: ({ scale }: any) => ({ width: w * scale, height: h * scale, scale, transform: [scale, 0, 0, -scale, 0, h * scale] }), render: ({ canvas, viewport }: any) => { const x = canvas.getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, canvas.width, canvas.height); x.fillStyle = '#123'; x.font = `${60 * viewport.scale}px sans-serif`; x.fillText(`Page ${n}`, 40 * viewport.scale, 120 * viewport.scale); for (let i = 0; i < 20; i++) x.fillRect(40 * viewport.scale, (160 + i * 18) * viewport.scale, (200 + (i * 37) % 120) * viewport.scale, 6 * viewport.scale); return { promise: Promise.resolve(), cancel() {} } }, getTextContent: async () => ({ items: [{ str: `Page ${n}`, transform: [60, 0, 0, 60, 40, h - 120], width: 190, fontName: 'f', dir: 'ltr' }], styles: {} }) }) })
const FILES: any = { a: () => paper(5), one: () => paper(1, 560, 300, '#ffe6d0'), big: () => paper(40, 300, 700) }
const load = async ({ src }: any) => { await new Promise((r) => setTimeout(r, 60)); if (src === 'bad') throw new Error('no'); return FILES[src]() as any }
const Pdf = rig(GlassPdfViewer, { src: 'a', load, className: 'h-[460px]' }, { a: {}, page3: { page: 3 }, zoomp: { zoom: 'page' }, zoom2: { zoom: 1.5 }, one: { src: 'one' }, none: { src: null }, bad: { src: 'bad' }, big: { src: 'big' }, nobar: { controls: false }, short: { className: 'h-64' }, act: { actions: <button type="button">Print</button> }, ar: { locale: 'ar-EG' } })

return [Dock, Equal, Code, Pdf]
})()
export { Dock, Equal, Code, Pdf }