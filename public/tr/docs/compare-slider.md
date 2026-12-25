# GlassCompareSlider

> Bir resmin üst üste iki hali; aralarındaki çizgiyi berrak camdan yuvarlak bir mercek hareket ettirir.

```tsx
'use client'

import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

/** A flat picture where you would have a photo: the same bay, at noon and in the evening. */
const bay = (sky: string, haze: string, sun: string, far: string, near: string, sea: string, light: string, sail: string, hull: string, houses: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 180 120"><path fill="${sky}" d="M0 0h180v120H0z"/><path fill="${haze}" d="M0 36h180v38H0z"/><circle cx="132" cy="38" r="13" fill="${sun}"/><path fill="${far}" d="m0 66 28-26 20 17 22-24 34 33 24-15 52 22v20H0z"/><path fill="${near}" d="m0 78 24-16 26 14 30-18 28 20z"/><path fill="${houses}" d="M12 66h7v10h-7zm10-4h6v14h-6zm9 5h7v9h-7z"/><path fill="${sea}" d="M0 74h180v46H0z"/><path fill="${light}" d="M112 80h38v2h-38zm6 7h26v2h-26zm-4 8h34v2h-34zM16 92h30v2H16zm12 10h24v2H28z"/><path fill="${sail}" d="M70 54v34h22c-2-15-10-28-22-34zm-3 8v26H53c1-11 6-20 14-26z"/><path fill="${hull}" d="M49 91h49c-3 7-8 9-13 9H60c-6 0-10-4-11-9z"/></svg>`,
  )}`

const noon = bay('#8fcbe8', '#c4e6f2', '#fff7dc', '#8aa88f', '#5d8a6b', '#2b8fb8', '#8fd3e8', '#ffffff', '#d9483a', '#fdf6ea')
const evening = bay('#4b3b73', '#e88a6a', '#ffe2a8', '#7b3f5e', '#4a2b4d', '#1f3f66', '#f2a878', '#f7d9c0', '#8a2f38', '#ffd27a')

// Drag the lens, or anywhere on the picture: the line goes after your hand, and the lens bends the two
// pictures and the line between them. Before and After go as the line comes near. The first time it is
// seen, the lens swings a little by itself. The arrow keys move it too.
export default function Demo() {
  return (
    <GlassCompareSlider
      before={<img src={noon} alt="A boat in a bay, at noon" />}
      after={<img src={evening} alt="The same bay, in the evening" />}
      beforeLabel="Noon"
      afterLabel="Evening"
      className="aspect-[3/2] max-w-xl"
    />
  )
}
```

**Şunun için**

- Öncesi ve sonrası: bir fotoğraf ve düzenlenmiş hali, bir yerin eskisi ve bugünü, bir çizim ve gerçeği.
- Yan yana dururken farkı kaybolan, ayrıntıda ayrılan iki hal: açık ve koyu, iki harita.

**Şunun için değil**

- Aynı şeyin olmayan resimler: Lightbox kullan.
- İkisinden birini seçmek: Tabs ya da Switch kullan.
- Bir sayı: Slider kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/compare-slider.json
```

> Tuşlar ve ARIA UI SDK'nın Slider'ından gelir; bu yüzden Compare Slider `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

<GlassCompareSlider
  before={<img src="/raw.jpg" alt="The bay as it was shot" />}
  after={<img src="/graded.jpg" alt="The same, graded" />}
  className="aspect-[3/2]"
/>
```

Merceği ya da resmin herhangi bir yerini sürükle: çizgi elinin ardından gelir. Her yan çizgide kesilir ve yeniden yerleştirilmez; içindekiler kımıldamaz. Before ve After köşelerinde durur ve çizgi yaklaşınca solar. İlk görüldüğünde mercek, hareket ettirilebildiğini söylemek için bir kez hafifçe sallanır; `nudge={false}` onu yerinde bırakır.

## Örnekler

### Resim değil ve yalnızca işaret edilen

```tsx
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

const days = [
  { day: 'Mon', from: 12, to: 19 },
  { day: 'Tue', from: 11, to: 21 },
  { day: 'Wed', from: 14, to: 24 },
  { day: 'Thu', from: 13, to: 18 },
]

