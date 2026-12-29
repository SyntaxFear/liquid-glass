// A check-in at the door of a firm: name, address, whom one visits, a note; a keyboard on the screen; the badge comes in a dialog.
import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
const w = globalThis as any; w.log = []; w.bad = false
const HOSTS = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Lena Bauer', 'Inès Moreau'].map((n) => ({ value: n, label: n }))
export const Kiosk = () => {
  const [round, setRound] = useState(0), [badge, setBadge] = useState<any>(null), [name, setName] = useState(''), [lang, setLang] = useState<'qwerty' | 'azerty' | 'qwertz'>('qwerty'), [note, setNote] = useState(false)
  return (
    <main className="mx-auto max-w-3xl px-4 pb-96">
      <GlassPageHeader title="Welcome" description="Tell us who you are, and your badge is printed." actions={<GlassToggleGroup aria-label="Keys" value={lang} onValueChange={(v: any) => v && setLang(v)}>{['qwerty', 'azerty', 'qwertz'].map((l) => <GlassToggleGroupItem key={l} value={l}>{l.slice(0, 3).toUpperCase()}</GlassToggleGroupItem>)}</GlassToggleGroup>} />
      <GlassForm key={round} onSubmit={async (v: any) => { w.log.push(JSON.stringify(v)); await new Promise((y) => setTimeout(y, 500)); if (w.bad) return { email: 'We do not know this address.' }; setBadge(v) }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput autoFocus inputMode="none" required value={name} onValueChange={setName} className="w-full" /><GlassFieldError match="valueMissing">Write your name.</GlassFieldError></GlassField>
          <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" inputMode="none" required className="w-full" /><GlassFieldError match="valueMissing">Write your address.</GlassFieldError><GlassFieldError match="typeMismatch">Not an address yet.</GlassFieldError></GlassField>
          <GlassField name="host"><GlassFieldLabel>You visit</GlassFieldLabel><GlassCombobox options={HOSTS} required inputMode="none" className="w-full" /><GlassFieldError match="valueMissing">Choose somebody.</GlassFieldError></GlassField>
          <GlassField name="people"><GlassFieldLabel>Guests</GlassFieldLabel><GlassNumberInput defaultValue={1} min={1} max={20} className="w-full" /></GlassField>
        </div>
        <GlassField name="note"><GlassFieldLabel optional>Note</GlassFieldLabel><GlassTextarea inputMode="none" rows={2} maxLength={40} className="w-full" /></GlassField>
        <div className="flex items-center gap-4"><GlassButton type="button" onClick={() => setNote(true)}>Leave a word</GlassButton><GlassFormMessage /><GlassFormSubmit className="ms-auto">Print badge</GlassFormSubmit></div>
      </GlassForm>
      <GlassVirtualKeyboard listen layout={lang} extra={['@', '.com']} className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" />
      <GlassDialog open={!!badge} onOpenChange={(o) => { if (!o) { setBadge(null); setName(''); setRound((r) => r + 1) } }}><GlassDialogContent><GlassDialogTitle>Your badge</GlassDialogTitle>{badge && <GlassTicket title={badge.name} description={`Visits ${badge.host}`} details={[{ label: 'Guests', value: badge.people }, { label: 'Until', value: '18:00' }]} number="V-118" code="https://door.example/118" />}<GlassDialogFooter><GlassDialogClose variant="solid">Next guest</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog open={note} onOpenChange={setNote}><GlassDialogContent className="max-w-xl"><GlassDialogTitle>Leave a word</GlassDialogTitle><GlassField><GlassFieldLabel>Your word</GlassFieldLabel><GlassTextarea inputMode="none" rows={2} className="w-full" /></GlassField><GlassVirtualKeyboard size="sm" className="w-full" /><GlassDialogFooter><GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </main>
  )
}
