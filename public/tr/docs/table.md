# GlassTable

> Satırlarda ve sütunlarda rakamlar, tek bir cam panelin üstünde. Üstte kalan başlık, altından satırlar geçerken buzlanır.

```tsx
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableFooter, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const bookings = [
  { guest: 'Ana Beridze', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Mateo Silva', trip: 'Tbilisi to Batumi', nights: 7, total: 1480, tone: 'green', status: 'Paid' },
  { guest: 'Yuki Tanaka', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'orange', status: 'Due' },
  { guest: 'Kwame Mensah', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'green', status: 'Paid' },
  { guest: 'Ingrid Dahl', trip: 'Ski in Gudauri', nights: 6, total: 1965, tone: 'red', status: 'Late' },
  { guest: 'Farah Aziz', trip: 'Tbilisi weekend', nights: 2, total: 310, tone: 'green', status: 'Paid' },
  { guest: 'Leilani Kahale', trip: 'Black Sea coast', nights: 4, total: 725, tone: 'orange', status: 'Due' },
  { guest: 'Tomasz Nowak', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Chidi Okafor', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'green', status: 'Paid' },
  { guest: 'Lucía Ortega', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'orange', status: 'Due' },
] as const

// Scroll the rows: they go by under the header, which is frosted glass from the moment something is
// under it. Figures stand at the end of their column, digit under digit. The box has a height
// (`max-h-88`); without one the table is as long as its rows.
export default function Demo() {
  return (
    <GlassTable stickyHeader className="max-h-88 max-w-2xl" aria-label="Bookings">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Guest</GlassTableHead>
          <GlassTableHead>Trip</GlassTableHead>
          <GlassTableHead>Status</GlassTableHead>
          <GlassTableHead numeric>Nights</GlassTableHead>
          <GlassTableHead numeric>Total</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {bookings.map(({ guest, trip, nights, total, tone, status }) => (
          <GlassTableRow key={guest}>
            <GlassTableCell className="font-medium">{guest}</GlassTableCell>
            <GlassTableCell>{trip}</GlassTableCell>
            <GlassTableCell>
              <GlassChip size="sm" tone={tone} dot>
                {status}
              </GlassChip>
            </GlassTableCell>
            <GlassTableCell numeric>{nights}</GlassTableCell>
            <GlassTableCell numeric>${total.toLocaleString('en')}</GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
      <GlassTableFooter>
        <GlassTableRow>
          <GlassTableCell colSpan={3}>10 bookings</GlassTableCell>
          <GlassTableCell numeric>{bookings.reduce((sum, { nights }) => sum + nights, 0)}</GlassTableCell>
          <GlassTableCell numeric>${bookings.reduce((sum, { total }) => sum + total, 0).toLocaleString('en')}</GlassTableCell>
        </GlassTableRow>
      </GlassTableFooter>
    </GlassTable>
  )
}
```

**Şunun için**

- Her biri hakkında aynı bilgiler olan aynı türden şeyler: rezervasyonlar, fiyatlar, sonuçlar.
- Bir sütun boyunca karşılaştırılan rakamlar.

**Şunun için değil**

- Sıralanacak, süzülecek, seçilecek ya da sayfalanacak satırlar: bu parçalardan yapılmış Data Table'ı kullan.
- Tek bir şeyin bilgileri: Description List kullan.
- Sayfa düzeni kurmak: tablo, ekran okuyucuya tablo olduğunu söyler.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Chip.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

## Kullanım

```tsx
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

<GlassTable stickyHeader className="max-h-96">
  <GlassTableCaption>Paid in December</GlassTableCaption>
  <GlassTableHeader>
    <GlassTableRow>
      <GlassTableHead>Guest</GlassTableHead>
      <GlassTableHead numeric>Total</GlassTableHead>
    </GlassTableRow>
  </GlassTableHeader>
  <GlassTableBody>
    {bookings.map((b) => (
      <GlassTableRow key={b.id} selected={b.id === current}>
        <GlassTableCell>{b.guest}</GlassTableCell>
        <GlassTableCell numeric>{b.total}</GlassTableCell>
      </GlassTableRow>
    ))}
  </GlassTableBody>
</GlassTable>
```

