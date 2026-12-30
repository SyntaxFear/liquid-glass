import { useState } from 'react'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel, GlassFieldError, GlassFieldHint } from '@/components/liquid-glass/glass-field'
const M = 60000
const log = (k: string) => (v: any, d?: any) => ((window as any).log ??= {}, ((window as any).log[k] ??= []).push(d?.complete === undefined ? v : [v, d.complete]))
export const Forms = () => {
  const [t, setT] = useState<number | null>(45 * M); const [f, setF] = useState({ x: 62, y: 30 }); const [sent, setSent] = useState(''); const [vote, setVote] = useState<string | null>(null)
  ;(window as any).setT = setT
  return <div className="min-h-screen bg-white p-4 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 md:p-8"><h1 className="mb-4 text-2xl font-semibold">New workshop</h1>
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
      <form onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}><GlassPanel className="flex flex-col gap-4 p-5">
        <GlassField name="title"><GlassFieldLabel>Title</GlassFieldLabel><GlassInput className="w-full" defaultValue="Bread" /></GlassField>
        <GlassField name="length"><GlassFieldLabel>Length</GlassFieldLabel><GlassDurationPicker value={t} onValueChange={(v) => { log('time')(v); setT(v) }} step={5} min={10 * M} max={240 * M} className="w-full" /><GlassFieldHint>Up to four hours</GlassFieldHint></GlassField>
        <GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required name="card" className="w-full" onValueChange={log('card') as any} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <div className="flex gap-2"><GlassButton type="submit">Pay 48 €</GlassButton><GlassButton type="reset">Reset</GlassButton></div><output className="text-xs break-all">{sent}</output>
      </GlassPanel></form>
      <div className="flex flex-col gap-6"><GlassPanel className="p-5"><GlassXYPad aria-label="Filter" className="w-full" value={f} onValueChange={(v) => { setF(v); log('xy')(v) }} onValueCommit={log('commit')} x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} /></GlassPanel>
        <GlassPoll question="How do you come to work?" value={vote} onValueChange={(v) => { log('vote')(v); setVote(v) }} note="2 days left" options={[{ value: 'a', label: 'By train', votes: 33 }, { value: 'b', label: 'By bicycle, also in the rain', votes: 51 }, { value: 'c', label: 'On foot', votes: 0 }]} />
        <GlassPoll multiple question="Which days?" voters={40} onValueChange={log('days')} options={['Monday', 'Tuesday', 'Friday'].map((l, i) => ({ value: l, label: l, votes: 10 * i }))} />
      </div></div></div>
}
