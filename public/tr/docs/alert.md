# GlassAlert

> Sayfada, önemli olduğu yerde duran bir mesaj: ilgili formun üstünde ya da bir listenin başında. Kapattığında katlanıp gider, altındakiler yerine çıkar.

```tsx
'use client'

import { useState } from 'react'

import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const legs = [
  { from: 'Tbilisi', to: 'Kutaisi', at: 'Fri 8:40' },
  { from: 'Kutaisi', to: 'Batumi', at: 'Sun 14:15' },
]

// The message stands over the trip it is about. Close it: it folds away and the trip moves up into its
// place. Press "Move to 9:55" and it turns into the answer, where it stands.
export default function Demo() {
  const [moved, setMoved] = useState(false)
  return (
    <div className="flex h-72 w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white">
      {moved ? (
        <GlassAlert tone="green" title="You are on the 9:55" dismissible>
          The new ticket is in your inbox. The seat is the same.
        </GlassAlert>
      ) : (
        <GlassAlert tone="orange" title="The 8:40 to Kutaisi is cancelled" dismissible actions={<GlassAlertAction onClick={() => setMoved(true)}>Move to 9:55</GlassAlertAction>}>
          Snow on the Rikoti pass. The next train leaves an hour and a quarter later.
        </GlassAlert>
      )}
      <GlassPanel className="px-4 text-sm">
        <ul>
        {legs.map(({ from, to, at }) => (
          <li key={to} className="flex h-12 items-center justify-between gap-4 border-b border-current/15 last:border-0">
            <span className="font-medium">
              {from} to {to}
            </span>
            <span className="tabular-nums opacity-70">{at === 'Fri 8:40' && moved ? 'Fri 9:55' : at}</span>
          </li>
        ))}
        </ul>
      </GlassPanel>
    </div>
  )
}
```

**Şunun için**

- Devam etmeden önce bilinmesi gereken, ilgili olduğu yerin yanında duran bir şey: iptal edilen bir tren, reddedilen bir kart.
- Süren bir durum ve onun için yapılabilecek bir iki şey.

**Şunun için değil**

- Kendiliğinden gidebilecek bir haber: Toast kullan.
- Önce yanıtlanması gereken bir soru: Dialog kullan.
- Bütün sayfa boyunca, herkes için bir haber: Banner kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/alert.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

## Kullanım

```tsx
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

<GlassAlert tone="orange" title="Your passport ends in April">
  Georgia lets you in until the day it ends.
</GlassAlert>

<GlassAlert
  tone="red"
  title="The payment did not go through"
  actions={<GlassAlertAction onClick={retry}>Try again</GlassAlertAction>}
  open={failed}
  onOpenChange={setFailed}
  dismissible
>
  The bank turned the card down.
</GlassAlert>
```

Dokunulmaz, okunur; bu yüzden varsayılan hâli sadedir: tonuyla hafifçe boyanmış bir plaka, tonun işareti ve yumuşak butonlar. Tek başına bir satır butonunu sonunda tutar; başlık ve metin varsa butonlar onların altında durur. Kapanması 250 ms sürer ve sütunundaki boşluğu da onunla gider; bu yüzden gittiğinde hiçbir şey zıplamaz. `open` ile aynı şekilde açılır. Ona başka yazılar ve başka bir ton verirsen, önce sorun sonra yanıt gibi, aynı uyarı kalır: yeni yüksekliğine kayarak geçer.

## Örnekler

### Beş ton

```tsx
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

// The five tones, each with its own mark: the colour is never all there is to tell them apart by. A
// single line keeps its button at its end, and lets it down under the words where there is no room.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <GlassAlert title="Quiet hours are from 23:00 to 7:00" />
      <GlassAlert tone="blue" title="A new version is ready" actions={<GlassAlertAction>Reload</GlassAlertAction>} />
      <GlassAlert tone="green" title="Your booking is confirmed">
        Four nights at Pine Lodge, 12 to 16 March.
      </GlassAlert>
      <GlassAlert tone="orange">Two of the guests have not sent their passports yet.</GlassAlert>
      <GlassAlert
        tone="red"
        title="The payment did not go through"
        actions={
          <>
            <GlassAlertAction>Try again</GlassAlertAction>
            <GlassAlertAction>Use another card</GlassAlertAction>
          </>
        }
      >
        The bank turned down the card that ends in 4821. Nothing was taken.
      </GlassAlert>
    </div>
  )
}
```

