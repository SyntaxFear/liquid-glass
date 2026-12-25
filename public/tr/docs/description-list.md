# GlassDescriptionList

> Adlar ve değerleri: bir sipariş, bir rezervasyon, bir profil. Olan yere göre bir, iki ya da üç sütunda.

```tsx
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

// Names beside their values, a hairline between the rows. The booking and the address can be copied. The
// time of arrival is not known yet: a value that is not there is a dash, and is read out as one.
export default function Demo() {
  return (
    <GlassDescriptionList className="max-w-md">
      <GlassDescriptionItem label="Booking" copy>
        NX-4821
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Guests">Ana Beridze, Kwame Mensah</GlassDescriptionItem>
      <GlassDescriptionItem label="Nights">3, from Friday 9 January</GlassDescriptionItem>
      <GlassDescriptionItem label="Arrives">{null}</GlassDescriptionItem>
      <GlassDescriptionItem label="Address" copy="Rua dos Remédios 42, 1100-441 Lisbon">
        Rua dos Remédios 42, Alfama
      </GlassDescriptionItem>
    </GlassDescriptionList>
  )
}
```

**Şunun için**

- Tek bir şeyin bilgileri: ne sipariş edildi, kim geliyor, nereye.
- Değiştirildiğinden daha sık okunan bir profil ya da ayar.

**Şunun için değil**

- Birçok şey hakkında aynı bilgiler: Table kullan.
- Doldurulacak bir form: Field kullan.
- Basılacak satırlar: Item kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/description-list.json
```

> Kopyalayan buton GlassCopyButton'dır; bu yüzden Description List `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

<GlassDescriptionList>
  <GlassDescriptionItem label="Booking" copy>NX-4821</GlassDescriptionItem>
  <GlassDescriptionItem label="Guests">Ana, Kwame and Yuki</GlassDescriptionItem>
  <GlassDescriptionItem label="Arrives">{arrives}</GlassDescriptionItem>
</GlassDescriptionList>
```

Tek sütunda adlar değerlerin yanındadır ve bir satır 44 px'tir. İki ya da üç sütunda üstlerinde dururlar; `layout` bunu değiştirir. `columns` en fazla sütun sayısıdır: 720 px'lik yerden sonra üç, 480'den sonra iki, altında bir. Pencerenin değil yerin genişliğine bakar ve betik yüklenmeden de çalışır.

`copy` değerin sonuna bir buton koyar: `true` metnini, bir metin verirsen onu kopyalar. `null` ya da boş bir değer listenin çizgisidir (`empty`) ve butonu yoktur.

## Örnekler

### En fazla üç sütun

```tsx
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'

// Three columns where there is room for them, two in a narrower place, one on a phone: make the window
// smaller. In more than one column the names stand above. The note has a row for itself (`wide`).
export default function Demo() {
  return (
    <GlassDescriptionList columns={3} className="max-w-3xl">
      <GlassDescriptionItem label="Status">
        <GlassChip size="sm" tone="green" dot>
          Paid
        </GlassChip>
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Total">$1,480.00</GlassDescriptionItem>
      <GlassDescriptionItem label="Paid with">Visa 4821</GlassDescriptionItem>
      <GlassDescriptionItem label="Guest">Mateo Silva</GlassDescriptionItem>
      <GlassDescriptionItem label="Email" copy>
        mateo@tide.app
      </GlassDescriptionItem>
      <GlassDescriptionItem label="Phone" />
      <GlassDescriptionItem label="Note" wide>
        Two of us eat no meat, and one is afraid of dogs. We come with the last ferry on Friday, so please leave the key with the neighbour.
      </GlassDescriptionItem>
    </GlassDescriptionList>
  )
}
```

Bu örnek ayrıca şunları kullanır: Chip.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

`wide` verilen bir öğe, bir not ya da adres için bütün satırı alır. Değer her şey olabilir: bir çip, bir bağlantı, bir dizi avatar.

### Değişen değerler

```tsx
'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassItemAction } from '@/components/liquid-glass/glass-item'

