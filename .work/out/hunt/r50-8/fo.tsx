'use client'
import { addDays } from '@ui-sdk/react/date'
import { useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.said = []
const Fields = () => <div className="flex flex-col gap-4 pb-10">
  <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Enter a name.</GlassFieldError></GlassField>
  <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email.</GlassFieldError><GlassFieldError match="typeMismatch">Enter a valid email.</GlassFieldError></GlassField>
  <GlassSelect label="Delivery" name="speed" required placeholder="Choose a speed" className="w-full" options={[{ value: 'standard', label: 'Standard' }, { value: 'express', label: 'Express' }, { value: 'pickup', label: 'Pickup', disabled: true }]} />
  <GlassField name="to"><GlassFieldLabel>Flying to</GlassFieldLabel><GlassCombobox required className="w-full" placeholder="City" options={[{ value: 'LIS', label: 'Lisbon', description: 'Humberto Delgado' }, { value: 'OSL', label: 'Oslo', description: 'Gardermoen' }, { value: 'LON', label: 'London' }]} /><GlassFieldError match="valueMissing">Choose a city.</GlassFieldError></GlassField>
  <GlassField name="due"><GlassFieldLabel>Due</GlassFieldLabel><GlassDatePicker required className="w-full" presets={[{ label: 'Tomorrow', value: (today) => addDays(today, 1) }]} /><GlassFieldError match="valueMissing">Choose a date.</GlassFieldError><GlassFieldError match="badInput">Finish the date.</GlassFieldError></GlassField>
  <RadioGroup label="Plan" name="plan" value="" required options={[{ value: 'free', label: 'Free', description: 'Personal' }, { value: 'pro', label: 'Pro', description: 'Team' }]} />
  <RangeSlider label="Seats" name="seats" value={20} />
  <Switch label="News" name="news" checked={false} />
  <Checkbox label="I agree" name="agree" checked={false} required />
</div>
const Form = ({ foot }: any) => <GlassForm summary="Not yet" onSubmit={async (v: any) => { w.said.push(JSON.stringify(v)); await new Promise((r) => setTimeout(r, 400)); if (v.name === 'taken') return { name: 'That name is taken.' }; w.done?.() }}><Body><Fields /></Body>{foot}</GlassForm>
let Body: any = ({ children }: any) => <div>{children}</div>
const Foot = <><GlassFormMessage sent="You are in." /><GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit><GlassFormReset>Reset</GlassFormReset></>
export const Page = () => <main className="mx-auto max-w-md p-4"><Form foot={Foot} /></main>
export const InDialog = () => { Body = ({ children }: any) => <div className="min-h-0 overflow-y-auto px-1">{children}</div>; const [open, set] = useState(false); w.done = () => { set(false); toast.success('Joined') }; return <main className="p-4"><GlassToaster /><GlassDialog open={open} onOpenChange={(o: boolean) => { w.said.push('open ' + o); set(o) }}><GlassDialogTrigger>Join us</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Join</GlassDialogTitle><Form foot={<><GlassFormMessage /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose></GlassDialogFooter></>} /></GlassDialogContent></GlassDialog></main> }
export const InSheet = () => { Body = GlassSheetBody; const [open, set] = useState(false); w.done = () => { set(false); toast.success('Joined') }; return <main className="p-4"><GlassToaster /><GlassSheet open={open} onOpenChange={(o: boolean) => { w.said.push('open ' + o); set(o) }}><GlassSheetTrigger>Join us</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Join</GlassSheetTitle><Form foot={<><GlassFormMessage /><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose type="submit" variant="solid">Save</GlassSheetClose></GlassSheetFooter></>} /></GlassSheetContent></GlassSheet></main> }
