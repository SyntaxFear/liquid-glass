# GlassNumberInput

> İki ucunda eksi ve artı duran, tek bir cam alanda bir sayı. Adımla, rakam gittiği yöne döner; rakama bas, içine yazılan düz bir alan olur.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press plus or minus, or hold one: the figure rolls the way it goes. At 1 and at 12 the field gives a
// small nudge and stops. Press the figure to write another; the arrow keys and the wheel step it too.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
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
      <GlassField name="guests" className="w-48">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassNumberInput size="lg" defaultValue={9} min={1} max={12} decrementLabel="One guest fewer" incrementLabel="One guest more" />
      </GlassField>
    </div>
  )
}
```

**Şunun için**

- Çoğunlukla bir iki adım değişen küçük bir miktar: misafir, kopya, adet.
- Birimi, para birimi ya da yüzdesi olan kesin bir rakam.

**Şunun için değil**

- Kesin rakamın daha az önemli olduğu, aralıktan kabaca bir değer: Slider kullan.
- Miktar olmayan rakamlar (kart, posta kodu, kod): `inputMode="numeric"` ile Input kullan.
- Tarih ya da saat: Date Picker ya da Time Picker kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-input.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (sayıları sayfanın dilinde okuyup yazmak, adımlar, basılı tutmak, tuşlar, tekerlek ve formun aldığı değer) UI SDK'nın Number Input'undan gelir; bu yüzden Number Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

<GlassField name="guests">
  <GlassFieldLabel>Guests</GlassFieldLabel>
  <GlassNumberInput defaultValue={2} min={1} max={12} />
</GlassField>
```

Bir düğmeye bas ya da basılı tut; sayı sen bırakana ya da aralık bitene kadar ilerler. Rakam, Slider'ın sayacıdır: makaraları değerin gittiği yöne döner ve yeni bir adım onları bulundukları yerde yakalar. Rakama bas ya da ona Tab ile ulaş; imleci olan düz bir alan olur. Ayrılınca yazılan okunur, bir adıma ve `min` ile `max` arasına oturtulur. Uçlardan birini aşan bir adım alanı hafifçe iter: Input'un sallanmasının yarı genişliği, her basış için bir kez.

## Örnekler

### Biçimler ve sondaki oklar

```tsx
import { GlassField, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

// The number is written as the page's language writes it, and read back the same way: type 1,300 or
// 1300. The form gets 1300. `stacked` puts both buttons at the end, for a column of figures.
export default function Demo() {
  return (
    <GlassFieldRow className="max-w-lg">
      <GlassField name="budget">
        <GlassFieldLabel>Budget</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={1250} min={0} step={50} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
      </GlassField>
      <GlassField name="discount">
        <GlassFieldLabel>Discount</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={0.15} min={0} max={1} step={0.05} format={{ style: 'percent' }} />
      </GlassField>
      <GlassField name="weight">
        <GlassFieldLabel>Weight</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={72.5} min={0} step={0.5} format={{ style: 'unit', unit: 'kilogram' }} />
      </GlassField>
      <GlassField name="seat">
        <GlassFieldLabel>Seat height</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={46} min={38} max={58} format={{ style: 'unit', unit: 'centimeter' }} />
      </GlassField>
    </GlassFieldRow>
  )
}
```

`format`, `Intl.NumberFormat` seçeneklerini alır: bir para birimi, bir birim, bir yüzde (kesir olarak: %15, `0.15`'tir). Yazarken aynı biçim ya da yalın sayı kabul edilir; form sayıyı olduğu gibi alır. `layout="stacked"` bir rakam sütunu için iki düğmeyi de sona koyar; telefonda `split`'in iki geniş düğmesine basmak daha kolaydır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `number \| null` | — | Sayı, boş alan için `null`: senin denetlediğin ya da başladığı değer; ve değişiklik, nedeniyle birlikte (`increment-press`, `step-key`, `input-change`…). |
| `onValueCommit` | `(value, details) => void` | — | Bir etkileşim bitince bir kez çalışır: düğme ya da tuş bırakıldığında, yazılan sayı alındığında. Kaydetmek için. |
| `min / max` | `number` | — | Aralığın uçları. Onları aşan yazılmış bir sayı en yakın uca geri konur. |
| `step` | `number` | `1` | Bir adımın ne kadar gittiği (yüzde için 0.01). |
| `largeStep` | `number` | `10 steps` | Page Up, Page Down ve ok tuşu ya da düğmeyle Shift'in ne kadar gittiği. |
| `smallStep` | `number` | `a tenth of a step` | Ok tuşuyla Alt'ın ne kadar gittiği. |
| `format` | `Intl.NumberFormatOptions` | — | Sayının nasıl yazıldığı: `{ style: 'currency', currency: 'EUR' }`, bir birim, bir yüzde. |
| `locale` | `string` | — | Yazıldığı dil. Varsayılan: sayfanınki. |
| `wheel` | `boolean` | `true` | Tekerlek onu adımlar, yalnızca alan odaktayken. |
| `layout` | `'split' \| 'stacked'` | `'split'` | İki uçta eksi ve artı ya da sonda iki ok. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik, Input gibi. |
| `decrementLabel` | `string` | `'Decrease'` | Eksinin erişilebilir adı. Sayfanın dilinde yaz. |
| `incrementLabel` | `string` | `'Increase'` | Artının erişilebilir adı. |
| `name / form` | `string` | — | Sayıyı yazıldığı gibi değil olduğu gibi gönderir: `1234.5`. |
| `disabled / readOnly / required` | `boolean` | `false` | Yerel bir input'taki gibi. |
| `controller` | `NumberInputController` | — | `createNumberInputController()` ile: onu her yerden okur, ayarlar ve adımlar. |
| `material / surface / shake` | `GlassInputGroup props` | — | Cam ve kontrolden geçemeyen değerin sallanması, Input Group'taki gibi. |
| `className` | `string` | — | Camın üzerinde: genişliği (`size`'a göre 8, 10 ya da 12rem), köşeleri ve renkli cam için `bg-*`'ı. |
| `inputClassName` | `string` | — | İçerideki yerel input üzerinde. |
| `…` | `input props` | — | Diğer her yerel input prop'u input'a gider: `placeholder`, `aria-label`, `autoFocus`… |

## Erişilebilirlik

- Telefonda sayı klavyesi açan bir metin alanı. Ok tuşları adımlar, Page Up ve Page Down onar onar gider, Home ve End aralığın uçlarına gider.
- Düğmelerin adı vardır ve sekme sırasının dışındadırlar: tuşlar aynı işi alandan yapar. Bir uçta düğme kullanılamaz olduğunu söyler.
- Makaralar sayının, ekran okuyuculardan gizli bir resmidir; sayının kendisi alandadır.
- Hareketi azalt açıksa yeni sayı doğrudan yerindedir ve alan itilmez; WebGL2 yoksa düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/number-input