/** Stands in for a request to your server. */
const save = () => new Promise<void>((done) => setTimeout(done, 700))

// A profile on a card of glass. Press the name or the town: it becomes a field where it stands, and no
// row grows. The plan changes somewhere else, so it has a button at its end.
export default function Demo() {
  const [plan, setPlan] = useState('Solo')
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center overflow-clip rounded-[28px] bg-[#f3d9c4] px-4 dark:bg-[#3a2a20]">
      <span aria-hidden className="absolute -top-16 -left-12 -z-10 size-64 rounded-full bg-[#e8836b] dark:bg-[#6a3529]" />
      <span aria-hidden className="absolute -right-10 -bottom-24 -z-10 size-72 rounded-full bg-[#6a8fd0] dark:bg-[#2f4677]" />
      <GlassCard className="w-full max-w-md px-5 py-1.5">
        <GlassDescriptionList variant="bare">
          <GlassDescriptionItem label="Name">
            <GlassEditableText label="Name" defaultValue="Yuki Tanaka" required onSave={save} />
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Town">
            <GlassEditableText label="Town" placeholder="Add a town" onSave={save} />
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Plan" action={<GlassItemAction onClick={() => setPlan(plan === 'Solo' ? 'Family' : 'Solo')}>Change</GlassItemAction>}>
            {plan}
          </GlassDescriptionItem>
          <GlassDescriptionItem label="With us since">March 2024</GlassDescriptionItem>
        </GlassDescriptionList>
      </GlassCard>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Editable Text ve Item.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/editable-text.json https://liquidglasskit.vercel.app/r/item.json
```

Metnin yerine konan bir GlassEditableText durduğu yerde yazılır ve hiçbir satır büyümez. Başka bir yerde değişen, `action` içinde senin butonunu alır. Cam bir kartın üstünde liste `bare`dir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `columns` | `1 \| 2 \| 3` | `1` | En fazla sütun sayısı: 480 px'lik yerden sonra iki, 720'den sonra üç. |
| `layout` | `'beside' \| 'above'` | — | Adların durduğu yer. Varsayılan: tek sütunda yanda, fazlasında üstte. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | Kendi GlassPanel'inde ya da altında hiçbir şey olmadan, kendi kartın ya da panelin için. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Adlar yandayken 36, 44 ya da 52 px'lik satırlar; yazı da onunla değişir. |
| `empty` | `ReactNode` | `'–'` | Olmayan bir değerin yerinde duran. |
| `emptyLabel` | `string` | `'None'` | Ekran okuyucunun onun için söylediği. |
| `className` | `string` | — | Listede: genişliği (varsayılan, durduğu yerinki), boşluğu (`px-*`), köşeleri (`rounded-*`). |
| `GlassDescriptionItem label` | `ReactNode` | — | Değerin adı. |
| `GlassDescriptionItem copy` | `boolean \| string` | `false` | Değeri kopyalayan bir buton: metin olan bir değer için `true` ya da kopyalanacak metin. |
| `GlassDescriptionItem copyLabel` | `string` | `'Copy'` | O butonun, değerin adından önce söylenen adı. |
| `GlassDescriptionItem action` | `ReactNode` | — | Değerin sonunda: senin bir butonun, örneğin Değiştir. |
| `GlassDescriptionItem wide` | `boolean` | `false` | Birden çok sütunlu listede bütün satırı alır. |
| `…` | `dl / div props` | — | Diğer her yerel prop `<dl>`'e ya da bir ad ile değerini saran elemana gider. |

## Erişilebilirlik

- Gerçek bir `<dl>`: her değer adıyla okunur. Üstüne bir başlık koy ya da ona bir `aria-label` ver.
- Çizgi, çizgi diye okunmaz: ekran okuyucu `emptyLabel`ı söyler.
- Her kopyalama butonunun adında değerinki de vardır: "Copy Booking".
- İçinde hiçbir şey hareket etmez. WebGL2 yoksa panel düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/description-list
