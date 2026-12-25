# GlassCombobox

> Uzun bir listeden tek bir değer bulmak için içine yazdığın bir alan. Liste alanın camından şişerek çıkar, sen yazdıkça daralır ve eşleşen harfler öne çıkar.

```tsx
'use client'

import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const airports = [
  { value: 'AMS', label: 'Amsterdam', description: 'AMS, Schiphol' },
  { value: 'ATH', label: 'Athens', description: 'ATH, Eleftherios Venizelos' },
  { value: 'BCN', label: 'Barcelona', description: 'BCN, El Prat' },
  { value: 'CPH', label: 'Copenhagen', description: 'CPH, Kastrup' },
  { value: 'DUB', label: 'Dublin', description: 'DUB, Collinstown' },
  { value: 'IST', label: 'İstanbul', description: 'IST, Arnavutköy' },
  { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
  { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
  { value: 'TBS', label: 'Tbilisi', description: 'TBS, Shota Rustaveli' },
  { value: 'VIE', label: 'Vienna', description: 'VIE, Schwechat' },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and the whole list swells out of it. Type "lis": the letters that match stand
// out, in a name or in the line under it, and Enter takes the first. The cross that has pinched off
// the field's end empties it.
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
      <GlassField name="to" className="w-72">
        <GlassFieldLabel>Flying to</GlassFieldLabel>
        <GlassCombobox size="lg" options={airports} placeholder="City or airport" empty="No airport found" clearLabel="Clear airport" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Şunun için**

- İnsanların adıyla bildiği pek çok değerden biri: bir şehir, bir kişi, bir ürün.
- Sunucuda duran ve yazdıkça getirilen seçenekler: `loadOptions`.
- Neredeyse tam olan ama kişinin kendi sözcüğüne de yer vermesi gereken bir liste: `allowCustom`.

**Şunun için değil**

- Bir düzine ya da daha az seçenek: klavye istemeyen Select kullan.
- Aynı anda birden çok değer: Multi Select kullan.
- Saklanacak bir değer değil, açılacak bir şey aramak: Search kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/combobox.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Field.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> Davranış (ok tuşları, süzme, form, konumlandırma, ARIA) UI SDK'nın Combobox'ından gelir; bu yüzden Combobox `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [airport, setAirport] = useState<string | null>(null)

