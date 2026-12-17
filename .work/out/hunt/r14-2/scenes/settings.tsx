// @ts-nocheck
import { useState } from 'react'
import { wait, log, page } from './shared'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger, GlassSidebarFooter } from '@/components/liquid-glass/glass-sidebar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
const pages = ['Profile', 'Notifications', 'Security', 'Billing']
const zones = ['Europe/Lisbon', 'Europe/Berlin', 'Asia/Tbilisi', 'America/New_York', 'Asia/Tokyo', 'Australia/Sydney', 'Africa/Accra', 'America/Sao_Paulo'].map((v) => ({ value: v, label: v.replace('_', ' ') }))
const Row = ({ title, hint, children, name }) => <GlassField orientation="horizontal" name={name} className="py-4"><GlassFieldLabel>{title}</GlassFieldLabel>{hint && <GlassFieldHint>{hint}</GlassFieldHint>}{children}</GlassField>
function Profile() {
  const [zone, setZone] = useState('Asia/Tbilisi'), [tags, setTags] = useState(['Design', 'Hiking']), [color, setColor] = useState('#3291ff'), [langs, setLangs] = useState(['en'])
  return <GlassForm className="max-w-xl" onSubmit={async (v) => { log('profile', v); await wait(500); toast.success('Profile saved') }}>
    <GlassField name="photo"><GlassFieldLabel>Photo</GlassFieldLabel><GlassFileUpload accept="image/*" maxSize={2_000_000} hint="JPG or PNG, up to 2 MB" /></GlassField>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue="Ana Beridze" className="w-full" /><GlassFieldError match="valueMissing">Enter your name.</GlassFieldError></GlassField>
    <GlassField name="bio"><GlassFieldLabel optional="Optional">About you</GlassFieldLabel><GlassTextarea rows={3} maxLength={160} defaultValue="Walks a lot." className="w-full" /></GlassField>
    <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassCombobox options={zones} value={zone} onValueChange={setZone} className="w-full" /></GlassField>
    <GlassField name="langs"><GlassFieldLabel>Languages</GlassFieldLabel><GlassMultiSelect options={[{ value: 'en', label: 'English' }, { value: 'pt', label: 'Portuguese' }, { value: 'ka', label: 'Georgian' }, { value: 'de', label: 'German' }]} value={langs} onValueChange={setLangs} className="w-full" /></GlassField>
    <GlassField name="tags"><GlassFieldLabel>Interests</GlassFieldLabel><GlassTagsInput value={tags} onValueChange={setTags} className="w-full" /></GlassField>
    <GlassField name="color"><GlassFieldLabel>Accent</GlassFieldLabel><GlassColorPicker value={color} onValueChange={setColor} /></GlassField>
    <div className="flex items-center gap-3"><GlassFormMessage sent="Saved." /><GlassFormReset className="ms-auto" /><GlassFormSubmit>Save changes</GlassFormSubmit></div>
  </GlassForm>
}
function Notify() {
  const [on, setOn] = useState({ email: true, push: false, sms: false }), [often, setOften] = useState('day'), [vol, setVol] = useState(40), [from, setFrom] = useState('22:00'), [who, setWho] = useState('all')
  return <GlassPanel className="max-w-xl px-5"><div className="divide-y divide-current/15">
    {[['email', 'Email', 'To ana@example.com'], ['push', 'Push', 'On this computer'], ['sms', 'Text message', 'Your carrier may charge for them']].map(([k, t, h]) => <Row key={k} name={k} title={t} hint={h}><Switch label="" checked={on[k]} onChange={(v) => { log(k, v); setOn((s) => ({ ...s, [k]: v })) }} /></Row>)}
    <Row name="who" title="Who can write to you"><GlassSelect label="Who" className="w-40" value={who} onValueChange={setWho} options={[{ value: 'all', label: 'Everyone' }, { value: 'team', label: 'My team' }, { value: 'none', label: 'Nobody' }]} /></Row>
    <Row name="quiet" title="Quiet from"><GlassTimePicker value={from} onValueChange={setFrom} /></Row>
    <div className="py-4"><RadioGroup label="How often" value={often} onChange={setOften} options={[{ value: 'now', label: 'At once' }, { value: 'day', label: 'Once a day', description: 'At nine in the morning' }, { value: 'week', label: 'Once a week' }]} /></div>
    <div className="py-4"><RangeSlider label="Volume" value={vol} onChange={setVol} disabled={!on.push} /></div>
  </div></GlassPanel>
}
function Security() {
  const [word, setWord] = useState(''), [list, setList] = useState(['MacBook Air, Tbilisi', 'iPhone, Tbilisi', 'Chrome on Windows, Lisbon'])
  return <div className="flex max-w-xl flex-col gap-6">
    <GlassPanel className="px-5"><div className="divide-y divide-current/15">{list.map((d) => <div key={d} className="flex items-center justify-between py-3"><span>{d}</span><GlassPopconfirm size="sm" title="Sign this device out?" confirmLabel="Sign out" cancelLabel="Keep" tone="red" onConfirm={async () => { await wait(400); setList((l) => l.filter((x) => x !== d)) }}>Sign out</GlassPopconfirm></div>)}</div></GlassPanel>
    <GlassDialog><GlassDialogTrigger>Delete account</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Delete your account?</GlassDialogTitle><GlassDialogDescription>All your boards go with it. Write DELETE to go on.</GlassDialogDescription><GlassInput aria-label="Write DELETE" value={word} onValueChange={setWord} className="w-full" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" disabled={word !== 'DELETE'} onClick={() => { log('deleted'); toast.error('Account deleted') }}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
export function Settings() {
  const [at, setAt] = useState('Profile'), [view, setView] = useState('mine')
  return <div className={page}><GlassToaster />
    <GlassSidebarProvider><GlassSidebar><GlassSidebarContent aria-label="Settings"><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>{pages.map((p) => <GlassSidebarMenuItem key={p}><GlassSidebarMenuButton current={at === p} onClick={() => setAt(p)}><svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg> {p}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent><GlassSidebarFooter className="flex items-center gap-2 p-2"><GlassAvatar name="Ana Beridze" /> Ana</GlassSidebarFooter></GlassSidebar>
      <GlassSidebarInset className="flex flex-col gap-6 p-8"><div className="flex items-center gap-4"><GlassSidebarTrigger /><h1 className="text-2xl font-semibold">{at}</h1><GlassTabs aria-label="Whose" value={view} onValueChange={setView} options={[{ value: 'mine', label: 'Mine' }, { value: 'team', label: 'Team' }]} /></div>
        {at === 'Profile' ? <Profile /> : at === 'Notifications' ? <Notify /> : at === 'Security' ? <Security /> : <p>No bills yet. <GlassButton size="sm">Add a card</GlassButton></p>}
      </GlassSidebarInset></GlassSidebarProvider></div>
}
