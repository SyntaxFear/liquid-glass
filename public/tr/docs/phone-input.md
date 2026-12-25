# GlassPhoneInput

> Dünyanın her yerinden bir telefon numarası, tek bir cam alanda. Ülke, alanın başında bir düğmedir; numara orada yazıldığı gibi gruplanır ve senin aldığın tek bir metindir: `+995555123456`.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the flag and look for a country by its name or its code: the list swells out of the whole
// field. Write a number and it is grouped as it is written there; paste one that begins with + and
// the flag goes along.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="phone" className="w-80">
        <GlassFieldLabel>Phone</GlassFieldLabel>
        <GlassPhoneInput size="lg" defaultCountry="TR" defaultValue="+905321234567" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Şunun için**

- Arayacağın ya da mesaj göndereceğin, herhangi bir ülkeden olabilecek bir numara.
- Yalnızca birkaç ülkenin numaraları, `countries` ile.

**Şunun için değil**

- Numaranın gerçek olduğundan emin olmak: ona bir kod gönder ve kodu OTP Input ile al.
- Yalnızca ülke seçmek: Combobox kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/phone-input.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Listenin davranışı (tuşlar, arama, odak, konumlandırma, ARIA) UI SDK'nın Select'inden gelir; bu yüzden Phone Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

> Numaranın uzunluğunu denetler, öyle bir numara olup olmadığını değil. 245 ülke ve bölgenin alan kodunu ve numara uzunluğunu `glass-phone-data.ts` içindeki küçük bir tablodan bilir; içinde libphonenumber yoktur. Uzunluğu doğru olan bir numara kimsenin olmayabilir.

## Kullanım

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

<GlassField name="phone">
  <GlassFieldLabel>Phone</GlassFieldLabel>
  <GlassPhoneInput defaultCountry="GE" required className="w-full" />
  <GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError>
  <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
</GlassField>
```

Boşluk, ayraç ve tire yazılsa da olur, yazılmasa da. Yurt içinde çevrilen 0 yazarken kalabilir; alandan çıkılınca gider. + ya da 00 ile başlayan bir numara ülkesini kendi söyler: kodu tamamlanınca kod düğmeye geçer. Aynı kodu paylaşan ülkeleri (+1, +7, +44, +39…) ilk rakamlar ayırır; ülke elle seçildiyse öyle kalır. `onValueChange` numarayı yazıldığı kadarıyla, `country` ve `complete` bilgisiyle verir.

## Örnekler

### Birkaç ülke, bir formda

```tsx
'use client'

import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

// Leave out a digit and press Save: the form waits, and the field says why. The line under it is what
// your code gets, whatever way the number was written. Only the four countries of the tour can be chosen.
export default function Demo() {
  const [phone, setPhone] = useState('+99555512345')
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guide">
        <GlassFieldLabel>Phone of the guide</GlassFieldLabel>
        <GlassPhoneInput required value={phone} onValueChange={setPhone} defaultCountry="GE" countries={['AM', 'AZ', 'GE', 'TR']} className="w-full" />
        <GlassFieldHint className="tabular-nums">{phone || 'No number yet'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Enter a phone number.</GlassFieldError>
        <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The guide will be called." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
          Save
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

Fazla kısa ya da fazla uzun bir numara formu bekletir; bunu `<GlassFieldError match="customError">` söyler. `countries` verilince ötekiler listede yer almaz ve başka alan kodlu bir numara kabul edilmez. Bayraklar sistemin emojileridir: Windows'ta yoktur, onun yerine ülkenin iki harfi görünür.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string` | — | Numara, E.164 biçiminde (`+995555123456`), kontrol sendeyken; yoksa boş metin. |
| `defaultValue` | `string` | `''` | Alan kendi numarasını tutarken baştaki numara. |
| `onValueChange` | `(value: string, details: { country: string; complete: boolean }) => void` | — | Yazıldığı kadarıyla numarayla, ülkesiyle ve o ülkenin numaraları kadar uzun olup olmadığıyla çağrılır. |
| `defaultCountry` | `string` | `'US'` | Başladığı ülke, ISO koduyla. Biliyorsan ziyaretçininkini ver; sonradan da gelebilir. Vermezsen ve `countries` içinde ABD yoksa listedeki ilk ülkedir. |
| `onCountryChange` | `(country: string) => void` | — | Ülke değişince ISO koduyla çağrılır: seçildiğinde ya da numaradan okunduğunda. |
| `countries` | `string[]` | — | Yalnızca bu ülkeler, ISO kodlarıyla. Varsayılan hepsi. |
| `locale` | `string` | — | Ülke adlarının dili; adlar tarayıcınındır. Varsayılan: sayfanınki. |
| `countryLabel` | `string` | `'Country'` | Ekran okuyucunun düğmedeki ülkeden önce söylediği. Sayfanın dilinde yaz. |
| `searchLabel` | `string` | `'Search countries'` | Listenin üstündeki aramanın yer tutucusu ve adı. |
| `incompleteLabel` | `string` | `'Enter a complete phone number.'` | Bir GlassFieldError söylemiyorsa, fazla kısa ya da uzun numara için tarayıcının söylediği. |
| `empty` | `ReactNode` | `'No results'` | Hiçbir ülke eşleşmediğinde görünür. |
| `announcement` | `(change) => string \| null` | — | Listede aranırken ekran okuyucunun duyduğu, kendi dilinde; UI SDK'nın kendi seçeneği. |
| `placeholder` | `string` | — | Varsayılan: ülkenin numara biçimi, sıfırlarla. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik, Input gibi. |
| `disabled / readOnly / required` | `boolean` | `false` | Yerel bir input'taki gibi. |
| `name / form` | `string` | — | Numara formla bu adla, artısı ve koduyla gönderilir; bir GlassField'ın `name`'i de bunu yapar. |
| `shake` | `boolean` | `true` | Numara kontrolden geçemeyince Input gibi iki yana sallanır. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: liste 250 ms'de açılır, 200 ms'de kapanır; aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Alanın hangi camdan yapıldığı, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Camın üzerinde: genişliği (varsayılan 18rem) ve köşeleri. |
| `inputClassName` | `string` | — | İçindeki yerel input'un üzerinde. |
| `…` | `input props` | — | Diğer her yerel prop input'a gider: `aria-label`, `autoFocus`, `onBlur`… |

## Erişilebilirlik

- Telefon klavyesi açan ve `autocomplete="tel"` taşıyan yerel bir `tel` alanı; adını bir GlassField etiketinden ya da `aria-label`'dan alır. Önündeki düğme ülkeyi ve kodunu söyler.
- Düğmede Enter, Boşluk, ↓ ya da ↑ listeyi seçili ülkeden, imleç aramadayken açar. Ülke; sayfanın dilindeki ya da İngilizce adıyla, koduyla ya da iki harfiyle bulunur. Seçilince imleç numaraya geçer; Escape düğmeye döner.
- Boşluklar yer değiştirirken imleç bulunduğu rakamın yanında kalır; bir boşlukta Backspace, önündeki rakamı siler.
- Numara her dilde soldan okunur; sayfa sağdan sola okunuyor olsa da. Hareketi azalt açıksa liste yalnızca belirir; WebGL2 yoksa alan ve liste düz, buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/phone-input
