// The fifteen, written as from their pages. The parent gets its classes from a.cjs (on #root), so they are named here for Tailwind:
// text-center text-right text-justify italic underline line-through tracking-widest break-all leading-loose text-3xl whitespace-pre whitespace-nowrap uppercase select-none pointer-events-none cursor-pointer opacity-80 scale-95 rotate-1 scale-75 origin-top-left will-change-transform isolate font-bold prose text-white indent-8 columns-2 dark
import { useState } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const orders = Array.from({ length: 5000 }, (_, i) => ({ id: `o${i}`, name: ['Ana Beridze', 'Kwame Mensah', 'Lucía Serrano'][i % 3], number: 4118 + i }))
export const VirtualList = () => (
  <GlassVirtualList aria-label="Orders" items={orders} itemKey={(o) => o.id} className="h-80 w-96">
    {(o) => <GlassItem title={o.name} description={`Order ${o.number}`} meta={o.number} />}
  </GlassVirtualList>
)
export const ResultPage = () => (
  <GlassResultPage className="w-[36rem]" title="You are going to Svaneti" details={<GlassDescriptionList><GlassDescriptionItem label="Booking" copy>SV-2041</GlassDescriptionItem><GlassDescriptionItem label="Paid">€ 420</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction>To my trips</GlassResultPageAction><GlassResultPageAction variant="quiet">Receipt</GlassResultPageAction></>}>
    The tickets are on their way to mina@example.com.
  </GlassResultPage>
)
const chair = Array.from({ length: 24 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#dde"/><circle cx="${200 + 120 * Math.sin((i / 24) * 6.283)}" cy="200" r="50" fill="#0a84ff"/><text x="180" y="60" font-size="50">${i}</text></svg>`)}`)
export const Viewer = () => <GlassViewer360 images={chair} alt="A chair of oak" className="w-72" />
export const TimeZone = () => <GlassTimeZonePicker aria-label="Time zone" defaultValue="Europe/Berlin" className="w-80" />
const spend = [{ label: 'Operations', children: [{ label: 'Rent of the office', value: 420 }, { label: 'Power', value: 180 }, { label: 'Cleaning', value: 60 }] }, { label: 'People', children: [{ label: 'Engineering team', value: 900 }, { label: 'Design', value: 300 }, { label: 'Customer support', value: 260 }] }, { label: 'Travel', children: [{ label: 'Trains', value: 90 }, { label: 'Hotels', value: 130 }] }]
export const Treemap = () => <GlassTreemap data={spend} aria-label="Spending" className="w-[34rem]" />
export const Keypad = () => <GlassNumberKeypad letters defaultValue="12" />
export const Footer = () => (
  <GlassFooter className="w-[50rem]">
    <GlassFooterBrand href="/" description="Slow travel, since 2014."><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /></svg> Wayfare</GlassFooterBrand>
    <GlassFooterLinks>
      <GlassFooterGroup title="Company"><GlassFooterLink href="#a">About</GlassFooterLink><GlassFooterLink href="#b">Jobs with us</GlassFooterLink></GlassFooterGroup>
      <GlassFooterGroup title="Help"><GlassFooterLink href="#c">Contact</GlassFooterLink><GlassFooterLink href="#d">Refunds</GlassFooterLink></GlassFooterGroup>
    </GlassFooterLinks>
    <GlassFooterEnd>© 2026 Wayfare<GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions><button>English</button></GlassFooterActions></GlassFooterEnd>
  </GlassFooter>
)
export const FooterPhone = () => <div className="w-80"><GlassFooter><GlassFooterLinks><GlassFooterGroup title="Company" defaultOpen><GlassFooterLink href="#a">About</GlassFooterLink><GlassFooterLink href="#b">Jobs with us</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Help"><GlassFooterLink href="#c">Contact</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare</GlassFooterEnd></GlassFooter></div>
const slots = ['16', '17', '20'].flatMap((d) => ['09:00', '09:45', '11:00', '14:00', '15:30', '18:00'].map((t, i) => ({ value: `2026-10-${d}T${t}`, disabled: i === 2 })))
export const Booking = () => <GlassBookingSlots slots={slots} today="2026-10-15" defaultValue="2026-10-16T09:45" className="w-[36rem]">Times are in Tbilisi. A visit takes 45 minutes.</GlassBookingSlots>
const candles = Array.from({ length: 24 }, (_, i) => { const o = 100 + 12 * Math.sin(i / 3); return { day: `2026-09-${String(i + 1).padStart(2, '0')}`, open: o, close: o + 5 * Math.cos(i), high: o + 8, low: o - 7 } })
export const Candles = () => <GlassCandlestickChart data={candles} x="day" aria-label="Price" format={{ style: 'currency', currency: 'USD' }} className="w-[34rem]" />
export const Poll = () => <GlassPoll className="w-80" question="Where shall we go next?" defaultValue="tu" note="2 days left" options={[{ value: 'sv', label: 'Svaneti', votes: 12 }, { value: 'tu', label: 'Tusheti, over the Abano pass', votes: 7 }, { value: 'ka', label: 'Kakheti', votes: 3 }]} />
export const world = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'opo', label: 'Porto' }] }, { value: 'ge', label: 'Georgia', children: [{ value: 'tb', label: 'Tbilisi' }] }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }] }]
export const Cascader = () => <GlassCascader options={world} aria-label="Place" defaultValue={['eu', 'pt', 'lis']} search="Search a place" />
export const Like = () => <div className="flex gap-3"><GlassLikeButton count={1283} /><GlassLikeButton count={12} showLabel variant="soft" defaultPressed /></div>
export const Scanner = () => <GlassBarcodeScanner className="w-80" />
export const Scatter = () => <GlassScatterPlot data={[{ k: 'Oak', a: 12, b: 30, c: 4, g: 'Hard wood' }, { k: 'Pine', a: 32, b: 14, c: 9, g: 'Soft wood' }, { k: 'Beech', a: 22, b: 40, c: 14, g: 'Hard wood' }, { k: 'Fir', a: 44, b: 24, c: 6, g: 'Soft wood' }]} x="a" y="b" size="c" label="k" group="g" xLabel="Weight" yLabel="Strength" sizeLabel="Price" className="w-[34rem]" />
export const Keyboard = () => <GlassVirtualKeyboard extra={['.com', '@']} className="w-[36rem]" />
