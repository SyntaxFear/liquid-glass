# GlassInput

> Buzlu camdan bir metin alanı. İçine yazınca temizle düğmesi ucundan bir damla olarak kopar; temizleyince damla geri erir. Kontrolden geçemeyen bir değer alanı sallar ve mesajı altında belirir.

```tsx
'use client'

import { Field, FieldLabel } from '@ui-sdk/react/field'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import { useLayoutEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { followGlass } from '@/components/liquid-glass/glass-layer'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Subscribe with the field empty, or with "hollis": the Field shakes and the message rises
// in under it, then goes up and out two seconds later. The field has no clear button here
// (`clearable={false}`): Subscribe beside it is the one thing to press.
// Where there is no room for the two side by side (a phone, a narrow column: the demo asks its
// own width, `@container`, not the screen's) the button goes under the field, in the middle and as wide as its word, and moves
// down out of the message's way while it shows (`onShownChange`); the glass is told it moves (`followGlass`).
// The button is tinted glass in Apple's system blue, the one colour on the page.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field (it
// stays still while the Field shakes): plain DOM, every cell draws its own top and left line,
// fainter towards the edge.
const Grid = () => (
  <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
    {Array.from({ length: COLS * ROWS }, (_, i) => (
      <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
        <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
        <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
      </span>
    ))}
  </div>
)

export default function Demo() {
  const [subscribed, setSubscribed] = useState('')
  // Which message's pill is showing: the button makes room while either is.
  const [missing, setMissing] = useState(false)
  const [mismatch, setMismatch] = useState(false)
  const room = missing || mismatch
  const slot = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (slot.current) followGlass(slot.current)
  }, [room])
  return (
    <div className="@container relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center">
      {/* The field and its button on one row, the same height (both `lg`, 48 px) (one under the other where it is narrow). The
          label above the field and the message below it are placed off its edges, so the row is
          laid out by the two alone. */}
      <form
        className="flex w-full max-w-md flex-col gap-2 @md:flex-row @md:items-center"
        onSubmit={(event) => {
          event.preventDefault()
          setSubscribed(String(new FormData(event.currentTarget).get('email')))
        }}
      >
        <div className="relative min-w-0 @md:flex-1">
          <Grid />
          {/* Relative: the label and the message are placed off the Field, which is what shakes. */}
          <Field name="email" className="relative">
            <FieldLabel className="absolute bottom-full mb-2 px-4 text-sm font-medium text-neutral-900 dark:text-white">Email</FieldLabel>
            <GlassInput
              size="lg"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              clearable={false}
              start={<HugeiconsIcon icon={Mail01Icon} />}
              onValueChange={() => setSubscribed('')}
              className="w-full"
            />
            <div className="absolute inset-x-0 top-full mt-2">
              <GlassInputError match="valueMissing" onShownChange={setMissing}>
                Enter your email address.
              </GlassInputError>
              <GlassInputError match="typeMismatch" onShownChange={setMismatch}>
                Enter a valid email address.
              </GlassInputError>
            </div>
          </Field>
        </div>
        {/* Moved by a transform, so the field above it stays where it is: down by the message's
            height and its gaps (12 + 32 px) while one shows, only where it stands under the field. */}
        <div
          ref={slot}
          className={`@max-md:self-center transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${room ? '@max-md:translate-y-11' : ''}`}
        >
          <GlassButton type="submit" size="lg" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            {subscribed ? 'Subscribed' : 'Subscribe'}
          </GlassButton>
        </div>
      </form>
    </div>
  )
}
```

**Şunun için**

- Bir formdaki kısa metin: ad, e-posta adresi, web sitesi, bir kod.
- Birinin bir kez yazıp doğru girmesi gereken bir değer: kullanıcı adı, kupon, referans numarası.
- Etrafında değerin parçası olmayan sabit sözcükler olan metin (`https://`, `.com`, bir birim).

**Şunun için değil**

- Aynı anda birkaç türde arayıp sonuç göstermek: Search kullan.
- Bilinen bir listeden seçmek: Select kullan.
- Birkaç satıra yayılan uzun metin: Textarea kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/input.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button ve Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

> Davranış (yerel alan, içinde olduğu form, UI SDK'nın Field'ı ile etiketi ve hataları, her değişikliğin nedeni) UI SDK'nın Input'undan gelir; bu yüzden Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'

<form onSubmit={subscribe}>
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <GlassInput type="email" required autoComplete="email" placeholder="you@example.com" clearLabel="Clear email" />
    <GlassInputError match="valueMissing">Enter your email address.</GlassInputError>
    <GlassInputError match="typeMismatch">Enter a valid email address.</GlassInputError>
  </Field>
  <GlassButton type="submit">Subscribe</GlassButton>