Parçalar tablonun kendi elemanlarıdır (`table`, `thead`, `tr`, `td`) ve her yerel prop onlara gider. `numeric`, rakamları eşit genişlikte basamaklarla sütunun sonuna koyar; böylece alt alta gelirler. Bir satır 44 px'tir ya da içindeki kadar yüksektir; 32 px'lik bir kontrol sığar. Yazı tek satırda kalır; hücreye `whitespace-normal` vererek alt satıra geçmesine izin ver.

Başlık tablonun kendi kutusunda kalır; bu yüzden `stickyHeader` orada bir yükseklik ister (`max-h-96`). Dururken düzdür; altına satır girince buzlanır. Buz CSS'tir, bütün satır için tek parçadır ve motor yalnızca paneli çizer: kaç satır olursa olsun tek tuval.

## Örnekler

### Yerden çok sütun

```tsx
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const cities = [
  { city: 'Tbilisi', highs: [7, 9, 14, 19, 24, 29, 32, 32, 27, 21, 13, 9] },
  { city: 'Lisbon', highs: [15, 16, 18, 20, 22, 26, 28, 28, 27, 23, 18, 15] },
  { city: 'Reykjavík', highs: [3, 3, 4, 7, 10, 13, 15, 14, 11, 7, 4, 3] },
  { city: 'Kyoto', highs: [9, 10, 14, 20, 25, 28, 32, 34, 29, 23, 17, 12] },
  { city: 'Nairobi', highs: [26, 27, 27, 25, 24, 23, 22, 23, 26, 26, 24, 25] },
  { city: 'Oaxaca', highs: [27, 29, 31, 33, 32, 29, 28, 28, 27, 27, 27, 26] },
]

// More columns than there is room for: scroll sideways. The table fades out where there is more, and
// the first column (`stickyColumn`) stays, with a hairline at its edge once the others are under it.
// The keyboard reaches the box too: Tab to it, then the arrow keys.
export default function Demo() {
  return (
    <GlassTable stickyColumn density="compact" className="max-w-xl">
      <GlassTableCaption>The usual high of the day, in °C</GlassTableCaption>
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>City</GlassTableHead>
          {months.map((month) => (
            <GlassTableHead key={month} numeric>
              {month}
            </GlassTableHead>
          ))}
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {cities.map(({ city, highs }) => (
          <GlassTableRow key={city}>
            <GlassTableHead scope="row">{city}</GlassTableHead>
            {highs.map((high, i) => (
              <GlassTableCell key={months[i]} numeric>
                {high}
              </GlassTableCell>
            ))}
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
```

Yerinden geniş bir tablo yana kayar ve devamı olan yanda silikleşir. `stickyColumn` ilk sütunu yerinde tutar; ince çizgisi ancak altına bir şey girince gelir. O sütun tablo kutusunun üçte ikisinden fazlasını kaplıyorsa, telefonda olduğu gibi, diğerleri okunabilsin diye onlarla birlikte kayar.

### Kart olan satırlar