<GlassField name="to">
  <GlassFieldLabel>Flying to</GlassFieldLabel>
  <GlassCombobox
    options={[
      { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
      { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
    ]}
    value={airport}
    onValueChange={setAirport}
    placeholder="City or airport"
    className="w-full"
  />
</GlassField>
```

Camı, yazısı ve boyutları Input'unkidir; temizle düğmesi de öyle: yazı varken alanın ucundan kopan bir damla. Liste Select'inkidir: esneyip kopan bir boyunla bütün alandan şişerek çıkar. Yazarak açıldığında doğrudan yerindedir, çünkü bir tuşa günde defalarca basılır. Bir seçenek adıyla, ikinci satırıyla, grubuyla ve `keywords` ile bulunur; büyük küçük harf ve aksan, tarayıcının dilinin kurallarıyla karşılaştırılır. Adı tam olarak yazılan seçenek, alandan çıkılınca seçilir; tarayıcının adıyla ya da değeriyle doldurduğu da öyle. Başka her metin yerini son seçime bırakır.

## Örnekler

### Yazdıkça getirilen

```tsx
'use client'

import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const people = [
  { id: 'ana', name: 'Ana Beridze', role: 'Guide, Kakheti' },
  { id: 'diego', name: 'Diego Morales', role: 'Driver' },
  { id: 'lena', name: 'Lena Fischer', role: 'Bookings' },
  { id: 'mei', name: 'Mei Chen', role: 'Guide, Svaneti' },
  { id: 'omar', name: 'Omar Haddad', role: 'Accounts' },
  { id: 'priya', name: 'Priya Nair', role: 'Bookings' },
  { id: 'tariq', name: 'Tariq Aziz', role: 'Driver' },
]

/** Stands in for your server: it takes a moment, and can be out of reach. */
function findPeople(query: string, signal: AbortSignal, online: boolean) {
  return new Promise<typeof people>((resolve, reject) => {
    const timer = setTimeout(() => (online ? resolve(people.filter((p) => `${p.name} ${p.role}`.toLowerCase().includes(query.toLowerCase()))) : reject(new Error('offline'))), 700)
    signal.addEventListener('abort', () => clearTimeout(timer))
  })
}

// The people are asked for as you type. Turn the connection off and type again: the list says that
// it failed and offers to try again, with a press on Retry or with Enter.
export default function Demo() {
  const [online, setOnline] = useState(true)
  return (
    <div className="flex h-[30rem] w-72 max-w-full flex-col gap-6">
      <Switch label="Connection" checked={online} onChange={setOnline} />
      <GlassField name="contact">
        <GlassFieldLabel>Who to ask</GlassFieldLabel>
        <GlassCombobox
          placeholder="Search the team"
          loadOptions={async (query, signal) => {
            const found = await findPeople(query, signal, online)
            return found.map((p) => ({ value: p.id, label: p.name, description: p.role, icon: <GlassAvatar size="sm" name={p.name} aria-hidden /> }))
          }}
          empty="Nobody by that name"
          errorLabel="No connection"
          className="w-full"
        />
      </GlassField>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Avatar ve Switch.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/switch.json
```

`loadOptions(query, signal)`, yazma duraklayınca çağrılır; metin değişince `signal` iptal edilir: onu `fetch`'e ver. Yanıt gelene kadar bir önceki yanıt, hâlâ eşleşenleri göstermeyi sürdürür; böylece Enter eşleşmeyen bir seçeneği asla almaz. Bir hata listede yazar; Retry ya da Enter yeniden sorar. Yanında `options` da verirsen liste onlarla başlar.

### Kendi sözcüğün

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Airplane01Icon, BedIcon, Bus01Icon, Coffee01Icon, FuelStationIcon, PencilEdit02Icon, Restaurant01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'

const known = [
  { value: 'flights', label: 'Flights', icon: <HugeiconsIcon icon={Airplane01Icon} />, group: 'On the way' },
  { value: 'fuel', label: 'Fuel', icon: <HugeiconsIcon icon={FuelStationIcon} />, group: 'On the way' },
  { value: 'transfer', label: 'Transfer', icon: <HugeiconsIcon icon={Bus01Icon} />, group: 'On the way' },
  { value: 'coffee', label: 'Coffee', icon: <HugeiconsIcon icon={Coffee01Icon} />, group: 'There' },
  { value: 'dinner', label: 'Dinner', icon: <HugeiconsIcon icon={Restaurant01Icon} />, group: 'There' },
  { value: 'hotel', label: 'Hotel', icon: <HugeiconsIcon icon={BedIcon} />, group: 'There' },
  { value: 'tickets', label: 'Tickets', icon: <HugeiconsIcon icon={Ticket01Icon} />, group: 'There', disabled: true },
]

// Type a word that is not in the list, "Parking": the row at its end takes it as it is. Put it
// among the options, and it is there the next time.
export default function Demo() {
  const [value, setValue] = useState<string | null>('hotel')
  const [own, setOwn] = useState<string[]>([])
  const options = [...known, ...own.map((word) => ({ value: word, label: word, icon: <HugeiconsIcon icon={PencilEdit02Icon} />, group: 'Yours' }))]
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassCombobox
        aria-label="Kind of expense"
        options={options}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          if (next && !options.some((o) => o.value === next)) setOwn([...own, next])
        }}
        allowCustom
        placeholder="Kind of expense"
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`allowCustom` ile, o adda bir seçenek yoksa listenin sonundaki bir satır metni yazıldığı gibi alır. Değer o zaman metnin kendisidir: bir dahaki sefere orada bulmak için onu seçeneklerine ekle. Tarayıcının doldurduğu metin de böyle alınır. Seçilenin ikonu alanda durur.

## Listesi olan kendi alanın

Bir alandan liste çıkaran parça onunla birlikte gelir: `GlassFieldList`, UI SDK'nın Combobox'ının içinde bir `GlassInputGroup`'u sarar; `useFieldOptions` ise seçenekleri ya da onları getiren bir fonksiyonu ikisinin beklediği hâle getirir.

```tsx
import { Combobox, ComboboxInput } from '@ui-sdk/react/combobox'
import { GlassFieldList, useFieldOptions } from '@/components/liquid-glass/glass-field-list'
import { GlassInputGroup, GlassInputGroupText, INPUT_TEXT } from '@/components/liquid-glass/glass-input-group'

const list = useFieldOptions(options, loadOptions)

<Combobox {...list.root} name="ticker">
  <GlassFieldList query={list.query} onRetry={list.reload}>
    <GlassInputGroup {...list.field}>
      <GlassInputGroupText>NYSE</GlassInputGroupText>
      <ComboboxInput {...list.input} aria-label="Ticker" className={`h-full flex-1 ${INPUT_TEXT}`} />
    </GlassInputGroup>
  </GlassFieldList>
</Combobox>
```

- `first` ve `last` seçeneklerin arasındaki kendi satırlarındır (UI SDK'nın tümünü seç ve oluştur parçaları, `LIST_ROW` sınıfıyla); `header` ve `footer` onların üstünde ve altında sabit durur.
- `parts` onu UI SDK'nın başka bir listesine koyar: alandaki bir düğmenin açtığı liste için Select, metindeki @ ve / için TriggerMenu.
- `side="top"` listeyi alanın üstünde açar; ekranın altındaki bir kutu için.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `options` | `{ value; label; description?; icon?; group?; keywords?; disabled? }[]` | — | Seçenekler, sırasıyla. Aynı `group` değerini taşıyan, yan yana duranlar onun adının altında toplanır. |
| `loadOptions` | `(query: string, signal: AbortSignal) => Promise<Option[]>` | — | Yazılan için seçenekleri getirir. `options` yoksa liste açılırken boş metinle de çağrılır. Seçeneği henüz getirilmemiş bir değer olduğu gibi görünür: o seçeneği `options` ile ver. Seçenekler başka bir alana bağlıysa Combobox'a bir `key` ver. |
| `value` | `string \| null` | — | Seçili değer (kontrollü). `null`: yok. |
| `defaultValue` | `string \| null` | — | Alan kendi değerini tutarken başta seçili olan. |
| `onValueChange` | `(value: string \| null) => void` | — | Yeni değerle çağrılır; temizlenince `null` ile. |
| `allowCustom` | `boolean` | `false` | O adda bir seçenek yoksa sondaki bir satır metni olduğu gibi alır. `loadOptions` ile önce yanıtı bekler: o ad varsa o seçilir. |
| `customLabel` | `(text: string) => string` | `'Add “…”'` | O satırın yazısı. |
| `start` | `ReactNode` | — | Yazıdan önce bir ikon. Seçilen seçeneğin kendi ikonu onun yerine geçer. |
| `clearable` | `boolean` | `true` | Yazı varken alanın ucundan kopan bir temizle düğmesi. |
| `clearLabel` | `string` | `'Clear'` | Temizle düğmesinin erişilebilir adı. |
| `empty` | `ReactNode` | `'No results'` | Hiçbir şey eşleşmediğinde görünür. |
| `loadingLabel` | `string` | `'Loading'` | Seçenekler getirilirken dönen çizgilerin yanında yazar. |
| `errorLabel` | `string` | `'Could not load'` | Getirme başarısız olunca listede yazan. |
| `retryLabel` | `string` | `'Retry'` | Yeniden soran düğme. |
| `announcement` | `(change) => string \| null` | — | Liste değişirken ekran okuyucunun duyduğu, kendi dilinde; UI SDK'nın kendi seçeneği. Varsayılan onun İngilizce sözleri (`3 results`). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 ya da 48 px yükseklik, Input gibi. |
| `disabled` | `boolean` | `false` | Soluk ve etkileşimsiz. |
| `readOnly` | `boolean` | `false` | Değerini korur ve açılmaz. |
| `required` | `boolean` | `false` | Değer olmadan form gönderilmez. |
| `name` | `string` | — | Değeri formla bu adla gönderir; bir GlassField'ın `name`'i de bunu yapar. |
| `form` | `string` | — | Sayfanın başka yerindeki bir formun id'si. |
| `shake` | `boolean` | `true` | Değer kontrolden geçemeyince Input gibi iki yana sallanır. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: liste 250 ms'de açılır, 200 ms'de kapanır; aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Alanın hangi camdan yapıldığı, Input'taki gibi; liste hep buzludur. Verilmezse en yakın `GlassSurfaceProvider` belirler. |
| `className` | `string` | — | Camın üzerinde: genişliği (varsayılan 18rem) ve köşeleri. |
| `inputClassName` | `string` | — | İçindeki yerel input'un üzerinde. |
| `…` | `input props` | — | Diğer her yerel prop input'a gider: `placeholder`, `aria-label`, `autoFocus`, `onBlur`… |

## Erişilebilirlik

- WAI-ARIA combobox kalıbı: alanla aynı adı taşıyan bir `listbox` açan, `role="combobox"` olan bir input. Ona bir GlassField etiketiyle ya da `aria-label` ile ad ver.
- ↓ ve ↑ listeyi açar ve imleç alanda kalırken içinde gezer; Enter vurgulanan seçeneği alır, Escape listeyi kapatıp son seçimi geri koyar, Tab ilerler. Devre dışı seçenekler atlanır.
- Kaç seçenek kaldığı, hiçbir şeyin eşleşmediği ve getirmenin başarısız olduğu duyurulur; hatadan sonra Enter yeniden sorar.
- Hareketi azalt açıksa liste anında gelir ve gider, damla yol almaz; WebGL2 yoksa düz, buzlu bir alan ve listedir.

Source: https://liquidglasskit.vercel.app/tr/docs/combobox
