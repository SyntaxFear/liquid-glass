# GlassSignaturePad

> Üstünde imza çizgisi olan buzlu bir cama elle yazılan bir ad. Mürekkep, elin yavaşladığı yerde kalın, hızlandığı yerde incedir.

```tsx
'use client'

import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Sign on the line: slow, the ink is thick, and quick, it is thin. Undo runs the last stroke backwards, and
// Clear all of them. Or press “Type instead” and write your name.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSignaturePad aria-label="Your signature" />
    </div>
  )
}
```

**Şunun için**

- Bir şeyle birlikte giden bir imza: bir sözleşme, bir teslimat, bir onay.
- Daha önce atılmış bir imzayı herhangi bir boyutta göstermek (`readOnly`).

**Şunun için değil**

- İmza gerekmeyen bir onay: Checkbox ya da Slide to Confirm kullan.
- Yalnızca bir ad: Input kullan.
- Zaten imzalanmış bir kâğıdın resmi: File Upload kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/signature-pad.json
```

> Çevresindeki Field (etiketi, hataları, kapalı olup olmadığı) UI SDK'nındır; bu yüzden Signature Pad `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir. Mürekkep kendisinindir: hiçbir çizim kütüphanesi kullanılmaz.

## Kullanım

```tsx
import { GlassSignaturePad, signatureToPng, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

// In a form: a PNG in a data URL, under this name.
<GlassSignaturePad name="signature" required />

// Or yours to keep, and to make into a picture when you need one.
const [signature, setSignature] = useState<GlassSignature | null>(null)

<GlassSignaturePad value={signature} onValueChange={setSignature} className="h-52 w-full" />
<button onClick={() => send(signatureToPng(signature))}>Send</button>
```

Parmakla, kalemle ya da fareyle imzala. Çizginin kalınlığı elin hızını, basıncı bilen bir kalemde de basıncı izler; noktalarının arası eğrilerle çizilir, köşesi olmaz. ⌘ ya da Ctrl ile Z, Undo'nun işini yapar. “Type instead” çizemeyen ya da yalnızca klavyesi olan içindir: ad, sistemdeki bir el yazısıyla yazılır; çizilmiş olan da geri dönünce yine oradadır.

## Örnekler

### Bir formda

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'

