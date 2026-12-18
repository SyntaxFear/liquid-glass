import { useState } from 'react'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const at = new URLSearchParams(location.search).get('at') ?? ''
const w = window as any
function R() { const [d, s] = useState<any>('2027-03-04T09:30'); w.day = d; return /free/.test(at) ? <GlassDateReel aria-label="Start" intro={false} defaultValue="2027-03-04T09:30" onValueChange={(v: any) => { w.last = v }} /> : <GlassDateReel aria-label="Start" value={d} onValueChange={(v: any) => { w.last = v; s(v) }} /> }
export function Reel() { return <div className="min-h-dvh bg-stage p-4 pt-40 text-neutral-900 dark:text-white">{/dialog/.test(at) ? <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>When</GlassDialogTitle><R /></GlassDialogContent></GlassDialog> : <R />}</div> }
import { GlassButton } from '@/components/liquid-glass/glass-button'
export function Save() { const [v, s] = useState(''), [d, sd] = useState<any>('2027-01-31'); return <form className="min-h-dvh bg-stage p-4 pt-20 text-neutral-900 dark:text-white" onSubmit={(e) => { e.preventDefault(); s(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}>
  <GlassDateReel aria-label="Start" name="start" defaultValue="2027-03-04T09:30" /><GlassDateReel intro={false} aria-label="Never" mode="date" value="2027-03-04" onValueChange={() => { w.asked = (w.asked ?? 0) + 1 }} /><GlassDateReel intro={false} aria-label="Short" mode="date" value={d} onValueChange={(x: any) => { w.d = x; sd(x) }} /><GlassButton type="submit">Save</GlassButton><p id="sent">{v}</p></form> }
