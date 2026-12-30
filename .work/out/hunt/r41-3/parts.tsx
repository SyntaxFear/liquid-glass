import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { useState } from 'react'
const icon = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><path fill="#2f6f8f" d="M0 0h90v160H0z"/></svg>')}`
const never = () => new Promise<any>(() => {})
const Plain = ({ className }: any) => <div className={className}>Plain words</div>
const PlainB = ({ className }: any) => <button className={className}>Plain</button>
export const all: any = {
  div: [Plain, {}], button: [PlainB, {}],
  down: [GlassDownloadButton, { href: '/a.pdf' }], downs: [GlassDownloadButton, { href: '/a.pdf', variant: 'soft' }], downi: [GlassDownloadButton, { href: '/a.pdf', variant: 'soft', iconOnly: true }], downgi: [GlassDownloadButton, { href: '/a.pdf', iconOnly: true }],
  stop: [GlassStopwatch, { defaultLaps: [51420, 58310, 12590] }], stopp: [GlassStopwatch, { variant: 'plain' }],
  pdf: [GlassPdfViewer, { src: 'x', load: never }],
  grad: [GlassGradientPicker, { 'aria-label': 'g' }], gradd: [GlassGradientPicker, { 'aria-label': 'g', showValue: false }], gradp: [GlassGradientPanel, { 'aria-label': 'g' }],
  rec: [GlassReceipt, { title: 'North & Pine', items: [{ id: 'a', title: 'Mug', price: 24 }] }], recb: [GlassReceipt, { variant: 'bare', title: 'North & Pine', items: [{ id: 'a', title: 'Mug', price: 24 }] }],
  story: [GlassStoryViewer, { people: ['Ana', 'Kwame', 'Yuki', 'Mina', 'Tom', 'Ines', 'Leo', 'Zoe'].map((name) => ({ id: name, name, stories: [{ src: pic, alt: 'x' }] })) }],
  sign: [GlassSignInButtons, { children: ['Email', 'Passkey', 'Work'].map((v) => <GlassSignInButton key={v} value={v} icon={icon}>{v}</GlassSignInButton>) }], signr: [GlassSignInButtons, { layout: 'row', variant: 'glass', children: ['Email', 'Passkey', 'Work'].map((v) => <GlassSignInButton key={v} value={v} icon={icon}>{v}</GlassSignInButton>) }],
  theme: [GlassThemeSwitcher, {}], themec: [GlassThemeSwitcher, { compact: true }], themel: [GlassThemeSwitcher, { showLabel: true, variant: 'plain' }],
  tree: [GlassTreemap, { 'aria-label': 't', height: 160, data: [{ label: 'A', value: 4 }, { label: 'B', value: 2 }] }],
  comm: [GlassCommentThread, { 'aria-label': 'c', onSend: never, comments: [{ id: 'a', author: 'Ana', body: 'The bridge is closed until May. The bus goes round by the lake.', time: '2026-10-01', replies: [{ id: 'b', author: 'Kwame', body: 'Then by the lake' }] }] }],
  flip: [GlassFlipClock, { at: '2026-10-16T09:00Z', timeZone: 'UTC' }], flips: [GlassFlipClock, { at: '2026-10-16T09:00Z', timeZone: 'UTC', seconds: true, size: 'sm', label: 'Here' }],
  month: [GlassMonthPicker, { 'aria-label': 'm', today: '2026-10-16' }],
  mask: [GlassMaskedInput, { 'aria-label': 'k', mask: '@@-###-@@' }],
}
const w = window as any
w.classes = {}; const cl: any = {
  mid: ['mx-auto', 'max-w-md mx-auto', 'w-full max-w-md mx-auto', 'mx-auto w-64', 'mx-auto w-fit', 'mt-4 mx-auto md:mx-0'], bp: ['md:mx-8', 'max-md:mx-4', 'md:ml-64', 'sm:mx-6 lg:mx-0', 'md:absolute md:inset-x-4', 'fixed inset-x-4 bottom-4 md:static', 'md:m-4', 'md:mt-4', 'max-w-md md:mx-4', 'md:-mx-4', 'absolute inset-x-4 md:inset-x-auto md:right-4'],
  block: ['', 'mx-4', 'mx-4 md:mx-0', 'md:mx-8', 'max-md:mx-4', 'md:ml-64', 'mx-auto', 'max-w-md mx-auto', 'w-full max-w-md mx-auto', 'md:w-1/2', 'max-md:hidden', 'md:hidden', 'hidden md:block', 'hidden md:flex', 'float-right', 'block', 'w-full md:w-auto'],
  place: ['absolute top-2 right-2', 'absolute inset-0', 'absolute inset-x-0 mx-auto', 'absolute left-1/2 -translate-x-1/2', 'absolute inset-x-4 bottom-2', 'absolute inset-x-4 bottom-2 md:static', 'md:absolute md:inset-x-4', 'md:absolute md:top-2 md:right-2', 'absolute md:static', 'absolute inset-0 m-auto', 'absolute left-4 right-4 top-2', 'absolute inset-x-4 md:inset-x-auto md:right-4', 'fixed inset-x-4 bottom-4 md:inset-x-auto md:right-4 md:w-80', 'fixed bottom-4 right-4', 'sticky top-0'],
  row: ['', 'flex-1', 'ml-auto', 'mx-4', 'w-full', 'md:w-1/2', 'max-md:w-full'],
}
w.classes = { ...cl, bpcenter: cl.bp, bpcol: cl.bp, midcol: cl.mid, bprow: cl.bp, bpgrid: cl.bp }
const boxes: any = { mid: 'relative', midcol: 'flex flex-col gap-3', bpcenter: 'flex flex-col items-center', bpcol: 'flex flex-col gap-3', bprow: 'flex items-center gap-3', bpgrid: 'grid grid-cols-2 gap-3', bpcell: 'table w-full [&>*]:table-row', bp: 'relative', block: 'relative', place: 'relative h-[560px]', row: 'flex items-center gap-3', col: 'flex flex-col gap-3', grid: 'grid grid-cols-2 gap-3', list: 'space-y-4 divide-y [&>*]:p-2', kids: '*:relative *:mb-2', prose: 'prose' }
export const One = () => { const [[c, box, only], set] = useState<any>(['', 'block', null]); w.put = (c: string, box: string, only: any) => set([c, box, only]); return <div>{Object.entries(all).filter(([k]) => !only || only.includes(k)).map(([k, [C, p]]: any) => <div key={k + c + box} className={`mb-4 min-w-0 ${boxes[box]}`} data-k={k}><C {...p} className={c} />{box === 'row' && <span data-beside="">Beside</span>}</div>)}</div> }
