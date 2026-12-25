# GlassTextarea

> Birden çok satır için buzlu camdan bir alan. Yazdıkça cam her yeni satıra yer açmak için aşağı esner; yeri dolunca metin kayar.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write a few lines: the glass stretches down to make room for each, and Send steps down with it.
// Press Send with the field empty: the field shakes and the message rises in under it, and Send
// makes room for it.
// Send is tinted glass in Apple's system blue, the one colour on the page.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws
// its own top and left line, fainter towards the edge.
export default function Demo() {
  const [sent, setSent] = useState(false)
  return (
    <div className="relative isolate flex min-h-[24rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <form
        className="flex w-80 max-w-full flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(true)
        }}
      >
        <GlassField name="note">
          <GlassFieldLabel>Note for the driver</GlassFieldLabel>
          <GlassTextarea required placeholder="The gate code, where to leave it…" className="w-full" onValueChange={() => setSent(false)} />
          <GlassFieldError match="valueMissing">Write a note first.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {sent ? 'Sent' : 'Send'}
        </GlassButton>
      </form>
    </div>
  )
}
```

**Şunun için**

- Bir cümle ya da daha uzun metin: not, mesaj, açıklama.
- Tek satırla başlayıp büyüyen bir mesaj kutusu (`rows={1}`).

**Şunun için değil**

- Tek satırlık kısa metin: Input kullan.
- Bir şey aramak: Search kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/textarea.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Button ve Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (yerel alan, boyutu, form ve UI SDK'nın Field'ı) UI SDK'nın Textarea'sından gelir; bu yüzden Textarea `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

<Field name="note">
  <FieldLabel>Note for the driver</FieldLabel>
  <GlassTextarea required rows={3} maxRows={8} />
  <GlassInputError match="valueMissing">Write a note first.</GlassInputError>
</Field>
```

Camı, yazısı ve köşeleri Input'unkidir; ikisi bir formda tek bir malzeme olarak durur ve tek satırı aynı `size`'daki bir Input ile tam aynı yüksekliktedir. Metin yeni satırına hemen kavuşur, cam 250 ms içinde, salınmadan izler: bir satır dakikada defalarca yazılır. Kontrolden geçemeyen bir değer alanı sallar; mesajı Input'taki gibi `GlassInputError`'dır.

## Örnekler

### Mesaj kutusu

```tsx
'use client'

import { useState } from 'react'

import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

// One line until there is more to say. Enter sends, Shift+Enter starts a new line, and past five
// lines the text scrolls. The messages are GlassMessage's: flat, with no glass of their own.
export default function Demo() {
  const [field] = useState(createInputController)
  const [messages, setMessages] = useState(['Are we still on for Friday?'])
  const send = (value: string) => {
    if (!value.trim()) return
    setMessages((before) => [...before, value.trim()].slice(-3))
    field.clear()
  }
  return (
    <div className="flex min-h-[18rem] w-80 max-w-full flex-col justify-end gap-3">
      <div aria-live="polite">
        {messages.map((message, i) => (
          <GlassMessage key={`${i}-${message}`} from="me">
            {message}
          </GlassMessage>
        ))}
      </div>
      <GlassTextarea controller={field} rows={1} maxRows={5} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json
```

`submitShortcut="enter"` Enter ile gönderir, yeni satırı Shift+Enter'a bırakır; `mod+enter` bunun tersidir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `rows` | `number` | `3` | Boşken yeri olan satır sayısı. |
| `maxRows` | `number` | `8` | Büyüdüğü en çok satır; sonrasında metin kayar. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input'un boyutları: tek satır 32, 40 ya da 48 px yüksekliktedir. |
| `shake` | `boolean` | `true` | Değer kontrolden geçemeyince Input gibi iki yana sallanır. |
| `value / defaultValue / onValueChange` | `UI SDK Textarea` | — | Kontrollü alan için değer ya da başladığı değer; ve değişiklik, nedeniyle birlikte. |
| `controller` | `InputController` | — | `createInputController()` ile: alanı her yerden okur, yazar, temizler ve odaklar. |
| `submitShortcut` | `'enter' \| 'mod+enter'` | — | Hangi tuşların gönderdiği. Verilmezse Enter hep yeni satır açar. |
| `onSubmit` | `(value: string, details) => void` | — | O kısayolda çalışır. Verilmezse kısayol alanın çevresindeki formu gönderir. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Berrak cam arkasındakini buzlar ve büker; renkli cam kendi `bg-*` sınıfının rengini alır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `tint` | `number` | `0.74` | Berrak cam: arka planı ne kadar ton örter (0–1). |
| `blur` | `number` | `3.5` | Berrak cam: arka planın ne kadar buzlandığı, px. |
| `optics` | `GlassOptics` | — | Cam için ince ayar, Input'taki gibi. |
| `className` | `string` | — | Camın üzerinde: genişliği (varsayılan 18rem), köşeleri ve renkli cam için `bg-*`'ı. |
| `inputClassName` | `string` | — | İçindeki yerel textarea'nın üzerinde. |
| `…` | `textarea props` | — | Her yerel textarea prop'u textarea'ya gider: `name`, `placeholder`, `required`, `maxLength`, `disabled`, `readOnly`… |

## Erişilebilirlik

- Yerel bir `<textarea>`: düzenleme, seçim, yazım denetimi ve form her zamanki gibi çalışır. Ona bir Field etiketiyle ya da `aria-label` ile ad ver.
- Başarısız bir kontrol onu `aria-invalid` olarak işaretler, mesajla açıklar ve odağı ona taşır.
- Hareketi azalt açıksa cam yeni yüksekliğini hemen alır ve alan sallanmaz; WebGL2 yoksa düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/textarea
