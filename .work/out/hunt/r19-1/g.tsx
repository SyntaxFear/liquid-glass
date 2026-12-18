import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
const w = window as any, dir = new URLSearchParams(location.search).get('at') === 'rtl' ? 'rtl' : 'ltr'
const Own = (p: any) => <button {...p} className="rounded-md border border-current/20 px-2 py-1 text-sm" />
const D = ({ id, side, align }: any) => <GlassDropdownMenu><GlassDropdownMenuTrigger asChild><Own id={id}>{id}</Own></GlassDropdownMenuTrigger><GlassDropdownMenuContent side={side} align={align}>{['Rename', 'Duplicate', 'Move', 'Delete'].map((x) => <GlassDropdownMenuItem key={x} onSelect={() => { w.did = x }}>{x}</GlassDropdownMenuItem>)}</GlassDropdownMenuContent></GlassDropdownMenu>
export function Menus() { return <main dir={dir} className="grid min-h-dvh place-items-center bg-stage text-neutral-900 dark:text-white"><div className="grid grid-cols-3 gap-4">{['top', 'right', 'bottom', 'left'].flatMap((s) => ['start', 'center', 'end'].map((a) => <D key={s + a} id={`${s}-${a}`} side={s} align={a} />))}</div>
  {[['r-top', 'right-2 top-2', 'right', 'start'], ['r-mid', 'right-2 top-1/2', 'right', 'center'], ['r-low', 'right-2 bottom-2', 'right', 'end'], ['l-top', 'left-2 top-2', 'left', 'center'], ['l-mid', 'left-2 top-1/2', 'left', 'end'], ['l-low', 'left-2 bottom-2', 'left', 'start'], ['t-mid', 'left-1/2 top-2', 'top', 'start'], ['b-mid', 'left-1/2 bottom-2', 'bottom', 'end']].map(([id, c, s, a]) => <div key={id} className={`fixed ${c}`}><D id={id} side={s} align={a} /></div>)}</main> }
export function Wheels() {
  const [late, setLate] = useState<any>('2027-03-04'), [, again] = useState(0), [set, setSet] = useState<any>('2027-03-04')
  const at = (k: string, v: any) => (w.at ??= []).push([k, v, Math.round(performance.now())])
  const R = ({ k, ...p }: any) => null
  return <main dir={dir} className="grid min-h-dvh grid-cols-2 gap-6 bg-stage p-6 text-neutral-900 dark:text-white">{([
    ['free', { defaultValue: '2027-03-04', onValueChange: (v: any) => at('free', v) }], ['refuse', { value: '2027-03-04', onValueChange: (v: any) => at('refuse', v) }], ['again', { value: '2027-03-04', onValueChange: (v: any) => { at('again', v); again((n) => n + 1) } }],
    ['late', { value: late, onValueChange: (v: any) => { at('late', v); setTimeout(() => setLate(v), 500) } }], ['march', { value: set, onValueChange: (v: any) => { at('march', v); setSet(v && v.slice(5, 7) === '03' ? v : '2027-03-01') } }], ['ends', { defaultValue: '2027-03-04', min: '2027-03-02', max: '2027-04-06', onValueChange: (v: any) => at('ends', v) }],
  ] as any).map(([k, p]: any) => <form key={k} data-k={k} onSubmit={(e) => { e.preventDefault(); w.sent = String(new FormData(e.currentTarget).get('x')) }} className="flex items-center gap-3"><GlassDateReel aria-label={k} name="x" mode="date" {...p} /><GlassButton type="submit">Save</GlassButton><button type="reset">Reset</button></form>)}</main>
}