```tsx
'use client'

import { useState } from 'react'

import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const legs = [
  { leg: 'Tbilisi to Kutaisi', by: 'Train, 5 h 20', leaves: '09:00', price: '$9' },
  { leg: 'Kutaisi to Mestia', by: 'Minibus, 4 h 30', leaves: '15:15', price: '$18' },
  { leg: 'Mestia to Ushguli', by: 'Jeep, 2 h', leaves: '08:30', price: '$74' },
]

// In a place narrower than 520 px every row is a card on the one pane, and each cell stands on a line beside the name
// of its column (`label`). Choose Page and it is a table again. It is the place that counts, not the
// window: a narrow panel on a wide screen does the same.
export default function Demo() {
  const [place, setPlace] = useState('phone')
  return (
    <div className="flex min-h-[35rem] w-full flex-col items-center gap-6">
      <GlassTabs
        aria-label="The place it stands in"
        value={place}
        onValueChange={setPlace}
        options={[
          { value: 'page', label: 'Page' },
          { value: 'phone', label: 'Phone' },
        ]}
      />
      <div className={place === 'page' ? 'w-full max-w-xl' : 'w-full max-w-80'}>
        <GlassTable stack aria-label="The way to Ushguli">
          <GlassTableHeader>
            <GlassTableRow>
              <GlassTableHead>Leg</GlassTableHead>
              <GlassTableHead>By</GlassTableHead>
              <GlassTableHead numeric>Leaves</GlassTableHead>
              <GlassTableHead numeric>Price</GlassTableHead>
            </GlassTableRow>
          </GlassTableHeader>
          <GlassTableBody>
            {legs.map(({ leg, by, leaves, price }) => (
              <GlassTableRow key={leg}>
                <GlassTableCell className="font-medium">{leg}</GlassTableCell>
                <GlassTableCell label="By">{by}</GlassTableCell>
                <GlassTableCell label="Leaves" numeric>
                  {leaves}
                </GlassTableCell>
                <GlassTableCell label="Price" numeric>
                  {price}
                </GlassTableCell>
              </GlassTableRow>
            ))}
          </GlassTableBody>
        </GlassTable>
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

`stack` ile 520 px'ten dar bir yerde her satır bir karttır: ilk hücre başlığıdır, diğerleri `label`larının yanında birer satırda durur. Pencerenin değil yerin genişliğine bakar ve betik yüklenmeden de çalışır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `density` | `'compact' \| 'default' \| 'relaxed'` | `'default'` | 36, 44 ya da 52 px'lik satırlar. Yerinden geniş `compact` bir tabloda sonuncusu, kaydırma çubuğu için 4 px daha yüksektir. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | Kendi GlassPanel'inde ya da altında hiçbir şey olmadan ve çevresindeki yazının renginde, kendi kartın ya da panelin için. Kayan bir `bare` tabloya üstünde durduğu rengi söyle: `[--glass-table-ground:#f7f7f8]`. |
| `stickyHeader` | `boolean` | `false` | Başlık tablonun kutusunun üstünde kalır, altında satır varken buzludur. Kutuya bir yükseklik ver. |
| `stickyColumn` | `boolean` | `false` | Diğerleri altından geçerken ilk sütun yanında kalır; tablo kutusunun üçte ikisinden fazlasını kaplıyorsa kalmaz. |
| `stack` | `boolean` | `false` | 520 px'ten dar bir yerde her satır bir karttır ve başlık yalnızca ekran okuyucuya okunur. |
| `className` | `string` | — | Tablonun kutusunda: genişliği (varsayılan, durduğu yerinki), yüksekliği, köşeleri (`rounded-*`). |
| `GlassTableRow selected` | `boolean` | — | Seçilidir: yumuşak bir zemin alır ve ekran okuyucu bunu söyler. |
| `GlassTableHead numeric` | `boolean` | `false` | Rakam sütununun üstünde: onlar gibi sonda. |
| `GlassTableHead scope` | `'col' \| 'row'` | `'col'` | Gövdedeki bir satıra ad veren ilk hücre için `row`. |
| `GlassTableCell numeric` | `boolean` | `false` | Bir rakam: sütunun sonunda, basamakları eşit genişlikte. |
| `GlassTableCell label` | `string` | — | Sütununun adı; `stack` satırı karta çevirdiğinde yanında görünür. |
| `GlassTableCaption, Header, Body, Footer` | `native props` | — | `<caption>` (tablonun adı, üstünde; `caption-bottom` ile altında), `<thead>`, `<tbody>` ve `<tfoot>` (toplamlar, biraz daha kalın). |
| `…` | `table props` | — | Diğer her yerel prop `<table>`'a gider: `aria-label`, `id`, `ref`… |

## Erişilebilirlik

- Gerçek bir tablodur: ekran okuyucu her hücreyi sütunuyla okur. Kart olduğunda da: roller orada ayrıca yazılıdır.
- Kayan bir tabloya Tab ile ulaşılır ve ok tuşlarıyla kaydırılır. Ona bir `GlassTableCaption` ya da `aria-label` ver: o yerin de adıdır.
- Seçili satırın zemini tek işaret olmasın: bir hücrede de söyle ya da Data Table gibi bir onay kutusu kullan.
- İçinde kaydırdığından başka hiçbir şey hareket etmez. WebGL2 yoksa panel düz ve buzludur.

Source: https://liquidglasskit.vercel.app/tr/docs/table