</form>
```

Boşken alan tek bir cam gövdedir. Yazınca temizle düğmesi alanın ucundan bir damla olarak kopar, gövde ona yer açmak için geri çekilir ve damla dışarı çıkınca çarpısı bulanıktan netleşerek gelir. Ona basınca yazı gider, imleç alanda kalır ve damla geri erir. Alan bir yüzeydir: imlecin altında kıpırdamaz, bir basış bastığı yeri aydınlatır ve imleci yerleştirmek hiçbir şeyi eritmez. Camı Search'ün alan camıdır: buzlu, en dış kenarında çok ince koyu bir çizgi ve Card'ın gölgesiyle; böylece yan yana bir alan ve bir arama alanı tek bir malzemedir. Cam berraktır, bu yüzden bükecek bir arka plana ihtiyaç duyar.

## Doğrulama

Kontrolden geçemeyen bir değerle (`required`, `type="email"`, `pattern`…) bir form gönderilince alan iki yana sallanır: her yöne iki piksel, 200 ms'de (bir Field içindeyse etiketiyle birlikte bütün Field). Aynı anda mesajı alanın altında bir hap olarak belirir: biraz aşağıdan, biraz küçük ve bulanık, yerini az geçen bir yayla gelir. İki saniye sonra hap yukarı çıkar, büyür ve bulanıklaşarak gider; yeniden gönderince eskisi giderken yenisi gelir. Kodun alanı geçersiz işaretlediğinde de (Field'ın `invalid`'ı) alan sallanır. `GlassInputError`, UI SDK'nın FieldError'ıdır: Field içinde GlassInput'tan hemen sonra, her mesaj için bir tane ve aynı `match` ile koy. Kendine yer ayırmaz (hap altındakinin üstünde süzülür) ve hap gittikten sonra da mesaj ekran okuyucular için yerinde kalır; `hideAfter={0}` hapı da tutar. Sallanma ve hap, Lué Studio'nun iletişim formundan (lue.studio/contact) alındı: kodundan okundu ve bir kaydıyla kare kare karşılaştırıldı.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik. |
| `start` | `ReactNode` | — | Camın içinde, yazıdan önce: bir ikon ya da `https://` gibi bir metin. Değerin parçası değildir. |
| `end` | `ReactNode` | — | Camın içinde, yazıdan sonra ve damladan önce. |
| `clearable` | `boolean` | `true` | Yazı varken alanın ucundan damla olarak kopan bir temizle düğmesi. |
| `clearLabel` | `string` | `'Clear'` | Temizle düğmesinin erişilebilir adı. Sayfanın dilinde yaz. |
| `shake` | `boolean` | `true` | Değer kontrolden geçemeyince iki yana sallanır: bir gönderimde ve Field onu geçersiz işaretlediğinde. Bir Field içindeyse etiketi ve mesajıyla birlikte bütün Field sallanır. |
| `value / defaultValue / onValueChange` | `UI SDK Input` | — | UI SDK'nın Input'undaki gibi: kontrollü alan için değer ya da başladığı değer; ve değişiklik, nedeniyle birlikte (`input-change`, `clear-press`, `reset`, `imperative`). `details.cancel()` yazıyı olduğu gibi bırakır. |
| `controller` | `InputController` | — | `@ui-sdk/react/input` içindeki `createInputController()` ile: alanı her yerden okur, yazar, temizler ve odaklar. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Berrak cam arkasındakini buzlar ve büker; renkli cam kendi `bg-*` sınıfının rengini alır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted`; yalnız clear cam. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`; `tint`, `blur` ya da `optics` verirsen `liquid`. |
| `tint` | `number` | `0.74` | Berrak cam: arka planı ne kadar ton örter (0–1). |
| `blur` | `number` | `3.5` | Berrak cam: arka planın ne kadar buzlandığı, px. |
| `className` | `string` | — | Camın üzerinde: genişliği (varsayılan 18rem) ve renkli cam için `bg-*`'ı. |
| `inputClassName` | `string` | — | İçerideki yerel input üzerinde. |
| `GlassInputError match` | `ValidityKey \| boolean` | — | Mesajın ne zaman göründüğü, UI SDK'nın FieldError'ındaki gibi: bir geçerlilik bayrağı (`'valueMissing'`, `'typeMismatch'`…), kendi hatan için `true` ya da her sorun için boş. |
| `GlassInputError hideAfter` | `number` | `2000` | Hapın yukarı çıkıp gitmeden önce kaldığı süre (ms); `0`, değer yanlış kaldıkça tutar. Mesaj her iki durumda da ekran okuyucular için yerinde kalır. |
| `GlassInputError onShownChange` | `(shown: boolean) => void` | `—` | Hap gelirken `true`, gitmeye başlarken `false` ile, aynı karede çağrılır. Hap yer kaplamaz; altındakinin ona yer açması bununla olur: örnek, telefonda butonunu aşağı kaydırır. |
| `…` | `input props` | — | Her yerel input prop'u input'a gider: `type`, `name`, `placeholder`, `autoComplete`, `required`, `pattern`, `disabled`, `readOnly`… |

## Erişilebilirlik

- Yerel bir `<input>`: yazı düzenleme, seçim, otomatik doldurma ve form her zamanki gibi çalışır. Ona bir Field etiketiyle ya da `aria-label` ile ad ver.
- Temizle düğmesi adını `clearLabel`'dan alan bir butondur. Yalnızca yazı varken sekme sırasındadır; basınca alanı boşaltır, `clear-press` bildirir ve imleci geri koyar.
- Bir Field içinde geçersiz bir değer input'u `aria-invalid` olarak işaretler ve Field'ın hataları onu açıklar.
- Başarısız bir kontrol input'u `aria-invalid` olarak işaretler, onu mesajla (UI SDK'nın FieldError'ı) açıklar ve odağı ona taşır. Hap, o mesajın ekran okuyuculardan gizli bir resmidir; hap gittikten sonra mesaj yerinde kalır.
- Hareketi azalt açıksa çarpı ve hap yalnızca solarak gelir ve gider, alan sallanmaz; damlanın kendi hareketi motorundur ve hareketi azalt onu durdurur.
- WebGL2 yoksa ucunda temizle düğmesi olan düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/input
