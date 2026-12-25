# GlassForm

> Nesinin yanlış olduğunu bilen ve bunu bir kez söyleyen bir form. Seni ilk hatalı alana götürür, gönderilirken bekler ve sunucunun yanıtını ilgili alanın altına koyar.

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** The server: it takes a second, and knows one address already. */
const join = async (email: string) => {
  await new Promise((done) => setTimeout(done, 1200))
  return email !== 'mina@example.com'
}

// Press Join with the fields empty: the caret goes to the first one that is wrong. Fill them in and
// press it again: the fields wait while the button says so. With mina@example.com the answer comes
// back under the field it is about.
// Behind the form, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassForm
        className="max-w-80"
        onSubmit={async ({ email }: { email: string }) => {
          if (!(await join(email))) return { email: 'That address has an account.' }
        }}
      >
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your name.</GlassFieldError>
        </GlassField>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="mina@example.com" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        {/* The line beside its button: it comes and goes without moving anything. */}
        <div className="flex items-center gap-4">
          <GlassFormMessage sent="You are in. Look for our letter." className="ps-4" />
          <GlassFormSubmit pendingLabel="Joining" successLabel="Joined" className="ms-auto">
            Join
          </GlassFormSubmit>
        </div>
      </GlassForm>
    </div>
  )
}
```

**Şunun için**

- Birlikte gönderilen birkaç değer: kayıt, rezervasyon, adres.
- Tarayıcıdan geçen bir değeri (alınmış bir adresi) geri çevirebilen bir sunucu.

**Şunun için değil**

- Doldurulacak bir şeyi olmayan tek bir eylem: Action Button kullan.
- Değiştirildikçe uygulanan ayarlar: satır düzeninde Field kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

> Değerleri tarayıcı denetler ve toplar; mesajın ne zaman göründüğü ve odağın nereye gittiği UI SDK'nın Field'ından gelir, bu yüzden Form `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

<GlassForm
  onSubmit={async ({ email }: { email: string }) => {
    const answer = await join(email)
    if (answer.taken) return { email: 'That address has an account.' }
  }}
>
  <GlassField name="email">
    <GlassFieldLabel>Email</GlassFieldLabel>
    <GlassInput type="email" required className="w-full" />
    <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
  </GlassField>
  <GlassFormMessage sent="You are in." />
  <GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit>
</GlassForm>
```

`onSubmit` yalnızca bütün denetimler geçince çalışır. Değerleri düz bir nesne olarak alır: her ad için bir dize ya da `File`, bir ad birden çok kez geçiyorsa bir dizi; `name`'i varsa basılan buton da içindedir. Bir Promise döndürürsen form o sonuçlanana kadar bekler: alanlar etkisizdir ve ikinci bir gönderim hiçbir şey yapmaz. `{ ad: mesaj }` döndür ya da onunla reddet; her mesaj o adı taşıyan `GlassField`'ın altında durur, kullanıcı sayfanın başka bir yerine geçmediyse ilki odağı alır; yeni bir değer mesajını götürür. Başka bir adın mesajı `GlassFormMessage`'da durur. Fırlatılan başka her şey `onSubmitError`'a gider ve `GlassFormMessage` işin olmadığını söyler.

## Örnekler

### Özetle birlikte

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const book = () => new Promise<void>((done) => setTimeout(done, 1200))

// Press Book at once: with `summary` everything that is missing also stands over the fields, and
// each line goes to its own. A line leaves as its field is put right. Reset puts the first values back.
export default function Demo() {
  return (
    <GlassForm summary="Before we can book" className="max-w-lg" onSubmit={book}>
      <GlassFieldRow>
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Who is it for?</GlassFieldError>
        </GlassField>
        <GlassField name="phone">
          <GlassFieldLabel>Phone</GlassFieldLabel>
          <GlassInput required type="tel" autoComplete="tel" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Which number can we call?</GlassFieldError>
        </GlassField>
      </GlassFieldRow>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassNumberInput defaultValue={2} min={1} max={8} />
        <GlassFieldHint>More than eight? Call us.</GlassFieldHint>
      </GlassField>
      <GlassField name="note">
        <GlassFieldLabel optional="Optional">Note</GlassFieldLabel>
        <GlassTextarea rows={2} placeholder="A high chair, a birthday" className="w-full" />
      </GlassField>
      <div className="flex items-center gap-3">
        <GlassFormMessage sent="Booked for Friday, at eight." className="ps-4" />
        <GlassFormReset className="ms-auto" />
        <GlassFormSubmit pendingLabel="Booking" successLabel="Booked">
          Book
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

Bu örnek ayrıca şunları kullanır: Number Input.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-input.json
```

