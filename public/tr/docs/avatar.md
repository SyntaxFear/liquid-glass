# GlassAvatar

> Küçük, yuvarlak bir resim olarak bir kişi ya da ekip. Resim yoksa hep kendilerine ait bir rengin üstünde baş harfleri; ad da yoksa bir insan figürü.

```tsx
'use client'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const crew = [
  { name: 'Ana Beridze', role: 'Guide', status: 'online', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', role: 'Driver', status: 'away', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva', role: 'Cook', status: 'busy' },
  { name: 'Yuki Tanaka', role: 'Photographer', status: 'offline', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
] as const

// Four people on a trip. A picture where there is one, else initials on the colour that name always
// gets. The dot is cut out of the edge, so the page shows between the two on any ground, and each
// state has a form of its own: online, away, busy, offline.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-md gap-x-6 gap-y-5 sm:grid-cols-2">
      {crew.map(({ role, ...person }) => (
        <li key={person.name} className="flex items-center gap-3">
          <GlassAvatar size="lg" {...person} />
          <span className="min-w-0 text-sm leading-5">
            <span className="block truncate font-medium text-neutral-900 dark:text-white">{person.name}</span>
            <span className="block text-neutral-600 dark:text-neutral-400">{role}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
```

**Şunun için**

- Kimin yazdığı, kimin sorumlu olduğu ya da kimin geldiği: bir listede, mesajda ya da tabloda adın yanında.
- Bir ekip, yer ya da uygulama: `shape="rounded"` ve kendi işaretiyle.
- Bir sayfanın başında tek bir büyük yüz, camdan bir çerçevede (`variant="glass"`).

**Şunun için değil**

- Aynı şeye ait birkaç kişi: Avatar Group kullan.
- Bakılacak bir resim: kendi köşeleri olan bir görsel kullan.
- Basılacak bir şey: avatarı kendi bağlantının ya da butonunun içine koy.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

> Resmin yolda mı, gelmiş mi, eksik mi olduğunu UI SDK'nın Avatar'ı izler; bu yüzden Avatar `@ui-sdk/core` ve `@ui-sdk/react` paketlerine ihtiyaç duyar. Kurulum komutu onları, bileşenin yazıldığı tam sürümle ekler: UI SDK beta aşamasında ve API'si hâlâ değişebilir.

## Kullanım

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

<GlassAvatar name="Ana Beridze" src="/people/ana.jpg" />
<GlassAvatar name="Mateo Silva" status="online" />
<GlassAvatar name="Design" shape="rounded"><PenIcon /></GlassAvatar>

// Beside the name in print, say it once.
<GlassAvatar name={person.name} src={person.photo} aria-hidden /> {person.name}
```

Resim geldiğinde 200 ms içinde belirir. Baş harfler onu 300 ms bekler; böylece hemen gelen bir resimden önce görünmezler, yüklenemeyen bir resmin yerinde ise kalırlar. Arkalarındaki renk sekiz renkten biridir ve ada göre seçilir: aynı kişi her sayfada aynı renktedir. Avatarlar sadedir, kenarlarının içinde yalnızca bir çizgi vardır; yüzlercesi bir listede yük olmaz.

## Örnekler

### Boyutlar, biçimler ve resmin yerini tutanlar

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { PaintBrush01Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const

// Every size, for a person and for a team, each with its dot. Then what stands in for a picture:
// initials, an icon of your own, a figure for nobody in particular, and a check in the badge's place.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8">
      {(['circle', 'rounded'] as const).map((shape) => (
        <div key={shape} className="flex items-end gap-3 sm:gap-5">
          {sizes.map((size) => (
            <GlassAvatar key={size} size={size} shape={shape} name={shape === 'circle' ? 'Amara Okafor' : 'North Coast'} status="online" />
          ))}
        </div>
      ))}
      <div className="flex items-center gap-5">
        <GlassAvatar size="xl" name="Zofia Nowak" />
        <GlassAvatar size="xl" shape="rounded" name="Design">
          <HugeiconsIcon icon={PaintBrush01Icon} />
        </GlassAvatar>
        <GlassAvatar size="xl" aria-label="A guest" role="img" />
        <GlassAvatar
          size="xl"
          name="Omar Haddad"
          badgeLabel="Verified"
          badge={
            <span className="grid place-items-center bg-[#1e6ef4] text-white">
              <Glyph name="check" />
            </span>
          }
        />
      </div>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

Kenarda duran şey, `status` noktası ya da `badge`, beyaz bir halkanın üstünde değil, resimden kesilmiş bir boşlukta durur: rengi ne olursa olsun, arada sayfa görünür.

### Camdan bir çerçevede

```tsx
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

