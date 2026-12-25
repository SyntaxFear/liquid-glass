# GlassDateReel

> Bir tambur gibi dönen makaralardan bir tarih ve saat seçici. Birini savur, süzülür ve bir girdiye iner; birini sonunun ötesine sürükle, esner ve geri gelir. Her makara UI SDK'nın Date Input'unun bir segmentidir; klavye, yazma ve form her tarih alanındaki gibi çalışır.

```tsx
'use client'

import { createDateInputController } from '@ui-sdk/react/date-input'
import { useId, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

/** Tomorrow at nine, and the next Monday at nine. */
const at = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return iso(d)
}
const lang = () => document.documentElement.lang || undefined
const nextMonday = () => (8 - new Date().getDay()) % 7 || 7

/** Words in the page's language (its `lang`), chosen by CSS so the first paint is already right. */
const Say = ({ en, tr }: { en: string; tr: string }) => (
  <>
    <span className="[&:lang(tr)]:hidden">{en}</span>
    <span className="hidden [&:lang(tr)]:inline">{tr}</span>
  </>
)

// Flick a reel: it glides on and lands on an entry. Drag the year past its end and it stretches
// back. The buttons set the value through UI SDK's controller and the reels turn to it, one after
// another; the orange and the green are tinted glass, the middle one clear all through (`surface="liquid"`). The band across the
// reels is a flat fill, not glass, and nothing is drawn behind them. The reels, the buttons and the
// line under them speak the page's language.
export default function Demo() {
  const label = useId()
  const [send] = useState(createDateInputController)
  const [value, setValue] = useState<string | null>(null)
  // Set once a reel has come to rest, so only in the browser.
  const when = value ? new Date(value) : null
  return (
    <div className="flex h-[26rem] w-full max-w-xl flex-col items-center justify-center gap-5">
      <span id={label} className="sr-only">
        <Say en="Send at" tr="Gönderim zamanı" />
      </span>
      <GlassDateReel aria-labelledby={label} controller={send} defaultValue={at(1)} minuteStep={5} onValueChange={setValue} />
      <div className="flex flex-wrap justify-center gap-2">
        <GlassButton size="sm" material="tinted" className="bg-orange-500 text-white" onClick={() => send.setValue(at(0).slice(0, 11) + pad(Math.min(23, new Date().getHours() + 1)) + ':00')}>
          <Say en="In an hour" tr="Bir saat sonra" />
        </GlassButton>
        <GlassButton size="sm" surface="liquid" onClick={() => send.setValue(at(1))}>
          <Say en="Tomorrow, 9:00" tr="Yarın, 09:00" />
        </GlassButton>
        <GlassButton size="sm" material="tinted" className="bg-purple-600 text-white" onClick={() => send.setValue(at(nextMonday()))}>
          <Say en="Monday, 9:00" tr="Pazartesi, 09:00" />
        </GlassButton>
      </div>
      <p aria-live="polite" className="h-5 text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
        {when ? when.toLocaleString(lang(), { weekday: 'long', month: 'long', day: 'numeric', hour: lang() === 'tr' ? '2-digit' : 'numeric', minute: '2-digit' }) : ''}
      </p>
    </div>
  )
}
```

**Şunun için**

- Yakın ve aşağı yukarı bilinen bir zaman: sonra göndermek, bir hatırlatma, önümüzdeki haftalarda bir rezervasyon.
- Yalnız bir saat (`mode="time"`), rezerve edilebilene uyan bir dakika adımıyla (`minuteStep`).
- Bir makarayı çevirmenin rakam yazmaktan daha hızlı olduğu dokunmatik ekran.

**Şunun için değil**

- İnsanların ezbere bildiği (bir doğum günü) ya da çok uzak bir tarih: yazmak daha hızlıdır. Date Picker kullan.
- Bir günü haftada ya da ayda nereye düştüğüne bakarak seçmek: bunu bir takvim gösterir, makara göstermez. Calendar kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-reel.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> Davranış (yerel ayarın sırasıyla segmentler, ok tuşları, rakam yazmak, 12 saatlik düzende ÖÖ ve ÖS, min ve max, seçilemeyen tarihler, formun gönderdiği gizli input, içinde durduğu Field) UI SDK'nın Date Input'undan (`mode="time"` ile Time Input) gelir; bu yüzden Date Reel `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

<GlassDateReel aria-label="Send at" defaultValue="2026-12-10T09:00" minuteStep={5} onValueChange={(value) => schedule(value)} />
```

