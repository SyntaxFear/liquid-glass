import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
const w = window as any
const S = ['2026-10-19T07:00', '2026-10-19T12:15', '2026-10-19T18:30']
const Slots = () => { const [slots, set] = useState<any[]>(S); w.slots = set; return <GlassBookingSlots aria-label="Visit" today="2026-10-16" slots={slots} /> }
export const Bare = () => <div className="grid w-[36rem] gap-4"><Slots /><GlassInput aria-label="Name" /></div>
export const InField = () => <div className="grid w-[36rem] gap-4"><GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><Slots /></GlassField><GlassInput aria-label="Name" /></div>
const Data = () => <button type="button" id="data" onClick={(e) => { w.data = [...new FormData(e.currentTarget.form!)] }}>Data</button>
export const Otp = () => { const [code, set] = useState(''); w.code = code; w.clear = () => set(''); return <GlassForm onSubmit={(v: any) => { w.sent = v }}><GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassOtpInput length={4} required value={code} onValueChange={set} /><GlassFieldError match="valueMissing">Enter it.</GlassFieldError></GlassField><GlassFormReset onClick={() => { if (new URLSearchParams(location.search).has('clears')) set('') }} /><GlassFormSubmit>Send</GlassFormSubmit><Data /></GlassForm> }
export const Own = () => <GlassForm onSubmit={() => {}}><GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassOtpInput length={4} defaultValue="12" /></GlassField><GlassFormReset /><Data /></GlassForm>
export const Knob = () => <form><GlassField name="gain"><GlassKnob label="Gain" defaultValue={40} /></GlassField><GlassField name="bass"><GlassFieldLabel>Bass</GlassFieldLabel><GlassKnob defaultValue={30} /></GlassField><GlassField name="outer"><GlassKnob label="Mid" name="mid" defaultValue={20} /></GlassField><GlassKnob label="None" defaultValue={10} /><GlassField name="poll"><GlassPoll question="Where?" defaultValue="a" options={[{ value: 'a', label: 'A', votes: 1 }, { value: 'b', label: 'B', votes: 1 }]} /></GlassField><Data /></form>
export const Seats = () => { const [s, set] = useState(['A1']), [t, setT] = useState(['A1']); w.s = [s, t]; const rows = [{ label: 'A', seats: ['A1', 'A2'] }]; return <form><GlassSeatPicker aria-label="s" rows={rows} value={s} defaultValue={['A2']} onValueChange={set} /><GlassSeatPicker aria-label="t" rows={rows} value={t} onValueChange={setT} /><button type="reset">Reset</button></form> }