/** One page, in two sets of colours. */
function Page({ dark = false }: { dark?: boolean }) {
  // A page of an app, as it is in light and in dark.
  const ink = dark ? 'bg-[#1c1d20] text-white' : 'bg-white text-neutral-900'
  const quiet = dark ? 'text-neutral-400' : 'text-neutral-600'
  return (
    <div className={`flex h-full flex-col gap-5 p-6 sm:p-8 ${ink}`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[17px] leading-6 font-semibold">Tbilisi</p>
          <p className={`text-sm ${quiet}`}>Clear until the evening</p>
        </div>
        <p className="text-4xl font-semibold tabular-nums">19°</p>
      </div>
      <div className="flex flex-col gap-3">
        {days.map(({ day, from, to }) => (
          <div key={day} className="flex items-center gap-3 text-sm">
            <span className="w-9 font-medium">{day}</span>
            <span className={`w-7 text-end tabular-nums ${quiet}`}>{from}°</span>
            <span className={`relative h-1.5 flex-1 rounded-full ${dark ? 'bg-white/12' : 'bg-black/8'}`}>
              <span className={`absolute inset-y-0 rounded-full ${dark ? 'bg-[#ff9230]' : 'bg-[#ff8d28]'}`} style={{ left: `${(from - 8) * 5}%`, right: `${(28 - to) * 5}%` }} />
            </span>
            <span className="w-7 tabular-nums">{to}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Not a picture: the same card twice, in light and in dark. With `follow` the line goes with the pointer
// and nothing has to be pressed; a finger still drags it.
export default function Demo() {
  return <GlassCompareSlider follow before={<Page />} after={<Page dark />} beforeLabel="Light" afterLabel="Dark" label="Light and dark" className="h-80 max-w-md" />
}
```

`before` ve `after`, yalnızca bakılan her şeyi alır: ikisine de aynı kutu verilir. `follow` ile çizgi, hiçbir şeye basılmadan üstündeki işaretçiyle gider; parmak yine sürükler.

### Yukarı aşağı ve dışarıdan ayarlanan

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

/** A flat plan where you would have an aerial photo: a riverside, before the park and with it. */
const plan = (ground: string, paths: string, extra: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 120 120"><path fill="${ground}" d="M0 0h120v120H0z"/><path fill="#6fb3cf" d="M70 0c-6 26 16 40 10 62s-20 34-12 58h28c-8-24 8-36 14-58S92 28 100 0z"/><path fill="none" stroke="${paths}" stroke-width="5" d="M0 30h73M0 88h70M34 0v120M88 62h32"/>${extra}</svg>`,
  )}`

const yard = plan(
  '#d8d3c8',
  '#b7b0a3',
  '<path fill="#a59d8f" d="M6 38h22v18H6zm34 0h26v14H40zm0 20h16v22H40zM6 62h14v18H6zm2-54h18v14H8zm34 0h20v14H42z"/><path fill="#8d8577" d="M6 38h22v4H6zm34 0h26v4H40zm0 20h16v4H40zM6 62h14v4H6zm2-54h18v4H8zm34 0h20v4H42zm62 14h12v20h-12zm0 56h12v26h-12z"/>',
)
const park = plan(
  '#a9c98f',
  '#efe6cf',
  '<path fill="#efe6cf" d="M58 70a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/><path fill="#6fb3cf" d="M53 70a4 4 0 1 1-8 0 4 4 0 0 1 8 0"/><g fill="#5d8a4f"><circle cx="12" cy="44" r="5"/><circle cx="23" cy="50" r="6"/><circle cx="10" cy="56" r="4"/><circle cx="44" cy="42" r="5"/><circle cx="58" cy="46" r="6"/><circle cx="12" cy="70" r="6"/><circle cx="24" cy="78" r="5"/><circle cx="14" cy="14" r="6"/><circle cx="26" cy="20" r="4"/><circle cx="46" cy="14" r="6"/><circle cx="60" cy="20" r="5"/><circle cx="14" cy="102" r="6"/><circle cx="26" cy="108" r="5"/><circle cx="48" cy="104" r="6"/><circle cx="108" cy="24" r="6"/><circle cx="114" cy="40" r="4"/><circle cx="106" cy="84" r="5"/><circle cx="114" cy="98" r="6"/></g>',
)

// The line goes up and down. The buttons set the value from outside, and the line glides there; the
// words go as it comes near them.
export default function Demo() {
  const [value, setValue] = useState(45)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5">
      <GlassCompareSlider
        orientation="vertical"
        value={value}
        onValueChange={setValue}
        before={<img src={yard} alt="The riverside with its warehouses" />}
        after={<img src={park} alt="The same place as a park" />}
        beforeLabel="2019"
        afterLabel="Today"
        className="aspect-square"
      />
      <div className="flex gap-3">
        <GlassButton onClick={() => setValue(100)}>2019</GlassButton>
        <GlassButton onClick={() => setValue(0)}>Today</GlassButton>
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

`value`, `before`'un ne kadarının göründüğüdür: 0'dan 100'e. Kendin ayarlarsan çizgi oraya süzülür. İki video için `live` ekle; mercek onları hareket halinde gösterir.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `before / after` | `ReactNode` | — | İki hali: resimler, videolar ya da yalnızca bakılan herhangi bir şey. `before` yazının başladığı yandadır ya da üsttedir. |
| `value / defaultValue` | `number` | `50` | `before`'un ne kadarının göründüğü, 0'dan 100'e; sen tutuyorsan ya da başta. |
| `onValueChange` | `(value: number) => void` | — | Hareket ettiği sürece yeni değerle çağrılır. |
| `onValueCommit` | `(value: number) => void` | — | Bırakıldığı değerle bir kez çağrılır. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Yan yana ya da üst üste. |
| `follow` | `boolean` | `false` | Çizgi, yalnızca üstünde duran bir işaretçiyle gider. |
| `nudge` | `boolean` | `true` | İlk görüldüğündeki hafif sallanma. |
| `live` | `boolean` | `false` | Merceğin altında hareket eden, içinde de hareket eder: videolar için. O zaman her karede çizilir. |
| `beforeLabel / afterLabel` | `ReactNode` | `'Before' / 'After'` | İki köşedeki sözcükler; istemezsen `null`. |
| `label` | `string` | `'Compare'` | Ekran okuyucunun mercek için söylediği. |
| `disabled` | `boolean` | `false` | Hareket ettirilemez. |
| `className` | `string` | — | Tamamında: genişliği, biçimi (`aspect-video`, `h-80`) ve köşeleri (varsayılan `rounded-3xl`). |

## Erişilebilirlik

- İşi yerel bir range girişi yapar, yani hiçbir şey sürükleme istemez: ok tuşları bir adım, Page Up ve Page Down on adım, Home ve End uçlara gider. `before`'un yüzdesi olarak okunur.
- Ekran okuyucu için iki hal de sayfadadır: her resme, farkını söyleyen bir `alt` ver.
- Dokunmatik ekranda, öteki yönde giden bir parmağın altında sayfa yine kayar.
- Hareketi azalt açıksa çizgi konulduğu yere hemen geçer ve hiçbir şey sallanmaz. WebGL2 yoksa mercek buzlu bir disktir.

Source: https://liquidglasskit.vercel.app/tr/docs/compare-slider
