# GlassQrCode

> Telefon kamerası için bir bağlantı. Kareleri mürekkep damlaları gibi birbirine karışır, ortasında senin bir işaretin durabilir ve hangi renkleri verirsen ver kamera onu okur.

```tsx
'use client'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Point a phone's camera at it. The squares run together like drops, and come in from the middle outwards
// when the code is first seen. It is dark on light on a dark page too, and the link stands under it for
// whoever reads this on the phone itself.
// Behind the card, the Press demo's fine grid on the page's own colour: plain DOM, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCard className="flex w-64 flex-col items-center rounded-[56px] p-4 pb-6 text-center">
        <GlassQrCode value="https://tide.app/i/7QK2" label="QR code for tide.app/i/7QK2" className="w-full" />
        <p className="mt-4 text-[17px] leading-6 font-semibold">Night train to Batumi</p>
        <p className="text-[13px] leading-5 opacity-70">tide.app/i/7QK2</p>
      </GlassCard>
    </div>
  )
}
```

**Şunun için**

- Başka bir ekrandan telefonla devam etmek: bir davet, bir bilet, bir indirme.
- Basılacak bir kod: bir menü, bir afiş, bir kapı (`saveQrCode` bir SVG verir).
- Bir Wi-Fi ağı ya da bir kişi kartı: bir kod her metni söyleyebilir.

**Şunun için değil**

- Bir bağlantının tek yolu olarak: sayfayı telefonunda açmış olan onu tarayamaz. Bağlantıyı yanına yaz, Copy Button ile.
- Uzun bir metin: kareler fazla küçülür. Önce kısa bir bağlantı oluştur.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/qr-code.json
```

Bu sayfadaki kod ayrıca şunları kullanır: Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

## Kullanım

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassQrCode, saveQrCode } from '@/components/liquid-glass/glass-qr-code'

<GlassQrCode value="https://tide.app/i/7QK2" label="QR code for the invitation" />
<GlassQrCode value={link} mark={<Logo />} color="#1e6ef4" className="w-full" />

// With a button that saves it, or from one of your own:
<GlassQrCode value={link} download="tide.png" />

const code = useRef<HTMLDivElement>(null)
<GlassQrCode ref={code} value={link} />
<GlassButton onClick={() => saveQrCode(code.current, 'tide.svg')}>For print</GlassButton>
```

Koyu sayfada da her zaman açık zemin üstünde koyudur ve çevresinde standardın istediği dört karelik boşluk vardır. Kamera için fazla soluk bir `color` daha koyu, fazla koyu bir `background` daha açık çizilir; ikisi de yalnızca gerektiği kadar: her çift için 4.5:1. Kodu kitin kendi kodlayıcısı üretir: `glass-qr-encoder.ts` içindeki `encodeQr`; içinde React yoktur, sunucuda da çalışır. Buton UI SDK'nın paketlerini gerektirir (`@ui-sdk/core` ve `@ui-sdk/react`); kurulum komutu ekler.

## Örnekler

### Bir işaret ve bir renk

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Bicycle01Icon, Coffee01Icon, SailboatIcon } from '@hugeicons/core-free-icons'

import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'

const places = [
  { name: 'Morning Room', link: 'https://tide.app/morning-room', icon: Coffee01Icon, color: '#7c2d12', background: '#ffedd5' },
  { name: 'Two Wheels', link: 'https://tide.app/two-wheels', icon: Bicycle01Icon, color: '#166534' },
  // Too pale for a camera: it is drawn darker, as far as it takes.
  { name: 'Harbour Boats', link: 'https://tide.app/harbour-boats', icon: SailboatIcon, color: '#60a5fa' },
]

// Each has a mark in the middle and a colour of its own, and a camera still reads all three. The third was
// given a pale blue, and has drawn it darker. Cover a corner of one with your thumb: it is read all the same.
export default function Demo() {
  return (
    <ul className="flex flex-wrap items-start justify-center gap-6 text-center text-neutral-900 dark:text-white">
      {places.map(({ name, link, icon, color, background }) => (
        <li key={name}>
          <GlassQrCode value={link} color={color} background={background} mark={<HugeiconsIcon icon={icon} strokeWidth={2} />} label={`QR code for ${name}`} className="w-40" />
          <p className="mt-3 text-sm font-medium">{name}</p>
        </li>
      ))}
    </ul>
  )
}
```

Bu örnek ayrıca şunları kullanır: Hugeicons.

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`mark` ile kod en yüksek düzeyini alır: onda üçü eksik olabilir. İşaret, bunun en çok üçte ikisini kullanan bir boşlukta durur; hesap tam olarak örttüğü baytlarla yapılır, böylece bir parmağa ya da çiziğe de pay kalır. Ona bir ikon ya da küçük bir resim ver: kodun rengini alır, boşluktan büyük olan kesilir.

### Yazılan ve kaydedilen

```tsx
'use client'

