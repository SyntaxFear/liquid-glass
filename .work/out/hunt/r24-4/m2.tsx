import { useEffect, useState } from 'react'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: any) => ((window as any).log ??= []).push(x)
export function Add() {
  const [open, setOpen] = useState(false), [cars, setCars] = useState<string[]>([])
  return <div>
    <GlassDialog open={open} onOpenChange={setOpen}>
      <GlassDialogTrigger asChild><GlassButton>Add a car</GlassButton></GlassDialogTrigger>
      <GlassDialogContent><GlassDialogTitle>Add a car</GlassDialogTitle>
        <GlassForm onSubmit={async (d: any) => { const p = d instanceof FormData ? d.get('plate') : d?.plate; log(d instanceof FormData ? [...d.entries()] : d); await wait(200); setCars((c) => [...c, String(p)]); setOpen(false) }}>
          <GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" />
            <GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError><GlassFieldError match="customError">Like AB-123-CD.</GlassFieldError></GlassField>
          <GlassField name="zip"><GlassFieldLabel>ZIP</GlassFieldLabel><GlassMaskedInput mask={['#####', '#####-####']} className="w-full" /></GlassField>
          <GlassFormSubmit>Save</GlassFormSubmit><GlassFormMessage />
        </GlassForm></GlassDialogContent>
    </GlassDialog>
    <ul>{cars.map((c, i) => <li key={i} data-car>{maskText('@@-###-@@', c)}</li>)}</ul></div>
}
const DB: any = { a: { tax: '123456789', zip: '94103' }, b: { tax: null, zip: '100011234' } }
export function Edit() {
  const [who, setWho] = useState('a'), [c, setC] = useState<any>({ tax: '', zip: '' })
  useEffect(() => { let on = true; void wait(200).then(() => on && setC(DB[who])); return () => { on = false } }, [who])
  return <div className="grid gap-4 sm:grid-cols-2"><button id="a" onClick={() => setWho('a')}>A</button><button id="b" onClick={() => setWho('b')}>B</button>
    <GlassCard className="p-5"><GlassField name="tax"><GlassFieldLabel>Tax</GlassFieldLabel><GlassMaskedInput mask="##-#######" value={c.tax} onValueChange={(tax) => { log(tax); setC((x: any) => ({ ...x, tax })) }} className="w-full" /></GlassField></GlassCard>
    <GlassCard className="p-5"><GlassField name="zip"><GlassFieldLabel>Zip</GlassFieldLabel><GlassMaskedInput mask={['#####', '#####-####']} value={c.zip} onValueChange={(zip) => setC((x: any) => ({ ...x, zip }))} className="w-full" /></GlassField></GlassCard>
    <output id="o">{JSON.stringify(c)}</output></div>
}
export function Serials() {
  const [v, setV] = useState(''), [all, setAll] = useState<string[]>([])
  return <div><GlassMaskedInput aria-label="Serial" mask="SN-####" value={v} onValueChange={(next, { complete }) => { if (complete) { setAll((a) => [...a, next]); setV('') } else setV(next) }} /><output id="o">{all.join(',')}</output></div>
}
const LAND: any = { DE: '#####', NL: '#### @@', GB: ['@# #@@', '@## #@@', '@@# #@@', '@@## #@@'] }
export function Land() {
  const [land, setLand] = useState('DE'), [zip, setZip] = useState('10115')
  return <div><div>{Object.keys(LAND).map((l) => <button key={l} id={l} onClick={() => { setLand(l); setZip('') }}>{l}</button>)}</div>
    <GlassMaskedInput aria-label="Postcode" uppercase mask={LAND[land]} value={zip} onValueChange={setZip} /><output id="o">{zip}</output></div>
}
