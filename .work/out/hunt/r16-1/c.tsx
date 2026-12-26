import { useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { Switch } from '@/components/liquid-glass/controls/Switch'
export { Cal } from './b'
const S: any = Switch, P4 = ['Overview', 'Activity', 'Settings', 'Members']
const T = ({ o = P4, ...r }: any) => { const [v, s] = useState<any>(o[0]); return <GlassTabs aria-label="t" options={o.map((x: string) => ({ value: x, label: x }))} value={v} onValueChange={s} {...r} /> }
export function Grid() { return <div className="p-4">
  <div data-k="grid" className="grid gap-4"><T /><p>Words</p></div>
  <div data-k="griditems" className="grid items-start justify-items-start gap-4"><T /></div>
  <div data-k="gridcols1" className="grid grid-cols-1 gap-4"><T /></div>
  <div data-k="griddiv" className="grid gap-4"><div className="p-2"><T /></div></div>
  <div data-k="flexcol" className="flex flex-col gap-4"><T /></div>
  <div data-k="flexitem" className="flex"><main className="flex-1"><T /></main></div>
  <div data-k="center" className="grid place-items-center"><T /></div>
  <fieldset data-k="fieldset"><T /></fieldset><div data-k="gridmin" className="grid gap-4"><T className="min-w-0" /></div><div data-k="flexmin" className="flex"><main className="min-w-0 flex-1"><T /></main></div></div> }
export function AllDay() { const [all, s] = useState(false); return <form id="f" className="flex flex-col gap-3 p-4"><button type="button" id="t" onClick={() => s(!all)}>All day</button><GlassDateReel name="when" intro={false} defaultValue="2027-03-04T09:30" mode={all ? 'date' : 'datetime'} /><GlassDateReel name="now" intro={false} mode={all ? 'date' : 'datetime'} /></form> }
