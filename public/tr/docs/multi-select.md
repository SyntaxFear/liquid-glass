# GlassMultiSelect

> Bir listeden birden çok değer toplayan bir alan. Her biri imlecin önünde bir çipe dönüşür; satır dolunca cam aşağı doğru bir satır daha büyür.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const teams = ['Bookings', 'Design', 'Drivers', 'Finance', 'Guides', 'Kitchen', 'Legal', 'Support'].map((label) => ({ value: label.toLowerCase(), label }))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and choose a few: each one becomes a chip, and when a line is full the glass grows
// by another. Then press Backspace: the last chip turns blue, and a second press takes it away.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="share" className="w-80">
        <GlassFieldLabel>Share with</GlassFieldLabel>
        <GlassMultiSelect options={teams} defaultValue={['bookings', 'guides']} placeholder="Add teams" selectAll className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Şunun için**

- Bilinen bir listeden birden çok değer: ekipler, diller, bir gezinin durakları.
- Dar bir satırdaki bir filtre, `summary` ile: çiplerin yerine bir sayı.

**Şunun için değil**

- Tek değer: Combobox, kısa bir liste için Select kullan.
- Hiçbir listede olmayan sözcükler: Tags Input kullan.
- Sayfaya sığan birkaç seçenek: Checkbox ya da bir sıra Chip kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/multi-select.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (değerler, listenin ve çiplerin tuşları, form, konumlandırma, ARIA) UI SDK'nın Combobox'ından gelir; bu yüzden Multi Select `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const [teams, setTeams] = useState<string[]>(['guides'])

<GlassField name="teams">
  <GlassFieldLabel>Share with</GlassFieldLabel>
  <GlassMultiSelect
    options={[
      { value: 'bookings', label: 'Bookings' },
      { value: 'guides', label: 'Guides' },
      { value: 'support', label: 'Support' },
    ]}
    value={teams}
    onValueChange={setTeams}
    placeholder="Add teams"
    selectAll
    className="w-full"
  />
</GlassField>
```

Çok değer için Combobox'tır: aynı alan, aynı liste, aynı `options` ve `loadOptions`. Bir basış satırı alır ya da geri verir; hangilerinin alındığını bir onay işareti söyler. Adı tam olarak yazılan seçenek, alandan çıkılınca alınır. Boş alanda Backspace sonuncuyu iki basışta geri alır: ilki çipini maviye çevirir, ikincisi kaldırır; böylece hiçbir şey yanlışlıkla gitmez. `selectAll`, seçeneklerin üstüne hepsini ya da yazılanla eşleşenleri alan bir satır koyar. Formda her değer `name` ile gönderilir.

## Örnekler

### Bir sınır ve bir sayı

```tsx
'use client'

import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const stops = [
  { value: 'kazbegi', label: 'Kazbegi', description: 'Mountains, 3 h' },
  { value: 'kutaisi', label: 'Kutaisi', description: 'Old town, 3 h' },
  { value: 'mestia', label: 'Mestia', description: 'Towers, 8 h' },
  { value: 'sighnaghi', label: 'Sighnaghi', description: 'Vineyards, 2 h' },
  { value: 'batumi', label: 'Batumi', description: 'Sea, 6 h' },
]
const languages = ['Arabic', 'English', 'French', 'Georgian', 'German', 'Hindi', 'Japanese', 'Spanish', 'Turkish'].map((label) => ({ value: label, label }))

// Three stops are the most: choose a third, and the others dim while the list says why. The second
// field never grows: in place of the chips it says how many are chosen.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-80 max-w-full flex-col gap-6">
      <GlassField name="stops">
        <GlassFieldLabel>Stops</GlassFieldLabel>
        <GlassMultiSelect options={stops} defaultValue={['kazbegi', 'sighnaghi']} max={3} maxLabel={(max) => `A week has room for ${max}`} placeholder="Add a stop" className="w-full" />
      </GlassField>
      <GlassField name="languages">
        <GlassFieldLabel>Languages of the guide</GlassFieldLabel>
        <GlassMultiSelect options={languages} defaultValue={['English', 'Georgian', 'Turkish']} summary={(count) => `${count} ${count === 1 ? 'language' : 'languages'}`} placeholder="Any" className="w-full" />
        <GlassFieldHint>One of them is enough.</GlassFieldHint>
      </GlassField>
    </div>
  )
}
```