// A receipt for a parcel. Send it unsigned: the field shakes and says what is missing. Sign, and send it again:
// what the form gets under `signature` is the picture you see then, black, cut to the ink and twice its size.
export default function Demo() {
  const [picture, setPicture] = useState<string | null>(null)
  return (
    <form
      className="flex min-h-[24rem] w-96 max-w-full flex-col gap-4 text-neutral-900 dark:text-white"
      onReset={() => setPicture(null)}
      onSubmit={(event) => {
        event.preventDefault()
        setPicture(String(new FormData(event.currentTarget).get('signature')))
      }}
    >
      <GlassField name="signature">
        <GlassFieldLabel>Received by</GlassFieldLabel>
        <GlassSignaturePad required className="w-full" />
        <GlassInputError match="valueMissing">Sign on the line first.</GlassInputError>
      </GlassField>
      <div className="mt-6 flex h-12 items-center justify-between gap-4">
        {picture ? <img src={picture} alt="The signature that was sent" className="h-12 min-w-0 object-contain dark:invert" /> : <span className="text-sm text-neutral-600 dark:text-neutral-400">Parcel 4134, one box</span>}
        <div className="flex gap-2">
          {picture && <GlassButton type="reset">Again</GlassButton>}
          <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
            Send
          </GlassButton>
        </div>
      </div>
    </form>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button ve Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/field.json
```

Field içinde her alan gibi etiketi ve hataları vardır; form onu Field'ın adıyla alır. Resim mürekkebe göre kesilir, arkası boştur ve ekrandakinin iki katı büyüklüktedir. Koyu sayfada mürekkep beyazdır; resimde her zaman siyahtır.

### Saklanıp yeniden gösterilen

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSignaturePad, signatureToPng, signatureToSvg, type GlassSignature } from '@/components/liquid-glass/glass-signature-pad'

/** Hands the browser a file to save. */
const save = (name: string, address: string) => Object.assign(document.createElement('a'), { download: name, href: address }).click()

// What you get is data, not a picture: sign on the large pad and the small one shows the same signature, on its
// own line. Undo there follows too. PNG and SVG are made from it when you ask, black, and cut to the ink.
export default function Demo() {
  const [signature, setSignature] = useState<GlassSignature | null>({ text: 'Lucía Ortega' })
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <GlassSignaturePad aria-label="Signature of the tenant" value={signature} onValueChange={setSignature} className="h-52 w-[28rem] max-w-full" />
      <div className="flex max-w-full flex-wrap items-center justify-center gap-4">
        <GlassSignaturePad readOnly aria-label="The same, on the contract" value={signature} className="h-32 w-56" />
        <div className="flex gap-2">
          <GlassButton disabled={!signature} onClick={() => save('signature.png', signatureToPng(signature, { scale: 3 }))}>
            PNG
          </GlassButton>
          <GlassButton disabled={!signature} onClick={() => save('signature.svg', `data:image/svg+xml,${encodeURIComponent(signatureToSvg(signature))}`)}>
            SVG
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

Değer düz veridir: çizgiler ve çizildikleri alanın boyutu ya da yazılmış ad. Başka boyutta bir alan onu kendi çizgisinin üstünde, gerekirse küçülterek gösterir; pencere değişince bu alan da öyle yapar. `signatureToSvg` her boyutta keskin kalan tek bir yol verir; yazılmış ad onun içinde bir metindir, harflerinin tıpatıp aynısı için `signatureToPng` al.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `GlassSignature \| null` | `null` | İmza: `{ width, height, strokes }` ya da yazılmış ad için `{ text }`. Her çizgiden, harften, Undo'dan ve Clear'dan sonra bildirilir. |
| `name` | `string` | — | Form onu bu adla, data URL içinde bir PNG olarak alır. Varsayılan olarak çevresindeki Field'ın adı. |
| `form` | `string` | — | Sayfanın başka bir yerindeki formun id'si. |
| `required` | `boolean` | `false` | Form onsuz gönderilmez. |
| `disabled` | `boolean` | `false` | Onunla hiçbir şey yapılamaz ve gönderilmez. |
| `readOnly` | `boolean` | `false` | Gösterilir, değiştirilmez: butonlar ve çizgideki × yoktur. |
| `typing` | `boolean` | `true` | Çizmek yerine ad yazılıp yazılamayacağı. Kapatırsan, çizemeyenin imzalamak için başka bir yolu olmalı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam olduğu. |
| `labels` | `Partial<GlassSignaturePadLabels>` | — | Kendi sözleri, senin dilinde: `pad`, `hint`, `signed`, `unsigned`, `undo`, `clear`, `type`, `draw`, `name`. |
| `className` | `string` | — | Camın üzerinde: genişliği (varsayılan 24rem), yüksekliği (`h-*`, 12rem), köşeleri (`rounded-*`). |
| `signatureToPng` | `(signature, { scale, color, background }?) => string` | `2, #000000, —` | Data URL içinde, mürekkebe göre kesilmiş bir PNG; imza yoksa boş metin. Yalnızca tarayıcıda. |
| `signatureToSvg` | `(signature, { color }?) => string` | `#000000` | Aynısı, SVG olarak. Yalnızca tarayıcıda. |

## Erişilebilirlik

- Kimse çizmek zorunda değildir: Tab ile önce “Type instead” gelir ve bir metin alanına götürür; form iki yolda da bir resim alır.
- Alan, Field'ının adını ya da senin `aria-label`ini taşıyan bir gruptur ve imzalı olup olmadığını söyler.
- Undo ve Clear yalnızca kaldırılacak bir şey varken oradadır; gittiklerinde odak alanda kalır.
- Cama dokunan parmak çizer, sayfayı kaydırmaz: telefonda yanında yer bırak.
- Hareketi azalt açıksa ya da WebGL2 yoksa çizgiler bir anda gider; WebGL2 yoksa cam düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/signature-pad
