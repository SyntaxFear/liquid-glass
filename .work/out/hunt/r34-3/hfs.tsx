import { useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
export { default as Two } from '@/docs/demos/glass-heatmap-two-ways'
export { default as Year } from '@/docs/demos/glass-heatmap-days'
export { default as Foot } from '@/docs/demos/glass-footer-basic'
export { default as FootG } from '@/docs/demos/glass-footer-glass'
export { default as Tiers } from '@/docs/demos/glass-seat-picker-tiers'
export { default as Plane } from '@/docs/demos/glass-seat-picker-plane'
const w = globalThis as any
export function Heat() { return <div className="flex w-[600px] flex-col gap-6"><GlassHeatmap aria-label="Guests" rows={['Mon', 'Tue', 'Wed']} columns={['9:00', '10:00', '11:00']} data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]} onActiveChange={(c) => { (w.a ??= []).push(c) }} />
  <GlassHeatmapDays aria-label="Runs" data={[{ date: '2026-10-20', value: 5 }, { date: '2026-10-12', value: 2 }]} missing={0} onActiveChange={(c) => { (w.d ??= []).push(c) }} />
  <GlassHeatmapDays aria-label="Sun" weekStartsOn={0} from="2026-10-01" to="2026-10-31" emptyLabel="Keine" locale="de" format={{ style: 'unit', unit: 'kilometer' }} data={[{ date: '2026-10-20', value: 1234.5 }]} defaultActive="2026-10-20" />
  <GlassHeatmap id="hh" data-q="" className="w-40" aria-label="Steps" steps={3} min={0} max={9} middle={null} color="rgb(1, 2, 3)" legend={false} rows={['a']} columns={['x', 'y', 'z']} data={[[-5, 5, 9]]} format={(v) => `<${v}>`} active={{ row: 0, column: 1 }} />
  <GlassHeatmap aria-label="Mid" middle={10} tone="red" belowColor="rgb(4, 5, 6)" rows={['a']} columns={['x', 'y', 'z']} data={[[5, 10, 20]]} />
  <GlassHeatmap aria-label="No" empty="Leer" rows={['a']} columns={['x']} data={[[null]]} /></div> }
export function Ft() { const [o, set] = useState(true); return <div className="flex min-h-dvh w-full flex-col" id="pg"><main>hi</main><GlassFooter className="mt-auto" id="ft" data-a=""><GlassFooterBrand description="Slow travel, since 2014."><svg viewBox="0 0 9 9" /> Wayfare</GlassFooterBrand>
  <GlassFooterLinks><GlassFooterGroup title="Company" onOpenChange={(x) => { w.o = x }}><GlassFooterLink href="#a" current>About</GlassFooterLink><GlassFooterLink asChild><a href="#jobs" data-mine="">Jobs</a></GlassFooterLink></GlassFooterGroup>
  <GlassFooterGroup title="Help" open={o} onOpenChange={set}><GlassFooterLink href="#h">Contact</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Legal" defaultOpen><GlassFooterLink href="#t">Terms</GlassFooterLink></GlassFooterGroup></GlassFooterLinks>
  <GlassFooterEnd>© 2026 Wayfare <GlassFooterLink href="/terms">Terms of use</GlassFooterLink><GlassFooterActions><button>EN</button></GlassFooterActions></GlassFooterEnd></GlassFooter></div> }
const R = [{ label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3', { id: 'B4', tier: 'b', detail: 'Wheelchair space' }], gap: true }]
export function Seats() { const [t, setT] = useState(['A3']); w.setT = setT; return <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].join('|') }}><GlassSeatPicker aria-label="Seats" name="seat" rows={R} taken={t} max={3} defaultValue={['B1']} onValueChange={(v) => { w.v = v }} tiers={[{ id: 'b', label: 'Balcony', price: '$32', tone: 'red' }]} />
  <GlassSeatPicker id="s2" size="sm" stage={false} legend={false} readOnly rows={R} defaultValue={['A1']} name="ro" /><GlassSeatPicker size="lg" disabled rows={R} defaultValue={['A1']} name="off" stage="Bühne" freeLabel="Frei" takenLabel="Belegt" pickedLabel="Deine" />
  <GlassField name="fs"><GlassFieldLabel>My seats</GlassFieldLabel><GlassSeatPicker rows={R} defaultValue={['A2']} /></GlassField><button>go</button><button type="reset">re</button></form> }