Uzun bir form, yanlış olan her şeyi alanların üstünde listeleyebilir: `summary`'ye bir başlık ver. Alanların üstünde açılan kırmızı bir Alert'tir; her satır kendi alanına gider ve alan düzelince kalkar.

Sıfırlama her alana ilk değerini geri koyar; Switch, Checkbox, Radio Group ve Slider'a da. Değerini kendin tuttuğun bir alan senin dediğin gibi kalır: onu `onReset` içinde ayarla.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `GlassForm onSubmit` | `(values, event) => void \| { name: message } \| Promise` | — | Bütün denetimler geçince değerlerle çalışır. Verilmezse form tarayıcınındır (`action`, `method`). |
| `GlassForm onSubmitError` | `(error: unknown) => void` | — | `onSubmit`'in fırlattığı ya da reddettiği şey `{ ad: mesaj }` değilse onunla çağrılır. |
| `GlassForm summary` | `ReactNode` | — | Bir başlık: verilirse yanlış olanlar alanların üstünde de listelenir. |
| `GlassForm …` | `form props` | — | Her yerel form prop'u: `onReset`, `noValidate`, `autoComplete`, `className`… |
| `GlassFormSubmit children` | `string` | `'Submit'` | Butonun durağan hâlde söylediği. |
| `GlassFormSubmit pendingLabel` | `string` | `'Sending'` | Form gönderilirken söylediği. Sayfanın dilinde yaz. |
| `GlassFormSubmit successLabel` | `string` | `'Sent'` | Form gönderildikten sonra, bir değer değişene kadar söylediği. Buton baştan üçünün en uzunu kadar geniştir. |
| `GlassFormSubmit …` | `GlassButton props` | — | Varsayılan olarak Apple'ın mavisiyle renkli; kendi `bg-*`'ın ya da `material="clear"` onun yerini alır. |
| `GlassFormReset` | `GlassButton props` | — | İlk değerleri geri koyar. Form gönderilirken kapalıdır. |
| `GlassFormMessage sent` | `ReactNode` | — | Form gönderildikten sonraki satır. |
| `GlassFormMessage failed` | `ReactNode` | `'That did not work. Try again.'` | Gönderilemediğinde ve nedenini başka bir şey söylemediğinde çıkan satır. Sayfanın dilinde yaz. |
| `GlassFormMessage children` | `ReactNode` | — | Formunkinin yerine kendi satırın. |
| `GlassFormMessage tone` | `'red' \| 'green'` | `'red'` | Kendi satırının rengi: kırmızı hemen, yeşil bir duraklamada okunur. |

## Erişilebilirlik

- Başarısız bir gönderim odağı ilk yanlış alana taşır; mesajı onu açıklar. Özet ayrıca duyurulmaz: adını başlığından alan bir düğme grubudur.
- Gönderilirken form ve butonu `aria-busy`, alanlar `inert`'tir ve odak butonda bekler; `pendingLabel` ile `successLabel` okunur.
- `GlassFormMessage` bir şey ters gidince `alert`, gönderilince `status`'tür.
- Hareketi azalt açıksa hiçbir şey sallanmaz ve etiketler solarak değişir; WebGL2 yoksa butonlar düzdür.

Source: https://liquidglasskit.vercel.app/tr/docs/form
