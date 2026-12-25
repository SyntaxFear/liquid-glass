# GlassOtpInput

> Her karakteri için bir cam hücresi olan tek kullanımlık kod. Rakam hücresine düşerken ışıklı kenar sıradakine geçer; doğru kod hepsinin üzerinden bir ışık gönderir.

```tsx
'use client'

import { useState } from 'react'

import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write 482 196, or paste it with its space: each digit drops into its cell while the lit rim moves
// on, and a light runs across. Any other six digits are wrong: they turn red and shake, and the next
// digit begins a new code.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the cells: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassOtpInput
        aria-label="Code from the message"
        groups={[3, 3]}
        onValueChange={() => setAnswer(null)}
        onComplete={(code) => setAnswer(code === '482196' ? 'right' : 'wrong')}
        success={answer === 'right'}
        invalid={answer === 'wrong'}
      />
      <p role="status" className="absolute top-[calc(50%+44px)] text-sm text-neutral-600 dark:text-neutral-400">
        {answer === 'right' ? 'That is it. You are in.' : answer === 'wrong' ? 'Not that one. Try 482 196.' : 'The code is 482 196'}
      </p>
    </div>
  )
}
```

**Şunun için**

- Mesajdan, e-postadan ya da doğrulama uygulamasından gelen bir kod.
- Kısa bir PIN, `mask` ile; bir biletin numarası, `pattern` ile.

**Şunun için değil**

- Parola: Password Input kullan.
- Uzunluğu belli olmayan ya da sekizden uzun her şey: Input kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/otp-input.json
```

> Davranış (hücrelerin altındaki tek input, aralarında gezen imleç, tuşlar, yapıştırma, form) UI SDK'nın OTP Input'undan gelir; bu yüzden OTP Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)

<GlassOtpInput
  aria-label="Code from the message"
  groups={[3, 3]}
  onValueChange={() => setAnswer(null)}
  onComplete={async (code) => setAnswer((await verify(code)) ? 'right' : 'wrong')}
  success={answer === 'right'}
  invalid={answer === 'wrong'}
/>
```

`onComplete` son hücre dolunca çalışır; onu kim doldurmuş olursa olsun: bir el, bir yapıştırma ya da mesajı okuyan telefon. Yapıştırılan metinde boşluk ve tire olabilir. `invalid` hücreleri kırmızıya çevirir, sallar ve kodun tamamını seçer; böylece sıradaki rakam yenisini başlatır. `success` onları ilkinden sonuncusuna yeşile çevirir. İkisini de sözle de söyle: renk tek başına herkese ulaşmaz.

## Örnekler

### Harfler, bir PIN, bir form

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

// A PIN of four shows dots. The code on a ticket has letters in it, and takes nothing else. Send the
// form with a cell empty: it waits, and says so.
export default function Demo() {
  return (
    <GlassForm className="max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="ticket">
        <GlassFieldLabel>Ticket</GlassFieldLabel>
        <GlassOtpInput size="sm" groups={[4, 3]} pattern="alphanumeric" autoComplete="off" defaultValue="KZB4" required />
        <GlassFieldHint>Seven letters and digits, on its back.</GlassFieldHint>
        <GlassFieldError>The ticket has seven.</GlassFieldError>
      </GlassField>
      <GlassField name="pin">
        <GlassFieldLabel>PIN of the door</GlassFieldLabel>
        <GlassOtpInput length={4} mask autoComplete="off" required />
        <GlassFieldError>The PIN has four digits.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The door is open." className="ps-4" />
        <GlassFormSubmit pendingLabel="Opening" successLabel="Open" className="ms-auto">
          Open
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

Bu örnek ayrıca şunları kullanır: Form.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

`pattern` hangi karakterlerin alındığını söyler: `digits`, `letters`, `alphanumeric` ya da tek karakter için bir ifade. `groups` ayrı duran hücrelerin arasına bir çizgi koyar. Formda, tamamlanmamış bir kod formu bekletir; bir GlassField hatası da hücreleri `invalid` gibi kırmızıya çevirir. Mesajla gelmeyen her şey için otomatik doldurmayı `autoComplete="off"` ile kapat.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `length` | `number` | `6` | Kodun karakter sayısı, 4 ile 8 arası. `groups` varken onların toplamı. |
| `groups` | `number[]` | — | Kaç hücrenin bir arada durduğu; aralarında bir çizgiyle: `[3, 3]`. |
| `onComplete` | `(code: string) => void` | — | Son hücre dolunca kodun tamamıyla çağrılır. |
| `invalid` | `boolean` | `false` | Kod yanlış: kırmızı, sallanmış ve bütünüyle seçili. Bir GlassField'ın `invalid`'i de bunu yapar. |
| `success` | `boolean` | `false` | Kod doğru: yeşil, ve üzerinden bir ışık geçer. |
| `mask` | `boolean` | `false` | Karakterlerin yerine noktalar, bir PIN için. Parola alanı değildir: input metni olduğu gibi tutar. |
| `pattern` | `'digits' \| 'letters' \| 'alphanumeric' \| RegExp` | `'digits'` | Hangi karakterlerin alındığı; gerisi dışarıda kalır. |
| `value / defaultValue / onValueChange` | `string` | — | Kontrollü alan için kod ya da başladığı değer; ve değişiklik, nedeniyle birlikte. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Hücreler 36 × 44, 44 × 52 ya da 52 × 60 px'tir. Yer yoksa daralırlar. |
| `autoComplete` | `string` | `'one-time-code'` | Telefonun kodu mesajından önermesini sağlar. |
| `inputMode` | `string` | — | Dokunmatik ekranın klavyesi. Varsayılan: rakamlar için sayılar, yoksa harfler. |
| `disabled / readOnly / required` | `boolean` | `false` | Yerel bir input'taki gibi. |
| `name / form` | `string` | — | Kod formla bu adla gönderilir; bir GlassField'ın `name`'i de bunu yapar. |
| `controller` | `OTPInputController` | — | `createOTPInputController()` ile: onu her yerden okur, ayarlar, boşaltır ve odaklar. |
| `shake` | `boolean` | `true` | Kod kontrolden geçemeyince Input gibi iki yana sallanır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Sıranın üzerinde: hücrelerin arasındaki boşluk (`gap-*`, varsayılan 8 px). |
| `cellClassName` | `string` | — | Her hücrenin üzerinde: kendi boyutun ya da köşelerin. |
| `id / autoFocus / aria-*` | `input props` | — | Input'a gider. Diğer her prop sıraya gider. |

## Erişilebilirlik

- Ekran okuyucu için tek bir metin alanıdır; adını bir GlassField etiketinden ya da `aria-label`'dan alır. Hücreler onun yalnızca bir resmidir.
- ← ve → hücreden hücreye, Home ve End uçlara gider; bir rakam, üzerinde durulanın yerini alır. Backspace hücreleri sondan boşaltır. Dolu bir hücreye basmak oraya götürür.
- Kod her dilde soldan okunur; sayfa sağdan sola okunuyor olsa da.
- Hareketi azalt açıksa rakamlar ve ışıklı kenar hemen yerindedir, ışık geçmez; WebGL2 yoksa hücreler düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/otp-input
