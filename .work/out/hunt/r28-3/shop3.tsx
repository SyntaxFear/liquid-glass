import { useState } from 'react'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
export { Shop } from './shop'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
export const Account = () => {
  const [user, setUser] = useState<any>({ name: 'Ana Beridze', email: 'ana@example.com', status: 'online' }), [ask, setAsk] = useState(false), [win, setWin] = useState(0)
  return <main className="flex flex-col gap-6 p-6"><header className="flex items-center justify-between"><b>Trips</b><GlassUserMenu details size="lg" user={user}>{user ? <><GlassMenuItem onSelect={() => setUser({ ...user, name: 'Ana Beridze-Kapanadze', status: 'away' })}>Rename</GlassMenuItem><GlassMenuItem onSelect={() => setAsk(true)}>Sign out</GlassMenuItem></> : <GlassMenuItem onSelect={() => setUser({ name: 'Tom', email: 'tom@example.com' })}>Sign in</GlassMenuItem>}</GlassUserMenu></header>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Sign out?</GlassDialogTitle><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setUser(null)}>Sign out now</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassConfetti active={win > 0} key={win}><GlassButton onClick={() => setWin((n) => n + 1)}>Win</GlassButton></GlassConfetti><output>{win}</output>
    <GlassProductCard className="max-w-60" title="Mug" href="#mug" price={user ? 20 : 24} originalPrice={24} currency="EUR" locale="de" onAdd={() => wait(1500)} />
  </main>
}
export const Address = () => {
  const [sent, setSent] = useState(''), [draft, setDraft] = useState(0)
  return <main className="max-w-sm p-6"><GlassDialog><GlassDialogTrigger>Edit</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Address</GlassDialogTitle>
    <GlassForm key={draft} onSubmit={async (v: any) => { await wait(200); setSent(JSON.stringify(v)) }}><GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required defaultValue="fr" countries={['FR', 'DE', 'GB', 'CZ', 'NL', 'US']} className="w-full" /><GlassFieldError match="valueMissing">Choose.</GlassFieldError></GlassField>
      <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput name="card" className="w-full" /><GlassFieldError match="customError" /></GlassField><GlassFormSubmit>Save</GlassFormSubmit><button type="reset">Reset</button></GlassForm></GlassDialogContent></GlassDialog><output id="sent">{sent}</output></main>
}
