# GlassSearch

> Aynı anda birkaç katmanda arayan arama alanı. Boş bırakılınca katmanlarını ucundan damla damla salar; yazınca damlalar geri erir ve alan aşağı doğru sonuçlarına büyür.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Folder01Icon, LayoutGridIcon, UsersIcon, ZapIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search'

const files = ['Friday khutbah notes.md', 'Hajj checklist.pdf', 'Nawawi forty hadith.pdf', 'Ramadan plan.md', 'Sirah reading list.md', 'Zakat sheet.xlsx']

const layers: GlassSearchLayer[] = [
  {
    value: 'apps',
    label: 'Apps',
    icon: <HugeiconsIcon icon={LayoutGridIcon} />,
    items: [
      { value: 'calendar', label: 'Calendar', keywords: ['hijri'] },
      { value: 'maps', label: 'Maps' },
      { value: 'notes', label: 'Notes' },
      { value: 'prayer-times', label: 'Prayer times', keywords: ['salah', 'adhan'] },
      { value: 'qibla', label: 'Qibla', keywords: ['compass', 'kaaba'] },
      { value: 'quran', label: 'Quran', keywords: ['mushaf'] },
    ],
  },
  {
    value: 'files',
    label: 'Files',
    icon: <HugeiconsIcon icon={Folder01Icon} />,
    // A layer that takes a while: it answers half a second later, and its results join the list then.
    search: (query, signal) =>
      new Promise((resolve) => {
        const id = setTimeout(() => resolve(files.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({ value: name, label: name, description: 'Documents' }))), 500)
        signal.addEventListener('abort', () => clearTimeout(id))
      }),
  },
  {
    value: 'people',
    label: 'People',
    icon: <HugeiconsIcon icon={UsersIcon} />,
    items: [
      { value: 'bilal', label: 'Bilal ibn Rabah', description: 'The first muezzin' },
      { value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' },
      { value: 'musab', label: 'Musab ibn Umayr', description: 'Envoy to Medina' },
      { value: 'umar', label: 'Umar ibn al-Khattab', description: 'Al-Faruq' },
    ],
  },
  {
    value: 'actions',
    label: 'Actions',
    icon: <HugeiconsIcon icon={ZapIcon} />,
    items: [
      { value: 'new-note', label: 'New note', keywords: ['create', 'write'] },
      { value: 'sadaqah', label: 'Give sadaqah', keywords: ['charity', 'donate'] },
      { value: 'mute', label: 'Mute for prayer', keywords: ['silence', 'quiet'] },
      { value: 'night', label: 'Night mode', keywords: ['dark'] },
    ],
  },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Click the field and wait: its layers bud off the end as droplets. Type "n" and they melt back
// in, the best match completes the text and the field grows down into the results; the Files
// layer answers a moment later and the chips line up. Press a droplet or a chip to look in one
// layer alone; choose a result and the field empties.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [opened, setOpened] = useState<string | null>(null)
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {/* Three results at once: the list stays inside the example. */}
      <GlassSearch label="Search" placeholder={opened ? `Opened ${opened}. Search again` : 'Search'} layers={layers} limit={3} className="w-full max-w-md" onAction={(item) => setOpened(item.label)} />
    </div>
  )
}
```

**Şunun için**

- Tek bir alandan birkaç türün içinde tek bir şeyi bulmak: uygulamalar, dosyalar, kişiler, eylemler.
- Farklı hızlarda cevap veren kaynaklar: her katman hazır olduğunda listeye katılır.

**Şunun için değil**

- Bir form için değer seçmek: Select kullan.
- Bilinen birkaç eylem: Menu ya da Dropdown Menu kullan.
- Bir uygulamanın komutlarını klavyeden çalıştırmak: Command kullan.
- Tek türden tek bir listeyi süzmek: düz bir giriş alanı yeter. Buradaki mesele katmanlar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/search.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> Davranış (liste, vurgu ve ok tuşları, Enter, duyurular, ARIA) UI SDK'nın Command'ından gelir; bu yüzden Search `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassSearch } from '@/components/liquid-glass/glass-search'