// One large avatar over a cover: `glass` sets it in a rim of clear glass that bends the picture
// behind it, and the dot is cut out of the rim too. The cover is flat colour in plain DOM.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm overflow-clip text-center">
      <div className="relative isolate h-32">
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[#7cc6fe]">
          <span className="absolute top-4 right-12 size-16 rounded-full bg-[#ffd60a]" />
          <span className="absolute -bottom-52 -left-24 size-80 rounded-full bg-[#0a7d55]" />
          <span className="absolute -right-20 -bottom-60 size-80 rounded-full bg-[#ff6b3d]" />
        </div>
        <GlassAvatar size="2xl" variant="glass" name="Ana Beridze" src={portrait} status="online" className="absolute -bottom-8 left-1/2 -translate-x-1/2" />
      </div>
      <p className="mt-11 text-[17px] leading-6 font-semibold">Ana Beridze</p>
      <p className="mb-6 text-sm leading-5 opacity-70">Guide, north coast</p>
    </GlassPanel>
  )
}
```

Bu örnek ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`variant="glass"` ile resim, arkasındaki sayfayı büken berrak camdan bir çerçeveye oturur; avatarın boyutu değişmez. Bir resmin ya da rengin üstündeki tek bir büyük avatar içindir; düz bir sayfada bükülecek bir şey yoktur.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `name` | `string` | — | Kim ya da ne olduğu: baş harfler, arkalarındaki renk ve ekran okuyucunun söylediği. Verilmezse bir figür. |
| `src` | `string` | — | Resim. Gelene kadar ve yüklenemediğinde yerini baş harfler tutar. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | 20, 24, 32, 40, 56 ya da 80 px. 32 px'in altında tek bir baş harf olur. |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | Kişi için daire; ekip, yer ya da uygulama için köşeleri yuvarlak bir kare. |
| `status` | `'online' \| 'away' \| 'busy' \| 'offline'` | — | Kenarda bir nokta. Her birinin renginin yanında kendi biçimi de var: dolu daire, hilal, ortasında çizgi, halka. |
| `statusLabel` | `string` | `'Online'…` | Ekran okuyucunun durum için söylediği. Sayfanın dilinde yaz. |
| `badge` | `ReactNode` | — | Kenarda küçük, yuvarlak bir şey: bir onay işareti, bir uygulamanın simgesi, başka bir resim. Noktanın köşesinde durur; nokta varsa üsttekinde. |
| `badgeLabel` | `string` | — | Ekran okuyucunun rozet için söylediği. |
| `color` | `string` | — | Baş harflerin arkasındaki renk: beyazı taşıyan herhangi bir CSS rengi. Varsayılan, ada göre seçilen sekiz renkten biri. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `glass`: resmin çevresinde berrak camdan bir çerçeve; bir liste için değil, tek bir büyük avatar için. |
| `imageProps` | `img props` | — | `<img>` üzerinde: `srcSet`, `loading`, `crossOrigin`, `referrerPolicy`… |
| `children` | `ReactNode` | — | Baş harflerin yerine: bir ikon, bir emoji ya da kendi harflerin. |
| `className` | `string` | — | Yeri ya da kendi boyutun ve köşelerin (`size-9`, `rounded-xl`): nokta ve çentiği yerini korur. |

## Erişilebilirlik

- Tek adı olan tek bir görseldir: kişi, durum ve rozet (`Ana Beridze, Online`). Adı yoksa atlanır.
- Yazılı adın yanında ona `aria-hidden` ver, yoksa ad iki kez okunur.
- Baş harfler sekiz rengin hepsinde 4,7:1 karşıtlıkla beyazdır; dört durum yalnızca rengiyle değil, biçimiyle de ayrılır.
- WebGL2 yoksa `glass` çerçevesi düz, buzlu bir çerçevedir.

Source: https://liquidglasskit.vercel.app/tr/docs/avatar