`max` bir sayıda durur: öteki satırlar solar ve liste nedenini `maxLabel` ile söyler. `summary`, çiplerin yerine bir sayı koyup alanı hep tek satır tutar: büyüyen bir alanın sayfayı iteceği yerde kullan.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; group?; keywords?; disabled? }[]` | — | Seçenekler, sırasıyla, Combobox'taki gibi. Bir seçeneğin ikonu çipinde de durur. |
| `loadOptions` | `(query: string, signal: AbortSignal) => Promise<Option[]>` | — | Yazılan için seçenekleri getirir, Combobox'taki gibi. |
| `value` | `string[]` | — | Seçili değerler (kontrollü), seçildikleri sırayla. |
| `defaultValue` | `string[]` | — | Alan kendi değerlerini tutarken başta seçili olanlar. |
| `onValueChange` | `(value: string[]) => void` | — | Yeni değerlerle çağrılır. |
| `selectAll` | `boolean` | `false` | Seçeneklerin üstünde, hepsini ya da eşleşenleri alan ve geri veren bir satır. |
| `selectAllLabel` | `string` | `'Select all'` | O satırın yazısı. |
| `max` | `number` | — | En çok kaç tane seçilebileceği. |
| `maxLabel` | `(max: number) => string` | `'No more than …'` | Sınıra gelince listede yazan. |
| `summary` | `boolean \| ((count: number) => string)` | `false` | Çiplerin yerine tek satır yazı. `true` İngilizce `3 selected` der; bir fonksiyon kendi sözlerinle söyler. |
| `removeLabel` | `string` | `'Remove'` | Ekran okuyucunun, çipin kendi sözlerinden önce düğmesi için söylediği. |
| `empty` | `ReactNode` | `'No results'` | Hiçbir şey eşleşmediğinde görünür. |
| `loadingLabel` | `string` | `'Loading'` | Seçenekler getirilirken dönen çizgilerin yanında yazar. |
| `errorLabel` | `string` | `'Could not load'` | Getirme başarısız olunca listede yazan. |
| `retryLabel` | `string` | `'Retry'` | Yeniden soran düğme. |
| `announcement` | `(change) => string \| null` | — | Liste değişirken ve bir çip giderken ekran okuyucunun duyduğu, kendi dilinde; UI SDK'nın kendi seçeneği. Varsayılan onun İngilizce sözleri. |
| `placeholder` | `string` | — | Hiçbir şey seçili değilken görünür. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tek satır 32, 40 ya da 48 px yüksekliktedir, Input gibi; çipler ona uyar. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `readOnly` | `boolean` | `false` | Değerlerini korur ve açılmaz. |
| `required` | `boolean` | `false` | Değer olmadan form gönderilmez. |
| `name` | `string` | — | Her değeri formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `form` | `string` | — | Sayfanın başka yerindeki bir formun id'si. |
| `shake` | `boolean` | `true` | Değer kontrolden geçemeyince Input gibi iki yana sallanır. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: liste 250 ms'de açılır, 200 ms'de kapanır; aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Alanın hangi camdan yapıldığı, Input'taki gibi. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Camın üzerinde: genişliği (varsayılan 18rem) ve köşeleri. |
| `inputClassName` | `string` | — | İçindeki yerel input'un üzerinde. |
| `…` | `input props` | — | Diğer her yerel prop input'a gider: `aria-label`, `autoFocus`, `onBlur`… |

## Erişilebilirlik

- Birden çok seçim alan bir `listbox` açan bir combobox; adını bir GlassField etiketinden ya da `aria-label`'dan alır, her satır alınıp alınmadığını söyler.
- ↓ ve ↑ listede gezer, Enter vurgulanan satırı alır ya da geri verir, Escape listeyi kapatır. Alanın başındayken ← çiplere geçer; orada Delete üzerinde durduğunu kaldırır. Sağdan sola yazıda bu tuş →'dur.
- Kaç çip tutarsa tutsun alan tek bir sekme durağıdır. Backspace'in işaretlediği çip, gitmeden önce duyurulur.
- Hareketi azalt açıksa cam yeni satırına hemen kavuşur, çipler durdukları yerde gelir ve gider; WebGL2 yoksa düz, buzlu bir alan ve listedir.

Source: https://liquidglasskit.vercel.app/tr/docs/multi-select
