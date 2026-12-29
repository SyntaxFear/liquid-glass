import { useState } from 'react'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import Basic from '@/docs/demos/glass-time-zone-picker-basic'
import Meeting from '@/docs/demos/glass-time-zone-picker-meeting'
import Several from '@/docs/demos/glass-time-zone-picker-several'
const w = globalThis as any
export const Profile = () => {
  const [v, set] = useState<string | null>(() => localStorage.getItem('zone') ?? 'Asia/Calcutta')
  const [done, setDone] = useState('')
  return <div className="mx-auto flex max-w-xl flex-col gap-5"><h1 className="text-2xl font-bold">Your profile</h1>
    <GlassCard className="p-5"><form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); setDone(JSON.stringify([...f.entries()])); localStorage.setItem('zone', String(f.get('kept') || '')) }}>
      <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Nino" className="w-full" /></GlassField>
      <GlassField name="kept"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker value={v} onValueChange={set} className="w-full" /><GlassFieldHint>Mails come at nine in the morning there.</GlassFieldHint></GlassField>
      <GlassField name="mine"><GlassFieldLabel>Zone of this computer</GlassFieldLabel><GlassTimeZonePicker defaultValue="local" className="w-full" /></GlassField>
      <GlassField name="need"><GlassFieldLabel>Office</GlassFieldLabel><GlassTimeZonePicker required className="w-full" /><GlassFieldError /></GlassField>
      <div className="flex gap-3"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></div><p id="done">{done}</p></form></GlassCard><footer>Foot</footer></div>
}
export const Usage = () => <div className="flex flex-wrap gap-8"><Basic /><Meeting /><Several /></div>
export const Few = () => { const [t, set] = useState<string[]>([]); const z = useTimeZoneOptions({ chosen: t, zones: ['Europe/Berlin', 'America/New_York', 'Asia/Tbilisi'], suggested: [] }); return <div className="flex flex-col gap-4"><GlassTimeZonePicker aria-label="Few" zones={['Europe/Berlin', 'America/New_York', 'Asia/Tbilisi']} size="lg" placeholder="Where" /><GlassMultiSelect aria-label="Team" {...z} value={t} onValueChange={set} className="w-64" /></div> }