Cache Components açık bir Next.js projesinde onu bir `<Suspense>` içine koy: bugünün hangi gün olduğu ancak sayfa istendiğinde bellidir.

Değer UI SDK'nındır: bir ISO metni, `"2026-12-10T09:00"` (`mode="date"` ile `"2026-12-10"`, `mode="time"` ile `"09:00"`); `onValueChange` makara dönerken değil, durduğunda bir kez çalışır. Ay, gün, saat ve dakika döner durur; yıl biter. Saat sayfanın dilinin düzenindedir: Türkçede 24 saattir, ÖÖ/ÖS makarası çıkmaz; 12 saatlik bir dilde (İngilizcede AM/PM) o makara da biter. Şeridin üstündeki ya da altındaki bir girdiye dokunmak onu şeride çevirir; fare tekerleği de makarayı çevirir. Değeri başka bir yerden ayarlamak için (yarın dokuz için bir buton) UI SDK'nın controller'ını ver (`createDateInputController()`): makaralar ona sırayla döner.

Hareket, Arc UI'ın Date reel'inde kare kare ölçüldü ve kitin kendi kodunda yeniden kuruldu (`DATE_REEL`): bir satır tamburu 20° döndürür ve uzaklaştıkça daralır, parmağın altında tamburun yüzü onunla birlikte gider, bir savurma sürtünmeyle yavaşlar ve bir girdiye tam inmesi için biraz yeniden biçimlenir, bırakılan makara sekmeyen bir yayla yerine oturur. Makaraların ortasından geçen şerit cam değil, düz bir dolgudur; üstündeki makaraların keskin bir kopyası, şeridin tuttuğunu gösterir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `mode` | `'datetime' \| 'date' \| 'time'` | `'datetime'` | Hangi makaralar: tarih ve saat, yalnız tarih ya da yalnız saat (UI SDK'nın Time Input'u üzerinde). |
| `value / defaultValue / onValueChange` | `string \| null` | — | UI SDK'nın Date Input'undaki gibi, her değişikliğin nedeniyle. Verilmezse makaralar şimdiden başlar. |
| `min / max` | `string` | — | En erken ve en geç değer (ISO); dışında kalan değer geçersizdir ve şeritteki yazı kırmızıya döner. Yıl makarasının sınırları da bunlardır (varsayılan: 100 yıl geri, 20 yıl ileri). |
| `minuteStep` | `1 \| 5 \| 10 \| 15 \| 30` | `1` | Dakika makarasının iki girdisi arasındaki dakika. Ok tuşları girdiden girdiye gider; iki girdi arasına yazılan dakika yakın olanına alınır. |
| `hourCycle` | `12 \| 24` | — | 12 ya da 24 saatlik düzen. Varsayılan, yerel ayarınki: Amerikan İngilizcesinde 12, Türkçede 24. |
| `locale` | `string` | — | Makaraların sırası, ay adları ve saat düzeni (ÖÖ/ÖS yalnızca 12 saat kullanan dillerde; Türkçede yok). Varsayılan, sayfanın dili. |
| `unavailable` | `DateMatchers` | — | Seçilemeyen tarihler, UI SDK'nın Calendar'ındaki gibi. |
| `intro` | `boolean` | `true` | Seçici ilk görüldüğünde makaralar birbiri ardına dönerek gelir. |
| `controller` | `DateInputController` | — | Onu başka yerden ayarlamak, temizlemek ya da odaklamak için UI SDK'nın controller'ı: böyle ayarlanan değere makaralar döner. |
| `name / form / required / disabled / readOnly` | `UI SDK Date Input` | — | UI SDK'nın Date Input'undaki gibi: form ISO değeri `name` altında gönderir. |

## Erişilebilirlik

- UI SDK'nın spinbutton grubudur; Field'ının etiketiyle ya da `aria-label` ile adlandırılır: her makara kendi segmentinin input'udur, birimiyle adlandırılır ve değeriyle okunur.
- Tab makaradan makaraya geçer; ok tuşları, Page Up ve Page Down, Home ve End ile rakamlar odaktakini değiştirir, makara da onların ayarladığına döner.
- Telefonda bir basış makarayı çevirir ve klavye açmaz.
- Hareketi azalt açıksa makaralar girdilerine hemen gider ve yalnızca belirerek gelir.

Source: https://liquidglasskit.vercel.app/tr/docs/date-reel
