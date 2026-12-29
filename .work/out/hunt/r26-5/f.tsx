import { useEffect, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterEnd } from '@/components/liquid-glass/glass-footer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'

const W: any = {
  en: { h: 'Book a table', p: 'Four people, by the window.', b: 'Book', c: 'Change', d: 'Your table: ', e: 'Choose a time.', m: 'Morning', a: 'Afternoon', v: 'Evening', n: 'Times are in Tbilisi.' },
  de: { h: 'Tisch reservieren', p: 'Vier Personen, am Fenster.', b: 'Reservieren', c: 'Ändern', d: 'Ihr Tisch: ', e: 'Bitte wählen Sie eine Uhrzeit.', m: 'Vormittag', a: 'Nachmittag', v: 'Abend', n: 'Zeiten in Tiflis.' },
  ka: { h: 'მაგიდის დაჯავშნა', p: 'ოთხი ადამიანი, ფანჯარასთან.', b: 'დაჯავშნა', c: 'შეცვლა', d: 'თქვენი მაგიდა: ', e: 'აირჩიეთ დრო.', m: 'დილა', a: 'შუადღე', v: 'საღამო', n: 'დრო თბილისისაა.' },
}
const times = (month: string) => [2, 3, 8, 9, 10, 16, 17, 24].flatMap((d) => ['12:00', '12:30', '13:00', '18:00', '18:30', '19:00', '19:30', '20:00', '21:00'].map((t, i) => ({ value: `${month}-${String(d).padStart(2, '0')}T${t}:00`, disabled: (d + i) % 4 === 0 })))
export const Table = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') ?? 'en'), t = W[lang]
  const [slots, add] = useState<ReturnType<typeof times>>([]), [loading, load] = useState(true)
  const [slot, set] = useState<string | null>(() => localStorage.getItem('table')), [sure, setSure] = useState(!!slot)
  const fetchMonth = (m: string) => { load(true); setTimeout(() => { add((was) => [...was.filter((s) => !s.value.startsWith(m)), ...times(m)]); load(false) }, 500) }
  useEffect(() => { document.documentElement.lang = lang; localStorage.setItem('lang', lang) }, [lang])
  useEffect(() => fetchMonth(slot?.slice(0, 7) ?? '2027-01'), [])
  return (
    <div className="-m-4 flex min-h-dvh flex-col"><GlassNavbar><GlassNavbarBrand href="#h">Salkhino</GlassNavbarBrand><GlassNavbarActions><GlassLanguageSwitcher variant="plain" display="code" align="end" languages={['en', 'de', 'ka']} value={lang} onValueChange={setLang} /></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-5"><h1 className="text-2xl font-semibold">{t.h}</h1><p>{t.p}</p>
        {sure && slot ? <div><p data-sure="">{t.d}{new Intl.DateTimeFormat(lang, { dateStyle: 'full', timeStyle: 'short' }).format(new Date(slot))}</p><GlassButton onClick={() => setSure(false)}>{t.c}</GlassButton></div> :
          <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); localStorage.setItem('table', String(new FormData(e.currentTarget).get('time'))); setSure(true) }}><GlassField name="time"><GlassFieldLabel>{t.h}</GlassFieldLabel><GlassBookingSlots required className="w-full" slots={slots} loading={loading} onMonthChange={fetchMonth} value={slot} onValueChange={set} min="2027-01-02" max="2027-03-31" today="2026-12-29" morningLabel={t.m} afternoonLabel={t.a} eveningLabel={t.v}>{t.n}</GlassBookingSlots><GlassFieldError match="valueMissing">{t.e}</GlassFieldError></GlassField><GlassButton type="submit">{t.b}</GlassButton></form>}
      </main>
      <GlassFooter className="mt-auto"><GlassFooterEnd>© 2026 Salkhino<GlassFooterActions><GlassLanguageSwitcher size="sm" side="top" languages={[{ value: 'en', href: '#en' }, { value: 'de', href: '#de' }, { value: 'ka', href: '#ka' }]} value={lang} onValueChange={setLang} /></GlassFooterActions></GlassFooterEnd></GlassFooter></div>
  )
}
const pic = (c: string, w: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><rect width="720" height="1280" fill="${c}"/><circle cx="360" cy="600" r="200" fill="#ffffff55"/><text x="360" y="640" font-size="120" text-anchor="middle" fill="#fff">${w}</text></svg>`)}`
export const Stories = () => {
  const [seen, set] = useState<string[]>(() => JSON.parse(localStorage.getItem('seen') ?? '[]'))
  const people = [['ana', 'Ana', 3], ['ben', 'Benedikt', 1], ['ch', 'ქეთევანი', 2], ['di', 'Dimitri', 1], ['e', 'Eliso', 1], ['f', 'Farid', 1]].map(([id, name, n]: any) => ({ id, name, stories: Array.from({ length: n }, (_, i) => ({ id: String(i), src: pic(['#b4532a', '#2a6fb4', '#3f7a42'][i], id + i), alt: `${name} ${i}`, caption: i ? undefined : 'In the evening by the water', when: `${i + 1}h`, seen: seen.includes(`${id}/${i}`) })) }))
  return <div><h1 className="text-2xl font-semibold">Friends</h1><GlassStoryViewer people={people} onSeen={(s, p) => set((was) => { const next = [...was, `${p.id}/${s.id}`]; localStorage.setItem('seen', JSON.stringify(next)); return next })} duration={60} /><output>{seen.join(' ')}</output>{Array.from({ length: 30 }, (_, i) => <p key={i}>Post {i}</p>)}</div>
}
