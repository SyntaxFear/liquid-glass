# GlassMarker

> Bir konuşmada ya da listede, öğelerden biri olmayan bir satır: yeni bir gün, okunmamışların başladığı yer, katılan biri.

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

const lena = { name: 'Lena Fischer', avatar: <GlassAvatar name="Lena Fischer" aria-hidden /> }

// Three things that nobody said: a day, somebody who came, and where the unread ones begin. The first has
// lines on both sides, the second is words alone with something to press, the third is in a colour.
export default function Demo() {
  return (
    <div className="w-full max-w-md">
      <GlassMessage {...lena} time="21:12">
        The room by the harbour is free again
      </GlassMessage>
      <GlassMarker>Today</GlassMarker>
      <GlassMessage from="me" time="8:05" status="read">
        Take it, please.
      </GlassMessage>
      <GlassMarker variant="plain" action={<GlassMarkerAction>Say hello</GlassMarkerAction>}>
        Aylin joined the trip
      </GlassMarker>
      <GlassMarker tone="blue">2 new messages</GlassMarker>
      <GlassMessage {...lena}>It is ours until Sunday.</GlassMessage>
      <GlassMessage {...lena} time="8:20">
        Breakfast is in it
      </GlassMessage>
    </div>
  )
}
```

**Şunun için**

- Mesajların arasında ya da günleri olan herhangi bir listede bir gün.
- Bir şeyin başladığı yer: 3 yeni mesaj, Arşivlendi.
- Yalnızca olan bir şey: biri katıldı, artık başka bir model cevap veriyor.

**Şunun için değil**

- Bir sayfanın ya da kartın iki bölümü arasında bir çizgi: Separator kullan.
- Görülmesi ve ilgilenilmesi gereken haber: Alert kullan.
- Olan şeyler, alt alta, zamanlarıyla: Timeline kullan.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/marker.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Avatar ve Message.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/message.json
```

> Çizgiler GlassSeparator'dır; bu yüzden Marker `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'

<GlassMarker>Yesterday</GlassMarker>
<GlassMarker tone="red">3 new messages</GlassMarker>
<GlassMarker variant="plain" action={<GlassMarkerAction onClick={undo}>Undo</GlassMarkerAction>}>
  Ana left the trip
</GlassMarker>

<section>
  <GlassMarker sticky>Today</GlassMarker>
  …
</section>
```

İnce çizgilerin arasında böler: altındaki başka bir gündür ya da henüz okunmamıştır. Yalnızca sözcüklerle (`variant="plain"`) sadece olanı söyler. `tone` sözcükleri ve çizgileri renklendirir. Üstünde ve altında 16 px boşluk bırakır; senin verdiğin bir boşluk onun yerini alır.

## Örnekler

### Günü geçerken kalır

```tsx
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const days = [
  { day: 'Friday', walks: ['Mestia to Zhabeshi, 16 km', 'Supper at Lali’s', 'Zhabeshi to the lift, 3 km', 'Last bus at 18:40'] },
  { day: 'Saturday', walks: ['Over the pass to Adishi, 11 km', 'The river: go before noon', 'Tea at the tower', 'Adishi to the glacier, 6 km'] },
  { day: 'Sunday', walks: ['Down to Iprali, 18 km', 'Lunch at the bridge', 'Iprali to Ushguli, 12 km', 'The jeep leaves at 17:00'] },
]

// Any list has days, letters, places. Each stands in a section of its own, so its pill stays at the top for
// as long as that section goes by, and leaves with it. Nothing here runs: it is CSS.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm overflow-clip text-[15px] leading-5">
      <GlassScrollArea aria-label="The walk" edges="none" className="h-72" contentClassName="px-5 pb-4">
        {days.map(({ day, walks }) => (
          <section key={day} aria-label={day}>
            <GlassMarker sticky className="my-3">
              {day}
            </GlassMarker>
            <ul>
              {walks.map((walk) => (
                <li key={walk} className="flex h-12 items-center border-t border-current/15 first:border-0">
                  {walk}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </GlassScrollArea>
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Scroll Area.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scroll-area.json
```

`sticky` ile, kayan şeyin üst kenarından 8 px aşağıda duran bir haptır (`top-*` başka söyler); içinde durduğu eleman orada olduğu sürece kalır: her günü kendi `<section>`ına koy. Bir Message Scroller'da mesajlarla aynı düz listede durabilirler; her biri öncekini iter. Hap CSS ile buzlanır, betik çalıştırmaz.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Söylediği: bir gün, bir sayı, olan şey. |
| `variant` | `'line' \| 'plain'` | `'line'` | Sözcükler iki ince çizgi arasında ya da tek başına. |
| `sticky` | `boolean` | `false` | İçinde durduğu eleman geçerken, kayan şeyin üstünde kalan bir hap. |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | Sözcüklerin ve çizgilerin rengi. |
| `icon` | `ReactNode` | — | Sözcüklerden önce bir işaret. |
| `action` | `ReactNode` | — | Bununla ilgili yapılabilecek: basılan bir sözcük olan `GlassMarkerAction`. Bir butonun prop'larını alır. |
| `className` | `string` | — | Tamamının üzerinde: dış boşlukları; hap için üstten ne kadar uzakta durduğu (`top-*`). |

## Erişilebilirlik

- Çizgiler arasındayken, sözcükleri yanında yazı olarak duran bir `separator`dır: ayırıcının içine yazılan sözcükler hiç okunmaz.
- Sözcükler her tonda 4,5:1'dir ve rengin ne demek olduğunu söyler.
- Bir Message Scroller'da, konuşma açıkken gelen bir işaret, bir mesaj gibi okunur.

Source: https://liquidglasskit.vercel.app/tr/docs/marker
