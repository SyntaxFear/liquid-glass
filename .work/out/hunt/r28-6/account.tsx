import { useState } from 'react'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (x: unknown) => { ((window as any).said ??= []).push(x) }
const later = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
type Account = { name: string; tax: string; zone: string | null; from: string | null; to: string | null }
const kept: Account = { name: 'Harbour Ltd', tax: '123456789', zone: 'Asia/Calcutta', from: '2025-11', to: null }

/** Settings of an account: read from a server a moment after the page, sent back whole, with an error of the server's own; a vehicle is added in a dialog. */
export const Account = () => {
  const [tab, setTab] = useState<'company' | 'look'>('company'), [data, setData] = useState(kept), [cars, setCars] = useState([{ plate: 'AB123CD', until: '2026-12' }]), [adds, setAdds] = useState(false), [from, setFrom] = useState(kept.from)
  return (
    <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassToaster />
      <div className="mx-auto max-w-2xl p-4 pb-20">
        <GlassPageHeader title="Settings" description="Your company, and how the app looks." />
        <GlassTabs aria-label="Settings" value={tab} onValueChange={setTab} options={[{ value: 'company', label: 'Company' }, { value: 'look', label: 'Look' }]} className="my-4" />
        {tab === 'company' ? (
          <div className="grid gap-6">
            <GlassPanel className="p-5">
              <GlassForm className="grid gap-5" onSubmit={async (v: any) => { say(v); await later(300); if (v.tax === '111111111') return { tax: 'This number belongs to another company.' }; setData({ ...data, ...v }) }} onReset={() => setFrom(data.from)}>
                <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={data.name} className="w-full" /><GlassFieldError match="valueMissing">Enter a name.</GlassFieldError></GlassField>
                <GlassFieldRow>
                  <GlassField name="tax"><GlassFieldLabel>Tax number</GlassFieldLabel><GlassMaskedInput required mask="##-#######" defaultValue={data.tax} className="w-full" /><GlassFieldHint>On every invoice.</GlassFieldHint><GlassFieldError match="valueMissing">Enter it.</GlassFieldError><GlassFieldError match="customError">Nine digits.</GlassFieldError></GlassField>
                  <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker required defaultValue={data.zone} className="w-full" /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
                </GlassFieldRow>
                <GlassFieldRow>
                  <GlassField name="from"><GlassFieldLabel>Year begins</GlassFieldLabel><GlassMonthPicker required value={from} onValueChange={setFrom} className="w-full" /></GlassField>
                  <GlassField name="to"><GlassFieldLabel optional="Optional">Contract ends</GlassFieldLabel><GlassMonthPicker min={from ?? undefined} defaultValue={data.to} className="w-full" /><GlassFieldError match="rangeUnderflow">Not before the first month.</GlassFieldError></GlassField>
                </GlassFieldRow>
                <div className="flex flex-wrap items-center gap-3"><GlassFormMessage sent="Saved." /><GlassFormReset className="ms-auto">Reset</GlassFormReset><GlassFormSubmit pendingLabel="Saving" successLabel="Saved">Save</GlassFormSubmit></div>
              </GlassForm>
            </GlassPanel>
            <section><div className="mb-3 flex items-center justify-between"><h2 className="text-[17px] font-semibold">Cars</h2><GlassButton size="sm" onClick={() => setAdds(true)}>Add a car</GlassButton></div>
              <GlassItemGroup>{cars.map((c) => <GlassItem key={c.plate} title={maskText('@@-###-@@', c.plate)} meta={c.until} swipeActions={[{ label: 'Delete', tone: 'red', onSelect: () => setCars((l) => l.filter((x) => x !== c)) } as any]} />)}</GlassItemGroup></section>
          </div>
        ) : (
          <GlassItemGroup><GlassItem title="Theme" description="As the system has it, or your own" actions={<GlassThemeSwitcher variant="plain" size="sm" onValueChange={say} />} /><GlassItem title="In words" actions={<GlassThemeSwitcher showLabel variant="plain" size="sm" options={['light', 'dark']} />} /></GlassItemGroup>
        )}
      </div>
      <GlassDialog open={adds} onOpenChange={setAdds}><GlassDialogContent><GlassDialogTitle>Add a car</GlassDialogTitle>
        <GlassForm className="grid gap-4 px-1 pt-4" onSubmit={async (v: any) => { await later(200); if (cars.some((c) => c.plate === v.plate)) return { plate: 'You have this one.' }; setCars((l) => [...l, v]); setAdds(false); toast({ title: 'Added' } as any) }}>
          <GlassField name="plate"><GlassFieldLabel>Number plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" /><GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError><GlassFieldError match="customError">Like AB-123-CD.</GlassFieldError></GlassField>
          <GlassField name="until"><GlassFieldLabel>Insured until</GlassFieldLabel><GlassMonthPicker required min="2026-12" className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
          <GlassField name="zone"><GlassFieldLabel>Home</GlassFieldLabel><GlassTimeZonePicker defaultValue="local" className="w-full" /></GlassField>
          <GlassFormSubmit>Add</GlassFormSubmit>
        </GlassForm></GlassDialogContent></GlassDialog>
    </div>
  )
}
