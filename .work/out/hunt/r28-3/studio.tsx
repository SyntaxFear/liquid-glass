import { useState } from 'react'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const sizes = ['A5', 'A4', 'A3', 'Square', 'Banner for a whole street'], minutes = Array.from({ length: 60 }, (_, i) => i)
const START = [{ id: 1, title: 'Night train', cover: 'linear-gradient(200deg, #1d2b64 0%, #8a3f8f 45%, #ff8d6b 100%)', size: 'A3' as string | null, m: 3, s: 30 }, { id: 2, title: 'Harbour', cover: 'radial-gradient(circle, #fdf3e1, #ff8d28)', size: null, m: 0, s: 0 }]
export const Studio = () => {
  const [all, setAll] = useState(START), [id, setId] = useState(1), [past, setPast] = useState<typeof START[]>([])
  const one = all.find((p) => p.id === id)!, put = (d: Partial<typeof one>) => setAll((a) => a.map((p) => (p.id === id ? { ...p, ...d } : p)))
  const [tab, setTab] = useState('look')
  return <><main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pb-24"><GlassPageHeader title="Posters" description="One for each evening." actions={<GlassSoftButton size="lg" disabled={!past.length} onClick={() => { setAll(past.at(-1)!); setPast((p) => p.slice(0, -1)) }}>Undo</GlassSoftButton>} />
    <div className="flex gap-2">{all.map((p) => <GlassSoftButton key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.title}</GlassSoftButton>)}<GlassSoftButton onClick={() => { const n = Date.now(); setAll((a) => [...a, { ...one, id: n, title: one.title + ' copy' }]); setId(n) }}>Copy</GlassSoftButton></div>
    <div className="grid items-start gap-8 md:grid-cols-2"><GlassTiltCard variant="bare" className="aspect-[3/4] w-full max-w-xs p-6 text-white" style={{ background: one.cover }}><GlassTiltLayer depth={50}><p className="text-3xl font-semibold">{one.title}</p></GlassTiltLayer><p id="says">{one.size ?? 'no size'} · {one.m}:{one.s}</p></GlassTiltCard>
      <GlassPanel className="p-5"><GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'look', label: 'Look' }, { value: 'time', label: 'Length' }]} className="mb-4" />
        <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { (window as any).sent = v; await new Promise((r) => setTimeout(r, 400)); toast.success('Saved') }}>
        {tab === 'look' ? <><GlassField name="title"><GlassFieldLabel>Title</GlassFieldLabel><GlassInput value={one.title} onChange={(e: any) => put({ title: e.target.value })} required className="w-full" /></GlassField>
          <GlassField name="cover"><GlassFieldLabel>Colours</GlassFieldLabel><GlassGradientPicker value={one.cover} onValueChange={(cover) => put({ cover })} onValueCommit={() => { (window as any).commits = ((window as any).commits ?? 0) + 1; setPast((p) => [...p, all]) }} presets={['linear-gradient(90deg, #ff2d55, #6155f5)', { value: 'conic-gradient(from 0deg, #ff383c, #ffcc00, #ff383c)', label: 'Wheel' }]} className="w-full" /><GlassFieldHint>Goes behind the title.</GlassFieldHint></GlassField>
          <GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker options={sizes} value={one.size} onValueChange={(size: any) => put({ size })} required className="w-full" /><GlassFieldError match="valueMissing">Choose a size.</GlassFieldError></GlassField></>
        : <GlassWheelPicker aria-label="Length" className="w-full"><GlassWheel aria-label="Minutes" unit="min" name="m" loop options={minutes} value={one.m} onValueChange={(m: any) => put({ m })} /><GlassWheel aria-label="Seconds" unit="sec" name="s" loop options={minutes} value={one.s} onValueChange={(s: any) => put({ s })} /></GlassWheelPicker>}
        <GlassFormMessage sent="Saved." /><GlassFormSubmit pendingLabel="Saving" successLabel="Saved">Save</GlassFormSubmit></GlassForm></GlassPanel></div>
    <GlassDialog><GlassDialogTrigger>Theme</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Theme</GlassDialogTitle><GlassGradientPicker aria-label="Theme" defaultValue="linear-gradient(90deg, #00c3d0, #0088ff)" className="w-full" /><GlassWheelPicker aria-label="Remind" options={['Never', 'Daily', 'Weekly']} className="w-full" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Use</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </main><GlassToaster /></>
}
