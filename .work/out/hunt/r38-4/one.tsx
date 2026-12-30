import { useState, type ReactNode } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const w = (typeof window === 'undefined' ? {} : window) as any
export function rig(C: any, base: any, cases: Record<string, any>) {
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
export const Keypad = rig(GlassNumberKeypad, { value: '12', onValueChange: noop }, {
  a: {}, decimal: { type: 'decimal', value: '1.5' }, phone: { type: 'phone', letters: true }, sm: { size: 'sm' }, lg: { size: 'lg', letters: true }, off: { disabled: true }, ar: { locale: 'ar-EG', type: 'decimal' }, corner: { corner: <GlassButton size="sm">Exit</GlassButton> }, full: { maxLength: 2 }, tall: { className: 'h-96 w-full' },
})
const pic = <GlassImage src={`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#2b7a99" d="M0 0h64v64H0z"/></svg>')}`} alt="" />
const L = [{ id: 'a', title: 'Mug', description: 'Blue', media: pic, price: 24, originalPrice: 32, quantity: 2 }, { id: 'b', title: 'Lamp', price: 89.5, max: 3 }]
export const Cart = rig(GlassShoppingCart, { items: L, onQuantityChange: noop, onRemove: noop, onCheckout: noop, className: 'max-w-sm', adjustments: [{ label: 'Delivery', amount: 4.5 }] }, {
  a: {}, empty: { items: [] }, double: { items: [...L, ...L.map((x) => ({ ...x, id: x.id + '2' }))] }, turned: { items: [...L].reverse() }, sold: { items: [{ ...L[0], soldOut: true }, L[1]] }, eur: { currency: 'JPY', locale: 'ja' }, noadj: { adjustments: [] }, nullp: { items: [{ ...L[0], price: null }, L[1]] }, bare: { variant: 'bare' }, read: { onQuantityChange: undefined, onRemove: undefined }, notitle: { title: null }, scroll: { className: 'max-w-sm max-h-72' },
})
export const Wheel = rig(GlassWheelPicker, { 'aria-label': 'Size', options: ['Small', 'Medium', 'Large', 'Huge'], value: 'Medium', onValueChange: noop }, {
  a: {}, val: { value: 'Huge' }, none: { value: null }, nums: { options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], value: 9, unit: 'kg' }, long: { options: ['A very long entry of words', 'Medium', 'Small', 'x'] }, empty: { options: [] }, loop: { loop: true }, off: { disabled: true }, unit: { unit: 'size' }, turned: { options: ['Huge', 'Large', 'Medium', 'Small'] }, dis: { options: ['Small', { value: 'Medium', label: 'Mittel' }, { value: 'Large', disabled: true }, 'Huge'] },
})
function Two({ n = 2, ...p }: any) { return <GlassWheelPicker aria-label="Time" {...p}>{Array.from({ length: n }, (_, i) => <GlassWheel key={i} aria-label={`w${i}`} unit={['h', 'min', 's'][i]} options={Array.from({ length: 24 }, (_, i) => i)} loop value={(i + 1) * 5} />)}</GlassWheelPicker> }
export const Wheels = rig(Two, {}, { a: {}, one: { n: 1 }, three: { n: 3 }, wide: { className: 'w-full' } })
export const Country = rig(GlassCountryPicker, { value: 'FR', onValueChange: noop, 'aria-label': 'C' }, {
  a: {}, none: { value: null }, ka: { locale: 'ka', value: 'GE' }, sm: { size: 'sm' }, lg: { size: 'lg', clearable: true }, off: { disabled: true }, only: { countries: ['DE'], value: 'FR' }, wide: { className: 'w-full' }, unknown: { value: 'XX' },
})
