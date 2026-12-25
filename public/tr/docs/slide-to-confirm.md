# GlassSlideToConfirm

> Kaydırarak onaylama rayı. Cam topuzu sona kadar sürükleyince tek bir bilinçli eylem çalışır; erken bırakırsan geri yaylanır.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'

const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

// An alarm laid on its side: your own clock on the left, Snooze and the slide stacked on the
// right. Snooze is a plain button, no glass: flat orange. The track is bare (`fill={false}`):
// the thumb pulls no fill behind it and bends the label alone. With `mirror`, the held thumb's
// rim picks up the orange button above it.
// Where the two would not fit side by side (a phone), the clock moves on top.
export default function Demo() {
  // Read after mounting, so the server's time is never shown.
  const [time, setTime] = useState('')
  useEffect(() => {
    setTime(clock())
    const id = setInterval(() => setTime(clock()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex flex-col items-center gap-8 @lg:flex-row @lg:justify-between">
        <div className="flex flex-col items-center @lg:items-start">
          <p className="flex items-center gap-2 text-lg text-neutral-600 dark:text-neutral-400">
            <HugeiconsIcon icon={AlarmClockIcon} className="size-5" />
            <span>
              <span className="font-light">Time to</span> <span className="font-display">wake up</span>
            </span>
          </p>
          <p className={`mt-1 text-7xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white ${time ? '' : 'invisible'}`}>{time || '00:00'}</p>
        </div>
        <div className="flex w-full max-w-72 flex-col gap-3">
          <button
            type="button"
            className="h-24 w-full cursor-pointer rounded-full bg-orange-500 text-xl font-semibold text-white transition-transform duration-150 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 motion-safe:active:scale-[0.97]"
          >
            Snooze
          </button>
          <GlassSlideToConfirm
            size="xl"
            fill={false}
            mirror
            icon={<span className="size-7 rounded-md bg-current" />}
            fillClassName="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            successLabel="Stopped"
            resetAfter={2600}
            onConfirm={() => {}}
          >
            Slide to stop
          </GlassSlideToConfirm>
        </div>
      </div>
    </div>
  )
}
```

**Şunun için**

- Yanlışlıkla dokunuşun tetiklememesi gereken sıradan bir eylem: para gönder, öde, kilidi aç, vardiyayı başlat.
- Bilinçli bir yatay hareketin onay penceresinin yerini aldığı, önce telefon için tasarlanan yüzeyler.

**Şunun için değil**

- Kolayca geri alınan eylemler: GlassButton kullan.
- Tek basışla başlayabilecek asenkron bir eylem: GlassActionButton kullan.
- Önce okunması gereken sonuçlar: bir onay penceresi kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slide-to-confirm.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

Davranış (odağı alan yerel range input, ok tuşları, ekran okuyucunun kendi hareketleri, ARIA) UI SDK'nın Slider'ından gelir; bu yüzden Slide to Confirm `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'

<GlassSlideToConfirm
  pendingLabel="Sending"
  successLabel="Sent"
  errorLabel="Not sent, slide to retry"
  onConfirm={send} // return the promise
>
  Slide to send $240
</GlassSlideToConfirm>
```

## Akış

- **Boşta.** Topuz başta berrak cam olarak durur; yönerge rayın içinde soluk yazar ve üzerinden sürekli bir ışık bandı geçer (`shimmer`).
- **Sürükle.** Topuz berrak cama dönüşür, geçtiği dolguyu ve etiketi büker; oku yerinde kalır ve dolgunun yazı rengini alır. Tutulurken yuvarlak kalır, hız onu gittiği yönde uzatır. Dolgu bir an geriden gelir; topuza, aralarındaki mesafe açıldıkça incelen bir köprüyle bağlıdır. Ray ve dolgu da topuzun çevresinde bir zar gibi şişer. Başa doğru itilince duvar biraz esner; topuz orada da yuvarlak kalır.
- **Erken bırak.** `threshold` altında topuz geri yaylanır; yolun yarısını geçen hızlı bir savurma ise onaylar. Dolgunun kuyruğu arkasından gelir ve emilir.
- **Son.** Sona kadar götürülen topuz orada onaylanır; parmağın kalkmasını beklemez.
- **Bekleme.** Eşiği geçince topuz sona oturur, ray onun çevresinde bir halkaya çekilir ve `pendingLabel` yanında belirir, okun yerini bir döner simge alır; `onConfirm`'in döndürdüğü söz sonuçlanana dek.
- **Başarı.** Beyaz cam dolgunun rengine bürünür, okun çizgisi `successLabel`'ın yanında bir onay işaretine bükülür; işaret belirirken topuz büyüyüp yerine oturur. `resetAfter` vermezsen onaylı kalır; verirsen önce ray açılır ve `successLabel` onun kenarıyla birlikte çekilir, topuz ardından hızla başa döner ve başa çarparken hafifçe ezilir.
- **Hata.** `onConfirm` hata fırlatırsa ray yeniden açılır, topuz geri döner ve `errorLabel` bir sonraki sürüklemeye dek yönergenin yerini alır.

## Örnekler

### Dolgulu ray ve biraz süren bir eylem

```tsx
'use client'

import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Short and chunky: the `xl` track in a narrow width, with a one-word label.
export default function Demo() {
  return (
    <GlassSlideToConfirm className="max-w-64" size="xl" pendingLabel="Sending" successLabel="Sent" resetAfter={2600} onConfirm={() => wait(1400)}>
      Send
    </GlassSlideToConfirm>
  )
}
```

`fill={false}` rayı dolgusuz bırakır: topuz arkasından dolgu çekmez, yalnızca etiketi büker; ikonu açık sayfada koyu, koyu sayfada beyazdır. `fillClassName` o zaman yalnızca başarı rengini belirler. `mirror`, tutulan topuzun kenarının rayın çevresindeki sayfayı yansıtmasını sağlar; renkli bir komşu (sayfanın başındaki önizlemede turuncu buton) kendisine bakan kenarı aydınlatır, içindeki ikon da ışıldar. İkisi de sen istemedikçe kapalıdır: topuz yalnızca berrakken yansıtır, dururken asla.

Dolguyu `fillClassName` ile renklendir: `bg-*` dolgunun rengi, `text-*` ise üstüne yazılan etiketin ve cam berrakken topuzdaki ikonun rengidir. Topuz dururken berrak camdır, ikonu açık sayfada koyu, koyu sayfada beyazdır; eylem çalışırken beyaz cam olur (WebGL2 yoksa düz beyaz bir disk). Bileşen kabını doldurur; genişliği bir üst öğede ya da `className` ile ver.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `string` | — | Raydaki yönerge; kaydırıcının erişilebilir adı da budur. |
| `onConfirm` | `() => unknown` | — | Zorunlu. Topuz sona varınca bir kez çalışır; sonuçlanana dek beklemede kalmak için bir söz (promise) döndür. |
| `onConfirmError` | `(error) => void` | — | `onConfirm` hata fırlatınca çağrılır; topuz geri yaylanır. |
| `pendingLabel` | `string` | — | `onConfirm` çalışırken döner simgenin yanında yazar. |
| `successLabel` | `string` | — | Başarıdan sonra onay işaretinin yanında yazar. |
| `errorLabel` | `string` | — | Hatadan sonra, bir sonraki sürüklemeye dek yönergenin yerini alır. |
| `threshold` | `number` | `0.9` | Bırakınca onaylanması için topuzun geçmesi gereken ray payı; hızlı bir savurmada rayın yarısı yeter. Sonun kendisi, bırakmayı beklemeden onaylar. |
| `resetAfter` | `number` | `0` | Başarıdan sonra rayın yeniden açılmasından önceki milisaniye. `0` onaylı kalır. |
| `hint` | `boolean` | `true` | Dokunulana dek topuzu birkaç saniyede bir hafifçe iter. Hareketi azalt açıksa kapalıdır. |
| `shimmer` | `boolean` | `true` | Etiket soluk durur ve üzerinden bir ışık bandı geçer; dururken de, topuz sürüklenirken de. `false` etiketi düz bırakır. Hareketi azalt açıksa kapalıdır. |
| `icon` | `ReactNode` | `chevron` | Topuzun boştaki ikonu. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Ray yüksekliği 40, 48, 56 ya da 96 px. |
| `fillClassName` | `string` | `'bg-[#3291FF] text-white'` | Dolgunun sınıfları: rengi ve üstündeki yazının rengi. |
| `fill` | `boolean` | `true` | `false` rayı dolgusuz bırakır: topuzun arkasında dolgu olmaz; `fillClassName` yalnızca başarıyı renklendirir. |
| `mirror` | `boolean` | `false` | Tutulan topuzun kenarı rayın çevresindeki sayfayı yansıtır: renkli bir komşu kendisine bakan kenarı aydınlatır, ikon da ışıldar. |
| `disabled` | `boolean` | `false` | Bileşeni soluklaştırır; imleç ve klavyeyi yok sayar. |
| `className` | `string` | — | Rayın genişliği ve konumu. |

## Erişilebilirlik

- Adını yönergeden alan, rayın tamamını kaplayan yerel bir range input: telefonun ekran okuyucusu onu rayın her yerinde bulur ve kendi hareketleriyle oynatır. Değeri kaydırmanın gönderildiği yerdir: bir adım, son ya da yeniden baş.
- Ok tuşları topuzu onda bir, Page Up ve Page Down beşte bir oynatır; Home geri döndürür, End onaylar. Space ya da Enter basılı tutulunca topuz sona süzülür; erken bırakılırsa geri yaylanır.
- Bir `role="status"` bölgesi bekleme, başarı ve hata etiketlerini duyurur. Beklemede ya da onaylıyken kaydırıcı odağı korur ve `aria-readonly` olur.
- Başarı yalnız renkle anlatılmaz: ok onay işaretine dönüşür ve etiket yanına yazılır.
- Dokunmatik ekranda bileşenin üstünde dikey kaydırma çalışmaya devam eder. Hareketi azalt açıksa her durum anında gösterilir.

Source: https://liquidglasskit.vercel.app/tr/docs/slide-to-confirm
