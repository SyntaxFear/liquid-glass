# GlassTagsInput

> Yazıldıkça sözcükleri çipe dönüştüren bir alan. Virgül ya da Enter birini bitirir, yapıştırılan bir liste o kadar çip olur; bir çipe basınca durduğu yerde içine yazarsın.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write a word and a comma: it becomes a chip, and when a line is full the glass grows by another.
// Write one that is there already and its chip nods. Press a chip to write in it where it stands.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-start justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="tags" className="w-80">
        <GlassFieldLabel>Tags for this picture</GlassFieldLabel>
        <GlassTagsInput defaultValue={['harbour', 'night', 'boats']} placeholder="Add a tag" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Şunun için**

- Senin hiçbir listende olmayan sözcükler: bir resmin etiketleri, malzemeler, adlar.
- Aynı anda birkaç adres, `validate` ile denetlenerek.

**Şunun için değil**

- Belirli bir listeden değerler: Multi Select kullan.
- Yazılacak bir şey olmadan açılıp kapanan çipler: Chip kullan.
- Bir cümle: Input ya da Textarea kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tags-input.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (değerler, çiplerin ve listenin tuşları, form, konumlandırma, ARIA) UI SDK'nın Combobox'ından gelir; bu yüzden Tags Input `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const [tags, setTags] = useState(['harbour', 'night'])

<GlassField name="tags">
  <GlassFieldLabel>Tags</GlassFieldLabel>
  <GlassTagsInput value={tags} onValueChange={setTags} placeholder="Add a tag" className="w-full" />
</GlassField>
```

Alandan çıkılırken içinde kalan da çip olur; yazılan hiçbir şey kaybolmaz. Büyük harf başka bir sözcük yapmaz: `night` varsa `Night` da vardır. Boş alanda Backspace sonuncuyu Multi Select'teki gibi iki basışta geri alır: ilki çipini maviye çevirir, ikincisi kaldırır. Satır dolunca cam bir satır büyür. Formda her sözcük `name` ile gönderilir.

## Örnekler

### Denetimli, en çok beş

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

// Paste a list of addresses, one to a line or with commas: each becomes a chip. One that is no address
// stays in the field, which says why. Five guests are the most.
export default function Demo() {
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassTagsInput
          inputMode="email"
          required
          max={5}
          validate={(tag) => (/^\S+@\S+\.\S+$/.test(tag) ? undefined : 'That is not an address.')}
          defaultValue={['mina@example.com', 'tomas@example.com']}
          placeholder="Email addresses"
          className="w-full"
        />
        <GlassFieldHint>They get the plan of the trip.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Invite somebody.</GlassFieldError>
        <GlassFieldError match="customError">Enter a whole address, five at most.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="They are invited." className="ps-4" />
        <GlassFormSubmit pendingLabel="Inviting" successLabel="Invited" className="ms-auto">
          Invite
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

`validate` bir sözcüğe alınmadan önce bakar ve neyin yanlış olduğunu döndürür; doğruysa hiçbir şey döndürmez. Geri çevrilen sözcük alanda kalır; alan sallanır ve sözcük düzeltilene ya da silinene dek formu bekletir. Mesajı `<GlassFieldError match="customError">`'dır; yoksa tarayıcı seninkini gösterir. `max` dolunca alan harf almaz ve bunu `maxLabel` ile söyler.

### Öneriler

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const known = ['Bread', 'Cheese', 'Coriander', 'Garlic', 'Mushrooms', 'Pomegranate', 'Tarragon', 'Walnuts']

// Write a few letters: ↓ goes into the list, Enter takes what is written, in it or not. What is taken
// already is no longer offered.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-80 max-w-full items-start">
      <GlassField name="pantry">
        <GlassFieldLabel>What is in the kitchen</GlassFieldLabel>
        <GlassTagsInput suggestions={known} defaultValue={['Aubergines', 'Walnuts']} placeholder="Add an ingredient" className="w-full" />
      </GlassField>
    </div>
  )
}
```

`suggestions` verilince, eşleşen bir şey oldukça alandan bir liste açılır. Enter yazılanı alır; ↓ önce listeye girer. Onlardan biri gibi yazılan sözcük onun yazımını alır; alınan artık önerilmez.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Sözcükler (kontrollü), sırasıyla. |
| `defaultValue` | `string[]` | — | Alan kendi sözcüklerini tutarken baştakiler. |
| `onValueChange` | `(value: string[]) => void` | — | Yeni sözcüklerle çağrılır. |
| `suggestions` | `string[]` | — | Bir listeden seçilecek sözcükler; başka her sözcük de alınır. |
| `validate` | `(tag: string) => string \| null \| undefined` | — | Sözcükte neyin yanlış olduğunu döndürür; doğruysa hiçbir şey. |
| `max` | `number` | — | En çok kaç tane olabileceği. |
| `maxLabel` | `(max: number) => string` | `'No more than …'` | Sınıra gelince alanda yazan. |
| `duplicateLabel` | `(tag: string) => string` | `'… is already there'` | Zaten orada olan bir sözcük için ekran okuyucunun söylediği. |
| `editLabel` | `string` | `'Edit'` | Ekran okuyucunun bir çip için, sözcüğünden önce söylediği. |
| `removeLabel` | `string` | `'Remove'` | Kaldırma düğmesi için söylediği. |
| `announcement` | `(change) => string \| null` | — | Liste değişirken ve bir çip giderken ekran okuyucunun duyduğu, kendi dilinde; UI SDK'nın kendi seçeneği. Varsayılan onun İngilizce sözleri. |
| `placeholder` | `string` | — | Hiç sözcük yokken görünür. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tek satır 32, 40 ya da 48 px yüksekliktedir, Input gibi; çipler ona uyar. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `readOnly` | `boolean` | `false` | Sözcüklerini korur: yazılmaz, değişmez, kaldırılmaz. |
| `required` | `boolean` | `false` | Sözcük olmadan form gönderilmez. |
| `name` | `string` | — | Her sözcüğü formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `form` | `string` | — | Sayfanın başka yerindeki bir formun id'si. |
| `shake` | `boolean` | `true` | Bir sözcük geri çevrilince Input gibi iki yana sallanır. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: liste 250 ms'de açılır, 200 ms'de kapanır; aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Alanın hangi camdan yapıldığı, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Camın üzerinde: genişliği (varsayılan 18rem) ve köşeleri. |
| `inputClassName` | `string` | — | İçindeki yerel input'un üzerinde. |
| `…` | `input props` | — | Diğer her yerel prop input'a gider: `aria-label`, `inputMode`, `onBlur`… |

## Erişilebilirlik

- Adını bir GlassField etiketinden ya da `aria-label`'dan alan bir metin alanı; `suggestions` ile bir combobox. Kaç çip tutarsa tutsun tek bir sekme durağıdır.
- Alanın başındayken ← çiplere geçer; sağdan sola yazıda bu tuş →'dur. Orada Enter birinin içine yazdırır, Delete onu kaldırır, Escape alana döner.
- Bir çipin içinde Enter ya da virgül yazılanı tutar, Escape eskisini geri koyar; boşaltılan çip gider.
- Backspace'in işaretlediği çip, zaten orada olan bir sözcük ve giden bir çip duyurulur. Hareketi azalt açıksa çipler durdukları yerde gelir ve gider, başını sallayacak olan yalnızca maviye döner; WebGL2 yoksa düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/tags-input
