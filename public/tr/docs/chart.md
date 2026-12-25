# GlassChart

> Resim olarak sayılar: çizgiler, alanlar, çubuklar, bir halka ve bir sözcük boyunda bir çizgi. Üstüne gel, şeffaf bir mercek üstünde kayarak en yakın noktaya gider ve ne dediğini gösterir.

```tsx
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'

const months = [
  { month: '2026-01-01', nights: 212 },
  { month: '2026-02-01', nights: 268 },
  { month: '2026-03-01', nights: 241 },
  { month: '2026-04-01', nights: 356 },
  { month: '2026-05-01', nights: 402 },
  { month: '2026-06-01', nights: 538 },
  { month: '2026-07-01', nights: 694 },
  { month: '2026-08-01', nights: 721 },
  { month: '2026-09-01', nights: 563 },
  { month: '2026-10-01', nights: 418 },
  { month: '2026-11-01', nights: 297 },
  { month: '2026-12-01', nights: 455 },
]

// The line is drawn from January on, once. Then move the pointer over it, or press and slide a finger:
// a clear lens rides along the line to the nearest month, bending what is under its rim, and the pane
// beside it rolls to that month's number. With the keyboard, Tab reaches it and the arrow keys move it.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Nights booked in 2026</figcaption>
      <GlassLineChart aria-label="Nights booked in 2026" data={months} x="month" xLabel="Month" series={[{ key: 'nights', label: 'Nights' }]} />
    </figure>
  )
}
```

**Şunun için**

- Bir şeyin zamanla nasıl gittiği (çizgi), ne kadar olduğu (alan) ya da hangisinin en büyük olduğu (çubuk).
- Bir bütünün en çok altı parçaya nasıl bölündüğü, bir bakışta (halka).
- Bir sayının yanında, o sayıya nasıl gelindiği: bir tabloda ya da kutucukta sparkline.

**Şunun için değil**

- Tek bir sayı: Stat kullan.
- Tek tek bakılacak ya da karşılaştırılacak kesin rakamlar: Table kullan.
- Bir işin ne kadar ilerlediği: Progress kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chart.json
```

## Kullanım

```tsx
import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'

const months = [
  { month: '2026-01-01', lisbon: 212, porto: 148 },
  { month: '2026-02-01', lisbon: 268, porto: null },
  { month: '2026-03-01', lisbon: 241, porto: 190 },
]

<GlassLineChart
  aria-label="Nights booked"
  data={months}
  x="month"
  series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}
/>

<GlassBarChart aria-label="Income" data={trips} x="trip" series={[{ key: 'total' }]} format={{ style: 'currency', currency: 'EUR' }} horizontal />

<GlassDonutChart aria-label="Where guests come from" data={[{ label: 'Direct', value: 412 }, { label: 'Search', value: 174 }]} />

<GlassSparkline data={[3, 5, 4, 8]} />
```

`x` bir satırın neye ait olduğunu söyler. Bir ad sıradaki yeri alır; bir sayı ait olduğu yerde durur; `2026-10-16` diye (saatli ya da saatsiz) ya da Date olarak yazılmış bir gün, sonrakinden zamanda ne kadar uzaksa o kadar uzakta durur ve sayfanın diliyle adlandırılır: günler, aylar ya da yıllar, sığdığı kadar. Ölçek yuvarlak sayılara oturur. Çubuklar ve alanlar sıfırdan başlar; çizgi de, tümü sıfırdan çok uzakta değilse. `null` sıfır değil, boşluk bırakır.

Çizimler düz SVG'dir: okunan şey cam değildir. Mercek yalnızca biri okurken oradadır. Tek bir çizgide yuvarlaktır ve çizgiyi kenarında büker; birkaç çizginin ya da bir çubuk grubunun üstünde ise onları olduğu gibi bırakan uzun bir camdır. İşaretçiyle, parmakla ya da ok tuşlarıyla gider; hep çizgi boyunca, asla kestirmeden değil.

## Örnekler

### Birkaç çizgi ve bir aralık

```tsx
'use client'

import { useState } from 'react'

import { GlassLineChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Stay = { day: string; tbilisi: number; batumi: number | null; mestia: number }

const series: GlassChartSeries<Stay>[] = [
  { key: 'tbilisi', label: 'Tbilisi' },
  { key: 'batumi', label: 'Batumi' },
  { key: 'mestia', label: 'Mestia' },
]

/** How full three houses were, in per cent. Batumi was shut for a week in October: nothing, not zero. */
const year: Stay[] = Array.from({ length: 365 }, (_, i) => {
  const season = Math.sin(((i - 100) / 365) * 2 * Math.PI)
  const week = Math.sin((i / 7) * 2 * Math.PI)
  const full = (middle: number, swing: number, weekend: number) => Math.round(Math.min(100, middle + swing * season + weekend * week + 3 * Math.sin(i * 1.7)))
  return {
    day: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
    tbilisi: full(66, 12, 8),
    batumi: i >= 343 && i < 350 ? null : full(48, 38, 6),
    mestia: full(38, -20, 5),
  }
})

/** Every day of the last month or three, and a day a week of the whole year. */
const RANGES = { month: year.slice(-31), quarter: year.slice(-92), year: year.filter((_, i) => i % 7 === 0) }

// Change the range: the lines go from the shape they had to the new one, and the names under them from
// days to months. Each line has a dash of its own, so nobody needs the colours. Over three of them the
// lens is a tall one, and the pane has every value; in the gap Batumi has none. The line at 80 % is
// drawn by the demo, with `children`.
export default function Demo() {
  const [range, setRange] = useState<keyof typeof RANGES>('month')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Beds taken</h3>
        <GlassTabs
          aria-label="Range"
          size="sm"
          value={range}
          onValueChange={setRange}
          options={[
            { value: 'month', label: 'Month' },
            { value: 'quarter', label: 'Quarter' },
            { value: 'year', label: 'Year' },
          ]}
        />
      </div>
      <GlassLineChart
        aria-label="Beds taken, by house"
        data={RANGES[range]}
        x="day"
        xLabel="Day"
        series={series}
        min={0}
        max={100}
        format={(value) => `${value}%`}
        height={260}
      >
        {({ left, right, y }) => (
          <>
            <line x1={left} x2={right} y1={y(80)} y2={y(80)} stroke="currentColor" strokeOpacity={0.55} />
            <text x={right} y={y(80) - 6} textAnchor="end" fill="currentColor" fillOpacity={0.7}>
              Target
            </text>
          </>
        )}
      </GlassLineChart>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

Yeni değerler, sayıları artsa da azalsa da, çizginin o anki biçiminden yaylanarak yerlerine gider. Her çizginin kendi çizgi deseni ve kendi rengi vardır; ikisi de göstergede görünür. `children`'dan döndürdüğün, çizimin üstüne SVG olarak çizilir: ona `x(index)`, `y(value)` ve çizimin kenarları verilir.

### Çubuklar: yan yana, üst üste, yatık

```tsx
'use client'

import { useState } from 'react'

import { GlassBarChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Trip = { trip: string; guide: number; stay: number; food: number }

const trips: Trip[] = [
  { trip: 'Kazbek on foot', guide: 5400, stay: 7200, food: 3100 },
  { trip: 'Svaneti towers', guide: 4300, stay: 9800, food: 3900 },
  { trip: 'Wine in Kakheti', guide: 2600, stay: 4100, food: 6700 },
  { trip: 'Batumi coast', guide: 1500, stay: 8600, food: 4400 },
  { trip: 'Tbilisi weekend', guide: 1900, stay: 5200, food: 3600 },
]

const series: GlassChartSeries<Trip>[] = [
  { key: 'stay', label: 'Stay' },
  { key: 'food', label: 'Food' },
  { key: 'guide', label: 'Guide' },
]

// Side by side to compare the parts, on top of each other to compare the wholes, and lying down where
// the names are long: the bars go from one to the other on a spring. On a bar chart the lens is a pane
// around the whole group. Tab to it and use the arrow keys, or tap a group on a phone.
export default function Demo() {
  const [way, setWay] = useState<'beside' | 'stacked' | 'lying'>('beside')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">What a trip brought in</h3>
        <GlassTabs
          aria-label="Bars"
          size="sm"
          value={way}
          onValueChange={setWay}
          options={[
            { value: 'beside', label: 'Beside' },
            { value: 'stacked', label: 'Stacked' },
            { value: 'lying', label: 'Lying' },
          ]}
        />
      </div>
      <GlassBarChart
        aria-label="What a trip brought in"
        data={trips}
        x="trip"
        xLabel="Trip"
        series={series}
        stacked={way !== 'beside'}
        totalLabel={way !== 'beside' ? 'Total' : undefined}
        horizontal={way === 'lying'}
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        height={260}
      />
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

Parçaları karşılaştırmak için yan yana, bütünleri karşılaştırmak için `stacked`, uzun adlar için `horizontal`. `totalLabel` bir satırın değerlerine toplamını ekler.

### Bir halka ve sparkline'lar

```tsx
import { GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const channels = [
  { label: 'Direct', value: 412 },
  { label: 'Partners', value: 286 },
  { label: 'Search', value: 174 },
  { label: 'Friends', value: 98 },
  { label: 'Other', value: 41, tone: 'neutral' as const },
]

const guides = [
  { guide: 'Nino Beridze', trips: 31, weeks: [2, 3, 2, 4, 3, 5, 4, 8] },
  { guide: 'Kwame Mensah', trips: 26, weeks: [4, 5, 3, 3, 4, 2, 3, 2] },
  { guide: 'Lucía Ortega', trips: 19, weeks: [1, 1, null, null, 3, 4, 5, 5] },
]

// The ring opens once, clockwise. Point at a part, or at its line in the list: the lens goes along the
// ring to it and the middle rolls from the sum to that part. In the table every row has a sparkline,
// a drawing with no script; a week that is missing is a gap in it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <GlassDonutChart aria-label="Where guests come from" data={channels} totalLabel="Guests" />
      <GlassTable density="compact" aria-label="Trips by guide">
        <GlassTableHeader>
          <GlassTableRow>
            <GlassTableHead>Guide</GlassTableHead>
            <GlassTableHead>Last 8 weeks</GlassTableHead>
            <GlassTableHead numeric>Trips</GlassTableHead>
          </GlassTableRow>
        </GlassTableHeader>
        <GlassTableBody>
          {guides.map(({ guide, trips, weeks }) => (
            <GlassTableRow key={guide}>
              <GlassTableCell className="font-medium">{guide}</GlassTableCell>
              <GlassTableCell>
                <GlassSparkline data={weeks} min={0} max={8} className="block h-7 w-20" aria-label={`Trips a week, lately ${weeks.at(-1)}`} />
              </GlassTableCell>
              <GlassTableCell numeric>{trips}</GlassTableCell>
            </GlassTableRow>
          ))}
        </GlassTableBody>
      </GlassTable>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table.json
```

Halkanın ortasında toplam yazar; üstüne geldiğin parça onun yerini alır. Sparkline betiği ve camı olmayan tek bir küçük SVG'dir; uzun bir tablonun her satırında bulunabilir. Kutusuyla birlikte esner; birkaçını karşılaştırmak için hepsine aynı `min` ve `max` değerini ver.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `data` | `Row[]` | — | Satırlar, eksen boyunca durdukları sırayla. |
| `series` | `{ key, label?, tone?, color? }[]` | — | Bir satırın çizilecek sayıları: alan, adı ve rengi (`tone`: `blue`, `orange`, `teal`, `purple`, `pink`, `gold`; rengin bir anlamı varsa `green`, `red`, `neutral`; `color` herhangi bir CSS rengi). Varsayılan olarak bu sırayla altısı, sonra gri. Seriler gelip gidiyorsa her biri kendi rengini korusun diye tonu belirt. |
| `x` | `keyof Row \| (row) => string \| number \| Date` | — | Satırın neye ait olduğu: bir alan ya da satırın bir fonksiyonu. |
| `stacked` | `boolean` | `false` | Alanlar ve çubuklar: seriler üst üste. |
| `horizontal` | `boolean` | `false` | Çubuklar yatar, uzun adlara yer açılır. |
| `curve` | `'smooth' \| 'straight'` | `'smooth'` | Çizgiler ve alanlar. Yumuşak olan hiçbir noktayı aşmaz; verilerde olmayan bir tepe göstermez. |
| `format` | `Intl.NumberFormatOptions \| (value) => string` | — | Sayıların nasıl yazıldığı. Seçeneklerle verilirse ölçek kendininkileri kısaltır (`€12K`). |
| `xFormat` | `(x) => string` | — | Bir satırın adının nasıl yazıldığı. Tarihler kendiliğinden dile göre yazılır. |
| `locale` | `string` | `<html lang>` | Sayıların ve tarihlerin dili. |
| `min, max` | `number` | — | Ölçek en az bu değerleri kapsar (oranlar için 0 ve 100). Veriyi asla kesmezler. |
| `height` | `number` | `240` | Çizimin ekseniyle birlikte yüksekliği, px; halka için büyüklüğü (200). Genişliği durduğu yerinkidir. |
| `legend` | `boolean` | — | Çizimin üstündeki adlar. Varsayılan olarak birden çok seri varsa ve halkanın yanında. |
| `totalLabel` | `string` | — | Bir satırın toplamının adı; verilirse değerlerin altında ve tabloda durur. Halkada ortadaki sözcük (`Total`). |
| `xLabel` | `string` | — | Satırların ne olduğu (`Ay`), ekran okuyucunun tablosu için. |
| `empty` | `ReactNode` | `'Nothing here'` | Çizilecek bir şey yokken ne söylendiği. |
| `active` | `number \| null` | — | Okunan satır, `data` içindeki yeriyle; ilki için `defaultActive`, haberdar olmak için `onActiveChange`. İki grafiğe aynısını ver, birlikte okunurlar. |
| `GlassChart mark` | `'line' \| 'area' \| 'bar'` | — | Çerçevenin kendisinin ne çizdiği: `GlassLineChart`, `GlassAreaChart` ve `GlassBarChart` bunlardan biriyle odur. Verilmezse yalnızca `children`. |
| `children` | `(plot) => ReactNode` | — | Çizimin üstüne kendi SVG'n; px olarak `x(index)`, `y(value)`, `left`, `right`, `top` ve `bottom` ile. |
| `GlassDonutChart data` | `{ label, value, tone?, color? }[]` | — | Parçalar, en büyüğü önce. Ayrıca `totalLabel`, `height`, `legend`, `format`, `locale`, `empty` ve `active` alır. |
| `GlassSparkline data` | `(number \| null)[]` | — | Değerler, art arda. |
| `GlassSparkline tone, color` | `string` | `'blue'` | Rengi, serilerdeki gibi. |
| `GlassSparkline area, dot` | `boolean` | `false, true` | Dibine kadar dolu; son değerde bir nokta. |
| `GlassSparkline min, max` | `number` | — | Dibinin ve tepesinin karşılığı. Varsayılan olarak kendi en düşük ve en yüksek değeri. |
| `className` | `string` | — | Bütününde: genişliği. Sparkline'da boyutu (`h-8 w-24`). |

## Erişilebilirlik

- Her grafik, sayılarını ekran okuyucular için bir tablo olarak da getirir. Ona bir `aria-label` ver: tablonun da grafiğin de adıdır.
- Tab için tek bir duraktır ve kaydırıcı gibi okunur: ok tuşları satırdan satıra gider ve değerlerini söyler, Page Up ve Page Down onda bir ilerler, Home ve End uçlara gider, Escape merceği kaldırır.
- Dokunmatik ekranda bir dokunuş okur ve kalır, yana giden parmak ilerledikçe okur; yukarı ya da aşağı giden sayfayı kaydırır.
- Altı renk, yaygın renk körlüğü türlerinde, açıkta da koyuda da birbirinden ayrılır ve hiçbir zaman tek işaret değildir. `children` ile çizdiğin yalnızca göz içindir: onu sözle de söyle.
- `aria-label` verilmemiş bir sparkline okunmaz: yanındaki sayı onu söyler.
- Hareketi azalt açıksa çizimler solarak gelir, mercek her noktada hemen belirir. WebGL2 yoksa mercek düz bir halka, yanındaki cam da buzlu bir paneldir.

Source: https://liquidglasskit.vercel.app/tr/docs/chart
