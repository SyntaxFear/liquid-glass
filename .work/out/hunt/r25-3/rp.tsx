import { useState } from 'react'
import { Everywhere, LaterTab } from './kit'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const T: any = { en: ['Payment received', 'We sent a receipt to mina@example.com.', 'Back to the shop', 'Print', 'Order'], de: ['Ihre Zahlungsbestätigung ist eingegangen', 'Die Versandbestätigung erhalten Sie in wenigen Minuten per E-Mail.', 'Zurück zur Bestellübersicht', 'Rechnung herunterladen', 'Bestellnummer'], ka: ['გადახდა წარმატებით შესრულდა', 'ქვითარი გამოგზავნილია ელფოსტაზე.', 'შეკვეთებზე დაბრუნება', 'ქვითრის ჩამოტვირთვა', 'შეკვეთის ნომერი'], ar: ['تم استلام الدفع', 'أرسلنا الإيصال إلى بريدك.', 'العودة إلى المتجر', 'طباعة', 'الطلب'] }
const One = ({ c = '', md = true, kind = 'done' as any }) => { const t = T[document.documentElement.lang]; return <GlassResultPage kind={kind} size={md ? 'md' : 'lg'} title={t[0]} className={c} details={<GlassDescriptionList variant={md ? 'bare' : undefined}><GlassDescriptionItem label={t[4]} copy>SV-2041-2026-000123</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction>{t[2]}</GlassResultPageAction><GlassResultPageAction variant="quiet">{t[3]}</GlassResultPageAction></>}>{t[1]}</GlassResultPage> }
export const Places = () => <Everywhere of={(c, i) => <One key={i} c={c} kind={['done', 'pending', 'warning', 'error'][i % 4]} />} />
export const Full = () => <One md={false} />
export const Later = () => <LaterTab><One /></LaterTab>
// A form that is sent, waits, fails, is tried again from the page, goes well; 'back' brings the form again
export function Send() {
  const [s, set] = useState<'form' | 'pending' | 'error' | 'done'>('form'), [n, setN] = useState(0)
  const go = () => { set('pending'); setTimeout(() => { setN(n + 1); set(n ? 'done' : 'error') }, 500) }
  if (s === 'form') return <form className="flex max-w-sm flex-col gap-3" onSubmit={(e) => { e.preventDefault(); go() }}><GlassField name="m"><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput /></GlassField><GlassButton type="submit">Send</GlassButton></form>
  return <GlassResultPage autoFocus kind={s} title={{ pending: 'Sending', error: 'It did not go', done: 'Sent' }[s]} actions={s === 'error' ? <GlassResultPageAction onClick={go}>Try again</GlassResultPageAction> : s === 'done' ? <GlassResultPageAction onClick={() => set('form')}>New one</GlassResultPageAction> : undefined} />
}
