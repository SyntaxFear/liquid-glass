import { useEffect, useState } from 'react'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const T: any = { en: { title: 'Two of us', guests: 'Guests', from: 'Comes from', look: 'The invitation', say: 'What pairs say', book: 'Come in', add: 'Invite', name: 'Name', none: 'Nobody yet' }, de: { title: 'Wir zwei', guests: 'Gäste', from: 'Kommt aus', look: 'Die Einladung', say: 'Was Paare sagen', book: 'Anmelden', add: 'Einladen', name: 'Name', none: 'Noch niemand' }, ar: { title: 'نحن الاثنان', guests: 'الضيوف', from: 'من أين', look: 'الدعوة', say: 'ماذا يقولون', book: 'ادخل', add: 'ادعُ', name: 'الاسم', none: 'لا أحد بعد' }, ka: { title: 'ჩვენ ორნი', guests: 'სტუმრები', from: 'საიდან', look: 'მოსაწვევი', say: 'რას ამბობენ', book: 'შესვლა', add: 'დაპატიჟება', name: 'სახელი', none: 'ჯერ არავინ' } }
type G = { id: number; name: string; country: string | null; plus: number }
const sheets = [['Sage', '#5f7f5a'], ['Rose', '#b5566e'], ['Night', '#24305e']]
const said = [['Ana and Levan', 'They found us a barn with a roof on the day before. We danced until the bakers came, and nobody noticed that the band had left at two, that the cake had come without its top, or that my uncle had driven home in the wrong coat and was at that moment asleep in a car that was not his.', 5], ['Kemi and Jonas', 'Every list was right.', 4], ['Yuki and Tom', 'Calm people. We would do it again, with the same partner.', 5]] as const
export function Wed() {
  const [lang, setLang] = useState('en'), [user, setUser] = useState<string | null>(null), [door, setDoor] = useState(false), [last, setLast] = useState<string | null>(null), [at, setAt] = useState('plan')
  const [guests, setGuests] = useState<G[]>([{ id: 1, name: 'Nino', country: 'GE', plus: 1 }, { id: 2, name: 'Johann', country: 'AT', plus: 0 }]), [adding, setAdding] = useState(false), [edit, setEdit] = useState<G | null>(null), [style, setStyle] = useState(0), [hall, setHall] = useState<string[] | null>(null), [hours, setHours] = useState<number | null>(null)
  const t = T[lang], tag = lang === 'ar' ? 'rtl' : 'ltr'
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = tag }, [lang, tag])
  const names = new Intl.DisplayNames([lang], { type: 'region' })
  const go = (n: string) => ({ href: '#' + n, current: at === n, onClick: (e: any) => { e.preventDefault(); if (n !== 'plan' && !user) return setDoor(true); setAt(n); scrollTo(0, 0) } })
  let tries = W.tries ??= { n: 0 }
  return <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#">{t.title}</GlassNavbarBrand><GlassNavbarLinks aria-label="Pages"><GlassNavbarLink {...go('plan')}>{t.look}</GlassNavbarLink><GlassNavbarLink {...go('guests')}>{t.guests}</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassLanguageSwitcher variant="plain" display="code" languages={['en', 'de', 'ar', 'ka']} value={lang} onValueChange={(l) => { log('lang', l); setLang(l) }} /><GlassNavbarAction variant="solid" onClick={() => user ? setUser(null) : setDoor(true)}>{user ?? t.book}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto grid max-w-4xl gap-8 px-4 pt-6 pb-10">
      {at === 'plan' ? <>
        <section className="grid justify-items-center gap-4"><h2 className="text-2xl font-semibold">{t.look}</h2>
          <GlassTiltCard variant="bare" className="w-72"><div className="relative h-96 overflow-hidden rounded-[28px] p-6 text-white" style={{ background: sheets[style][1] }}><GlassTiltLayer depth={40}><p className="text-3xl font-semibold">{t.title}</p></GlassTiltLayer><GlassTiltLayer depth={15}><p className="mt-3">{hall ? hall.at(-1) : 'Somewhere'}, 12 June{hours ? `, ${hours} h` : ''}</p></GlassTiltLayer><div className="absolute inset-x-6 bottom-6"><GlassSoftButton onClick={() => { log('style'); setStyle((s) => (s + 1) % 3) }}>{sheets[style][0]}</GlassSoftButton></div></div></GlassTiltCard>
          <div className="flex w-full flex-wrap justify-center gap-4"><GlassCascader aria-label="Hall" value={hall} onValueChange={(v) => { log('hall', v); setHall(v) }} options={[{ value: 'Georgia', label: 'Georgia', children: [{ value: 'Kakheti', label: 'Kakheti', children: [{ value: 'Barn', label: 'Barn' }, { value: 'Cellar', label: 'Cellar' }] }, { value: 'Adjara', label: 'Adjara', disabled: true, children: [{ value: 'Pier', label: 'Pier' }] }] }, { value: 'Austria', label: 'Austria', children: [{ value: 'Hut', label: 'Hut' }] }]} />
            <GlassWheelPicker aria-label="Hours" unit="h" options={[4, 6, 8, 10, 12]} value={hours} onValueChange={(h) => { log('hours', h); setHours(h as number) }} /></div></section>
        <section className="grid gap-4"><h2 className="text-2xl font-semibold">{t.say}</h2><div className="grid gap-4 sm:grid-cols-3">{said.map(([name, text, r]) => <GlassTestimonial key={name} name={name} rating={r} lines={4} description="Tbilisi" trailing="May">{text}</GlassTestimonial>)}</div>
          <GlassMarquee>{said.map(([name, text]) => <GlassTestimonial key={name} variant="plate" className="w-72" name={name} lines={2}>{text}</GlassTestimonial>)}</GlassMarquee></section></>
      : <section className="grid gap-4"><div className="flex items-center gap-3"><h2 className="me-auto text-2xl font-semibold">{t.guests} {guests.reduce((n, g) => n + 1 + g.plus, 0)}</h2><GlassButton onClick={() => { setEdit(null); setAdding(true) }}>{t.add}</GlassButton></div>
          <GlassVirtualList aria-label={t.guests} items={guests} itemKey={(g) => g.id} empty={t.none} className="max-h-80">{(g) => <GlassItem title={g.name} description={g.country ? names.of(g.country) : '?'} meta={g.plus ? `+${g.plus}` : ''} onClick={() => { setEdit(g); setAdding(true) }} />}</GlassVirtualList>
          <GlassHoldButton className="justify-self-start" pendingLabel="Taking it down" successLabel="Taken down" resetAfter={1500} disabled={!guests.length} onConfirm={async () => { await wait(400); const old = guests; setGuests([]); toast('The list is empty', { action: { label: 'Undo', onAction: () => setGuests(old) } }) }}>Hold to clear</GlassHoldButton></section>}
    </main>
    <GlassDialog open={door} onOpenChange={setDoor}><GlassDialogContent><GlassDialogTitle>{t.book}</GlassDialogTitle><GlassDialogDescription>So that your list is kept.</GlassDialogDescription><GlassSignInButtons className="mt-4" last={last} onSignIn={async (w) => { log('way', w); await wait(900); if (w === 'passkey' && !tries.n++) throw new Error('no'); setUser('Lia'); setLast(w); setDoor(false); setAt('guests') }}><GlassSignInButton value="email" icon={<Glyph name="plus" />}>Continue with email</GlassSignInButton><GlassSignInButton value="passkey" icon={<Glyph name="check" />}>Continue with a passkey</GlassSignInButton><GlassSignInButton value="work" asChild icon={<Glyph name="plus" />}><a href="#work">Continue with work</a></GlassSignInButton></GlassSignInButtons></GlassDialogContent></GlassDialog>
    <GlassSheet open={adding} onOpenChange={setAdding}><GlassSheetContent><GlassSheetTitle>{edit ? edit.name : t.add}</GlassSheetTitle><GlassSheetBody><GlassForm key={edit?.id ?? 'new'} onSubmit={async (v: any) => { log('guest', JSON.stringify(v)); await wait(300); if (v.name === 'Bob') return { name: 'Not Bob.' }; const g = { id: edit?.id ?? Date.now(), name: v.name, country: v.country || null, plus: +v.plus }; setGuests((gs) => (edit ? gs.map((x) => (x.id === edit.id ? g : x)) : [...gs, g])); setAdding(false) }}>
      <GlassField name="name"><GlassFieldLabel>{t.name}</GlassFieldLabel><GlassInput required className="w-full" defaultValue={edit?.name} /><GlassFieldError match="valueMissing">?</GlassFieldError><GlassFieldError /></GlassField>
      <GlassField name="country"><GlassFieldLabel>{t.from}</GlassFieldLabel><GlassCountryPicker required className="w-full" suggested={['GE', 'TR']} defaultValue={edit?.country} /><GlassFieldError match="valueMissing">?</GlassFieldError></GlassField>
      <GlassField name="plus"><GlassFieldLabel>+</GlassFieldLabel><GlassWheelPicker options={[0, 1, 2, 3, 4]} defaultValue={edit?.plus ?? 0} /></GlassField><GlassFormMessage /><GlassFormSubmit>{t.add}</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
