import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const W = window as any
// A watch that goes on while one is on another tab: the time it was started at is kept by the page
export function Watch() {
  const [tab, setTab] = useState('watch'), [kept, setKept] = useState<{ ms: number; at: number | null; laps: number[] }>(() => JSON.parse(localStorage.watch ?? 'null') ?? { ms: 0, at: null, laps: [] })
  useEffect(() => { localStorage.watch = JSON.stringify(kept) }, [kept])
  return <div className="w-[600px]"><GlassTabs aria-label="Part" options={[{ value: 'watch', label: 'Watch' }, { value: 'marks', label: 'Marks' }]} value={tab} onValueChange={setTab} />
    {tab === 'watch' ? <GlassStopwatch aria-label="Run" defaultValue={kept.ms + (kept.at ? Date.now() - kept.at : 0)} defaultRunning={!!kept.at} defaultLaps={kept.laps} onRunningChange={(on, ms) => setKept((k) => ({ ...k, ms, at: on ? Date.now() : null }))} onLapsChange={(laps) => setKept((k) => ({ ...k, laps }))} onReset={() => setKept({ ms: 0, at: null, laps: [] })} /> : <><GlassRadarChart aria-label="Marks" data={[{ a: 'x', v: 4 }, { a: 'y', v: 6 }, { a: 'z', v: 3 }]} x="a" series={[{ key: 'v', label: 'V' }]} /><GlassWordCloud aria-label="Words" data={[{ label: 'one', value: 3 }, { label: 'two', value: 1 }]} height={120} /></>}</div>
}
// A long form under a bar that sticks; its result takes its place
export function Book() {
  const [sent, setSent] = useState<any>(null), [country, setCountry] = useState<string | null>('GE')
  return <div><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassThemeSwitcher compact size="sm" variant="plain" /></GlassNavbar><main id="main" className="mx-auto w-full max-w-md px-4 pt-6 pb-40"><p>The club house and the slipway.</p>
    {sent ? <GlassResultPage autoFocus title="Booked" actions={<GlassResultPageAction onClick={() => setSent(null)}>Back</GlassResultPageAction>}>See you on Saturday. {JSON.stringify(sent)}</GlassResultPage> :
      <GlassForm onReset={() => setCountry('GE')} onSubmit={async (v) => { await new Promise((r) => setTimeout(r, 400)); W.got = v; setSent(v) }}>
        <GlassField name="note"><GlassFieldLabel>What for</GlassFieldLabel><GlassTextarea rows={8} className="w-full" /></GlassField>
        <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required value={country} onValueChange={setCountry} className="w-full" /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
        <GlassField name="when"><GlassFieldLabel>At</GlassFieldLabel><GlassWheelPicker aria-label="At" className="w-full"><GlassWheel aria-label="Hour" name="hour" options={[8, 9, 10, 11, 12]} defaultValue={9} /><GlassWheel aria-label="Minute" name="minute" loop options={[0, 15, 30, 45]} defaultValue={15} /></GlassWheelPicker></GlassField>
        <GlassField name="people"><GlassFieldLabel>People</GlassFieldLabel><GlassNumberKeypad maxLength={2} defaultValue="4" className="w-full" /></GlassField>
        <GlassFormMessage /><GlassFormReset>Start again</GlassFormReset><GlassFormSubmit>Book</GlassFormSubmit>
      </GlassForm>}</main></div>
}
// Tip in a dialog, by the pad; the till's slips, newest first
export function Tip() {
  const [tip, setTip] = useState('2'), [draft, setDraft] = useState(tip), [slips, setSlips] = useState([1])
  W.tip = tip
  return <div className="flex items-start gap-4"><GlassDialog onOpenChange={(o) => o && setDraft(tip)}><GlassDialogTrigger>Tip {tip}</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Tip</GlassDialogTitle><output className="text-4xl">{draft || '0'}</output><GlassNumberKeypad type="decimal" maxLength={3} value={draft} onValueChange={setDraft} className="w-full" /><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setTip(draft || '0')}>Keep</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassButton onClick={() => setSlips((s) => [s.length + 1, ...s])}>Sell</GlassButton>{slips.map((s) => <GlassReceipt key={s} data-slip={s} title={`Slip ${s}`} className="w-52" items={[{ id: 'a', title: 'Tea', price: 2 }]} adjustments={Number(tip) ? [{ label: 'Tip', amount: Number(tip) }] : []} />)}</div>
}
export function Plot() { const [on, setOn] = useState(true), [n, setN] = useState(3); return <div className="w-full max-w-xl"><GlassButton onClick={() => setN(n + 1)}>More</GlassButton><GlassButton onClick={() => setOn(!on)}>Hide</GlassButton><div className={on ? '' : 'hidden'}><GlassScatterPlot aria-label="P" data={Array.from({ length: n }, (_, i) => ({ a: i * 2, b: 30 - i, l: `Row ${i}` }))} x="a" y="b" label="l" /></div></div> }