import { useRef, useState } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassQrCode, saveQrCode } from '@/components/liquid-glass/glass-qr-code'

// Write a link: the code follows each letter, and the longer it gets, the smaller its squares. Save it as a
// picture, or as an SVG, which a printer can make as large as a wall.
export default function Demo() {
  const [link, setLink] = useState('https://tide.app/menu')
  const code = useRef<HTMLDivElement>(null)
  return (
    <div className="flex w-full max-w-72 flex-col items-center gap-4">
      <GlassQrCode ref={code} value={link} />
      <GlassInput aria-label="Link" value={link} onValueChange={setLink} className="w-full" />
      <GlassButtonGroup aria-label="Save the code">
        <GlassButtonGroupItem disabled={!link} onClick={() => saveQrCode(code.current, 'menu.png')}>
          Save PNG
        </GlassButtonGroupItem>
        <GlassButtonGroupItem disabled={!link} onClick={() => saveQrCode(code.current, 'menu.svg')}>
          Save SVG
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  )
}
```

Bu örnek ayrıca şunları kullanır: Button Group ve Input.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button-group.json https://liquidglasskit.vercel.app/r/input.json
```

Kod her harfi izler. Metin uzadıkça kareler çoğalır ve telefonun daha çok yaklaşması gerekir. `saveQrCode` ziyaretçinin gördüğünü, renkleri ve işaretiyle kaydeder: en az 1024 px genişliğinde bir PNG ya da her boyutta keskin kalan bir SVG. Bir promise döndürür; GlassButton dosya hazır olana dek meşgul kalır.

## API referansı

| Prop | Tür | Varsayılan | Açıklama |
| --- | --- | --- | --- |
| `value` | `string` | — | Kodun söylediği: bir bağlantı ya da başka bir metin, `L` düzeyinde en çok 2953 bayt. Boşsa yeri korunur. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 128, 192 ya da 256 px genişlik. Senin `w-*` sınıfın onun yerine geçer. |
| `level` | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` | Ne kadarı kaybolsa da okunacağı: yaklaşık %7, 15, 25 ya da 30. Fazladan kare gerektirmeyen yerde daha fazlasını alır. |
| `mark` | `ReactNode` | — | Ortasında bir şey: bir ikon ya da küçük bir resim. Düzey o zaman her zaman `H` olur. |
| `color` | `string` | `black` | Kodun rengi, herhangi bir CSS rengi. Fazla solukse daha koyu çizilir. |
| `background` | `string` | `white` | Üstünde durduğu zemin. Fazla koyuysa daha açık çizilir. |
| `label` | `string` | `'QR code'` | Erişilebilir adı. Nereye götürdüğünü sayfanın dilinde söyle. |
| `download` | `string` | — | Bir dosya adı: onu kaydeden bir buton ekler; resim olarak ya da ad `.svg` ile bitiyorsa baskı için. |
| `downloadLabel` | `string` | `'Download'` | O butonun yazısı. |
| `errorLabel` | `string` | `'Too long for a QR code'` | Metin hiçbir koda sığmadığında yerinde duran yazı. |
| `className` | `string` | — | Genişliği ve köşeleri. Varsayılan olarak köşeler gözlerin köşelerine eş gider. |
| `saveQrCode` | `(element, file?) => Promise<void>` | `—, 'qr-code.png'` | Bu elemanda çizilen kodu kaydeder. Yalnızca tarayıcıda. |

## Erişilebilirlik

- Ekran okuyucu için, verdiğin adı (`label`) taşıyan bir resimdir. Bağlantıyı okumaz: onu yanına bir bağlantı olarak yaz.
- Koyu temada, zorunlu renklerde ve kâğıtta kendi renklerini korur: değişirse kamera okuyamaz.
- Hareketi azalt açıksa belirerek gelir, içinde hiçbir şey hareket etmez. WebGL2 yoksa yalnızca buton değişir: düz, buzlu bir buton olur.

Source: https://liquidglasskit.vercel.app/tr/docs/qr-code