### Bir resmin üstünde

```tsx
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

// Over a picture the plain wash would be lost. `variant="glass"` is a card of glass in the tone's
// colour: the shapes show through it, bent at its rim, and the words follow what is behind them.
export default function Demo() {
  return (
    <div className="relative grid w-full max-w-lg gap-4 overflow-hidden rounded-3xl bg-[#17607a] px-5 py-10 sm:px-10">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-20 -left-6 size-40 rounded-full bg-[#ffd60a]" />
        <span className="absolute top-20 -right-10 size-56 rounded-full bg-[#f2f0e6]" />
        <span className="absolute -bottom-12 left-1/4 size-48 rounded-full bg-[#2596ab]" />
      </div>
      <GlassAlert variant="glass" tone="red" title="Strong wind on the lake" dismissible actions={<GlassAlertAction>See the forecast</GlassAlertAction>}>
        The boats stay in until Thursday morning.
      </GlassAlert>
      <GlassAlert variant="glass" tone="blue" title="The upper path is open again" />
    </div>
  )
}
```

`variant="glass"`, bir resmin ya da haritanın üstünde duran alert için tonun camından bir Card'dır. Düz bir sayfada bükecek bir şeyi yoktur: orada sade bırak.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | Ne tür bir haber olduğu: bilgi (mavi), oldu (yeşil), dikkat (turuncu), olmadı (kırmızı). İşareti de o getirir. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Tonuyla hafifçe boyanmış bir plaka ya da bir resmin üstü için o tonda camdan bir kart. |
| `title` | `ReactNode` | — | Birkaç sözcükle haber. Bir başlıksa ona bir başlık elemanı (`<h3>`) ver. |
| `children` | `ReactNode` | — | Başlığın söyleyemediği. |
| `actions` | `ReactNode` | — | Bunun için ne yapılabileceği: bir ya da iki `GlassAlertAction`. |
| `icon` | `ReactNode` | — | Tonun işareti yerine kendi ikonun; hiç olmasın dersen `null`. |
| `dismissible` | `boolean` | `false` | Ona kendisini kapatan bir buton ekler. |
| `open / defaultOpen` | `boolean` | `true` | Orada olup olmadığı: sen yönetirsin ya da yalnızca başlangıcını verirsin. |
| `onOpenChange` | `(open: boolean) => void` | — | Butonuna basılınca `false` ile çalışır. |
| `closeLabel` | `string` | `'Close'` | Ekran okuyucunun o buton için söylediği. Sayfanın dilinde yaz. |
| `className` | `string` | — | Genişliği, kenar boşlukları, köşeleri (varsayılan 20 px). |
| `GlassAlertAction asChild` | `boolean` | `false` | Butonun görünümünü bir `<button>` yerine kendi bağlantına koyar. Diğer her prop butonundur. |
| `GlassAlertAction variant / size` | `'quiet' \| 'bare' \| 'solid' \| 'destructive' / 'sm' \| 'md' \| 'lg' \| 'xl'` | `'quiet' / 'md'` | GlassSoftButton'ınkiler: asıl buton için `solid`; 28, 32, 40 ya da 48 px. |

## Erişilebilirlik

- Bir `status`'tür; sayfa açıkken gelen turuncu ya da kırmızı olan bir `alert`'tir ve hemen okunur. Değiştirmek için kendi `role`'ünü ver.
- Renk duyulmaz, herkes tarafından da görülmez: ne olduğunu başlıkta söyle. Her tonun ayrıca kendi işareti vardır.
- Klavyeden kapatılınca Tab onun durduğu yerden devam eder.
- Hareketi azalt açıksa yalnızca solar, hiçbir şey katlanmaz; WebGL2 yoksa cam düz, buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/alert