<GlassSearch
  label="Search"
  placeholder="Search"
  className="w-full max-w-md"
  onAction={(item, layer) => open(layer.value, item.value)}
  layers={[
    {
      value: 'apps',
      label: 'Apps',
      icon: <LayoutGrid />,
      items: [
        { value: 'notes', label: 'Notes' },
        { value: 'quran', label: 'Quran' },
      ],
    },
    {
      value: 'people',
      label: 'People',
      icon: <Users />,
      items: [{ value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' }],
    },
  ]}
/>
```

Odak ya da imleç altında iki saniye boş kalınca alan ucunu geri çeker ve katmanları ondan tek bir damla dizisi olarak çıkar: önce küçük, yayıldıkça büyüyen; önce en yakındaki kendi yerinde kopar, sonra diğerleri birbirinden. İkonları onlarla birlikte gider ve yerlerine vardıkça, sırayla, belirir, merkezinden büyür ve bulanıktan netleşir. Yazınca damlalar tek bir hızlı hareketle geri erir, en iyi eşleşme yazdığını tamamlar ve alan aşağı doğru sonuçlarına büyür; boşaltınca cam, ağırlığı olan bir yayla, alttan onların üstüne yumuşakça kapanır. Baştan sona tek bir cam gövdedir ve durduğu hâlin yüksekliğine göre gölgelenir; en dış kenarında çok ince koyu bir çizgi vardır. Yüzeyi buzludur ve kitin ışığından yalnızca biraz alır; kenarı ışığını korur ve imleç alanın etrafında gezdikçe ona doğru yatar; gölgesi Card'ın gölgesidir. Cam berraktır, bu yüzden bükecek bir arka plana ihtiyaç duyar.

## Katmanlar

Katman, içinde aranacak bir türdür. Elindeyse `items` ver: yazdıkça sıralanır (önce etiketin başı, sonra bir kelimenin başı, sonra herhangi bir yeri, sonra `keywords`), büyük-küçük harf ve aksan ayırmadan. Cevap zaman alıyorsa `search` ver: yazılanla çağrılır, yazı değişince iptal edilir ve döndürdüğü sonuçlar geldiklerinde listeye katılır. Cevap veren katmanlar sonuçların üstünde çip olarak dizilir. Bir damlaya ya da çipe basınca alan yalnızca o katmanda arar; katman alanın içinde görünür ve boş alanda Backspace onu bırakır. En fazla dört katman damla olarak ayrılır; alana yazmak için en az 120px bırakacak kadarı. Diğerleri yalnızca çip olarak görünür.

```tsx
const layers: GlassSearchLayer[] = [
  // Known up front: ranked as you type.
  { value: 'apps', label: 'Apps', icon: <LayoutGrid />, items: apps },
  // Takes a while: joins the list when it resolves.
  {
    value: 'files',
    label: 'Files',
    icon: <Folder />,
    search: async (query, signal) => {
      const response = await fetch(`/api/files?q=${encodeURIComponent(query)}`, { signal })
      return response.json()
    },
  },
]
```

> Hız: yukarıdaki önizlemede Varsayılan / Hızlı seçimi var. Hızlı, Emil Kowalski'nin sürelerini oynar; varsayılan, camın yapıldığı hızdır. Tek bir bileşende `tempo` ile ya da bütün sayfa için bir kez `setGlassTempo('quick')` ile ayarla; prop sayfadakini geçer. Ek bir kurulum gerekmez.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `tempo` | `'default' \| 'quick'` | `'default'` | `GlassSearch` üzerinde: `quick`: 250 ms'de açılır, 200 ms'de kapanır (Emil Kowalski'nin süreleri); aynı hareket, daha hızlı oynar. Verilmezse sayfanın hızı (`setGlassTempo`), o da yoksa `default`, yapıldığı hız. |
| `layers` | `GlassSearchLayer[]` | — | Alanın içinde aradığı katmanlar, sırasıyla: `{ value, label, icon, items?, search? }`. |
| `layers[].items` | `{ value: string; label: string; description?: string; icon?: ReactNode; keywords?: string[]; disabled?: boolean }[]` | — | Baştan bilinen sonuçlar. Yazdıkça sıralanır. |
| `layers[].search` | `(query: string, signal: AbortSignal) => Promise<GlassSearchItem[]>` | — | Zaman alan sonuçlar. Yazı değişince iptal edilir; döndürdükleri yeniden süzülmez, yalnızca sıralanır. |
| `label` | `string` | — | Alanın erişilebilir adı. |
| `placeholder` | `string` | — | Alan boşken görünür. Alana sığmayacak kadar uzunsa, kayan yazı gibi durmadan içinden akar. |
| `onAction` | `(item, layer) => unknown` | — | Bir sonuç seçildiğinde (Enter ya da basış) çağrılır. Promise döndürürsen sonuç beklemede kalır. İşlem başarıyla tamamlandığında yeni bir aramaya başlamadıysan alan boşalır. |
| `onQueryChange` | `(query: string) => void` | — | Yazı değiştikçe onunla çağrılır. |
| `defaultLayer` | `string \| null` | `null` | Alanın başta tek başına aradığı katman. `null` = bütün katmanlar. |
| `onLayerChange` | `(layer: string \| null) => void` | — | Bir katman seçildiğinde ya da bırakıldığında çağrılır. |
| `layersAfter` | `number` | `2000` | Boş alanın, odak ya da imleç altında, katmanlarını salmadan önce beklediği süre (ms). |
| `arrive` | `boolean` | `false` | Alan yerleştiğinde ekrana gelişini oynatır: biraz büyük ve bulanık gelir, yerine oturur. Bir pencerede ya da kısayolla çağrılan alan için. |
| `empty` | `ReactNode` | `'No results'` | Hiçbir şey eşleşmediğinde görünür. Sayfanın dilinde yaz. |
| `announcement` | `(change) => string \| null` | — | Liste değişirken ekran okuyucunun duyduğu, kendi dilinde; UI SDK'nın kendi seçeneği. Varsayılan onun İngilizce sözleri (`3 results`). |
| `limit` | `number` | `50` | Aynı anda listelenen en fazla sonuç. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Berrak cam arkasındakini buzlar ve büker; renkli cam kendi `bg-*` sınıfının rengini alır. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Hangi cam: berrak kenarlı buzlu `hybrid`, berrak `liquid` ya da sütlü `frosted`; yalnız clear cam. Verilmezse en yakın `GlassSurfaceProvider`, o da yoksa `hybrid`; `tint`, `blur` ya da `optics` verirsen `liquid`. |
| `tint` | `number` | `0.74` | Berrak cam: arka planı ne kadar ton örter (0–1). |
| `blur` | `number` | `3.5` | Berrak cam: arka planın ne kadar buzlandığı, px. |
| `className` | `string` | — | Alanı boyutlandırır; varsayılan genişlik 20rem, durduğu hâlde yükseklik hep 48px. Renkli cam için `bg-*`'ı da. |

## Erişilebilirlik

- Bir `listbox`'ı yöneten `combobox` metin alanı (UI SDK'nın Command'ı): ok tuşları vurguyu gezdirirken odak alanda kalır, yazma durduğunda sonuç sayısı duyurulur.
- Enter vurgulu sonucu çalıştırır. Tab ya da yazının sonunda sağ ok tamamlamayı alır. Escape alanı boşaltır, sonra seçili katmanı bırakır; boş alanda Backspace de aynısını yapar.
- Damlalar ve çipler, adını katmanın `label`'ından alan butonlardır. Damlalar geri erimişken sekme sırasından çıkar.
- Hareketi azalt açıksa damlalar ve sonuçlar, tomurcuklanma ya da büyüme olmadan anında görünür.
- WebGL2 yoksa ucunda yuvarlak butonlar olan düz, buzlu bir alandır.

Source: https://liquidglasskit.vercel.app/tr/docs/search
